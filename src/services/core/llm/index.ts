export { BaseLLM } from './base'
export type { LLMRequest, LLMResponse, LLMOptions } from './types'
export { OpenAIClient } from './openai'

import { OpenAIClient } from './openai'

// 默认实例
export const defaultLLM = new OpenAIClient({
  apiKey: process.env.OPENAI_API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
})

// 创建实例
export function createLLM(provider: 'openai' | 'anthropic' = 'openai', options = {}) {
  if (provider === 'openai') {
    return new OpenAIClient(options)
  }
  // 可扩展其他 provider
  throw new Error(`Unknown provider: ${provider}`)
}
