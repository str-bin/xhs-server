import { Message } from '../llm/types'

export interface MemoryOptions {
  maxMessages?: number
  maxTokens?: number
}

export class BufferMemory {
  private messages: Message[] = []
  private maxMessages: number
  private maxTokens: number

  constructor(options: MemoryOptions = {}) {
    this.maxMessages = options.maxMessages || 20
    this.maxTokens = options.maxTokens || 4000
  }

  addMessage(role: Message['role'], content: string) {
    this.messages.push({ role, content })
    this.trim()
  }

  addMessages(messages: Message[]) {
    this.messages.push(...messages)
    this.trim()
  }

  getMessages(): Message[] {
    return [...this.messages]
  }

  clear() {
    this.messages = []
  }

  private trim() {
    // 按消息数量裁剪
    if (this.messages.length > this.maxMessages) {
      this.messages = this.messages.slice(-this.maxMessages)
    }
    // TODO: 可扩展按 token 裁剪
  }

  // 构建上下文
  buildContext(systemPrompt?: string): Message[] {
    const context: Message[] = []
    
    if (systemPrompt) {
      context.push({ role: 'system', content: systemPrompt })
    }
    
    context.push(...this.messages)
    
    return context
  }
}
