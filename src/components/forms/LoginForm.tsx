"use client";

import { loginSchema } from "@/validation";
import * as z from "zod";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormGroup from "./FormGroup";
import Button from "./Button";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { handleSubmit } = form;

  const submitFn = async (payload: z.infer<typeof loginSchema>) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      // Success - redirect to home
      form.reset();
      router.push("/questions");
      router.refresh(); // Refresh server components
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(submitFn)}>
        <div className="shadow rounded p-5 w-1/2 mx-auto space-y-5">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <FormGroup
            name="email"
            type="email"
            label="Your email address"
            placeholder="matt@example.com"
          />

          <FormGroup name="password" type="password" label="Your password" />
          <div className="flex justify-end">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
