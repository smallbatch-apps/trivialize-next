import {
  User,
  UserResponsePayload,
  Question,
  QuestionsResponsePayload,
  Tag,
  TagResponsePayload,
} from "./types";

export function parseUser(payload: UserResponsePayload): User {
  return generalParser(payload.user);
}

export function parseQuestions(payload: QuestionsResponsePayload): Question[] {
  const questions = payload.questions;
  return questions.map(generalParser);
}

export function parseTags(payload: TagResponsePayload): Tag[] {
  const tags = payload.tags;
  return tags.map(generalParser);
}

const generalParser = (data: any) => {
  data.createdAt = new Date(data.created_at);
  data.updatedAt = new Date(data.updated_at);
  data.deletedAt = new Date(data.deleted_at);
  return data;
};
