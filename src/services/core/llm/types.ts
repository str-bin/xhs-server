export interface LLMRequest {
  model: string
  messages: Message[]
  temperature?: number
  max_tokens?: number
  stream?: boolean
}

export interface Message {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface LLMResponse {
  content: string
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

export interface LLMOptions {
  apiKey?: string
  baseUrl?: string
  timeout?: number
  maxRetries?: number
}

export abstract class BaseLLM {
  protected apiKey: string
  protected baseUrl: string
  protected timeout: number
  protected maxRetries: number

  constructor(options: LLMOptions) {
    this.apiKey = options.apiKey || process.env.OPENAI_API_KEY || ''
    this.baseUrl = options.baseUrl || 'https://api.minimaxi.com/v1'
    this.timeout = options.timeout || 30000
    this.maxRetries = options.maxRetries || 3
  }

  abstract chat(request: LLMRequest): Promise<LLMResponse>
  abstract chatStream(request: LLMRequest, onChunk: (chunk: string) => void): Promise<void>
}
