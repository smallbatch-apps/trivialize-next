import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from "@headlessui/react";

import Select, { MultiValue } from "react-select";

import { useForm } from "react-hook-form";
import { QuestionTypes } from "@/utilities/enums";
import { queryClient } from "../../app//providers";
import { Tag } from "@/utilities/types";
import { clientPost } from "@/utilities/queries";
// import { questionService } from "@/services";

interface Props {
  tags: Tag[];
}

interface FormFields {
  text: string;
  type: QuestionTypes;
  tags: MultiValue<Tag>;
}

export default function NewQuestionForm({ tags }: Props) {
  const [open, setOpen] = useState<boolean>(false);
  const { register, handleSubmit, setValue } = useForm<FormFields>({
    defaultValues: {
      text: "",
      type: QuestionTypes.Simple,
      tags: [],
    },
  });

  register("tags");

  const submitFn = async (payload: FormFields) => {
    const { tags: setTags, ...remaining } = payload;
    const newQuestion = await clientPost("questions", remaining);
    const { question } = await newQuestion.json();

    const questionId = question.id;

    await clientPost("question_tags", {
      question_id: questionId,
      tag_ids: setTags.map((t) => t.id),
    });

    queryClient.invalidateQueries({ queryKey: ["questions"] });
    setOpen(false);
  };
  return (
    <>
      <Transition show={open}>
        <Dialog onClose={setOpen} className="relative z-50">
          {/* Backdrop */}
          <TransitionChild
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75" />
          </TransitionChild>

          {/* Full-screen container to center the panel */}
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <TransitionChild
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-lg bg-white rounded-lg shadow-xl p-6">
                <div className="absolute top-0 right-0 pt-4 pr-4">
                  <button
                    type="button"
                    className="bg-white rounded-md text-gray-400 hover:text-gray-500"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close</span>
                    <i className="fal fa-times"></i>
                  </button>
                </div>

                <DialogTitle className="text-xl font-semibold mb-4">
                  Create New Question
                </DialogTitle>

                <form
                  onSubmit={handleSubmit(submitFn)}
                  className="flex flex-col gap-3"
                >
                  <div className="text-gray-500 text-center">
                    Don&apos;t worry, you will add answers later.
                  </div>
                  <div>
                    <label
                      htmlFor="text"
                      className="inline-block font-semibold mb-2 font-oswald"
                    >
                      Text
                    </label>
                    <textarea
                      {...register("text")}
                      className="p-3 border rounded-sm w-full text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="type"
                      className="inline-block font-semibold mb-2 font-oswald"
                    >
                      Question Type
                    </label>
                    <select
                      className="p-3 border rounded-sm w-full text-sm"
                      {...register("type", { valueAsNumber: true })}
                    >
                      <option value={QuestionTypes.Simple}>
                        Simple Question with one Answer
                      </option>
                      <option value={QuestionTypes.MultipleChoice}>
                        Multiple Choice Question
                      </option>
                      <option value={QuestionTypes.MultipleCorrect}>
                        Multiple Correct Answers
                      </option>
                      <option value={QuestionTypes.TrueFalse}>
                        True or False
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="tags"
                      className="inline-block font-semibold mb-2 font-oswald"
                    >
                      Tags
                    </label>
                    <Select
                      options={tags}
                      isMulti
                      name="tags"
                      className="z-50 react-select"
                      classNamePrefix="react-select"
                      getOptionLabel={({ text }) => text}
                      getOptionValue={({ id }) => id}
                      onChange={(value) => setValue("tags", value)}
                    />
                  </div>
                  <div className="text-right">
                    <button
                      type="submit"
                      className="p-6 hidden md:inline-block py-3 text-lg font-light tracking-wider bg-red-600 text-white rounded mt-4"
                    >
                      Save Question
                    </button>
                  </div>
                </form>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>
      <div className="text-right mb-3">
        <button
          className="p-3 hidden md:inline-block px-6 text-lg font-light tracking-wider bg-red-600 text-white rounded mt-4"
          onClick={() => setOpen(true)}
        >
          Create New Question
        </button>
      </div>
    </>
  );
}
