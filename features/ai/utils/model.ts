import {openai} from "@ai-sdk/openai"

export const DEFAULT_CHAT_MODEL = "openai/gpt-oss-120b"

export function getChatModel(modelId?:string | null) {
  return openai(modelId || DEFAULT_CHAT_MODEL)
}