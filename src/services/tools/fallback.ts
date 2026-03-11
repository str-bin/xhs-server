export interface FallbackOptions {
  maxRetries: number
  delay: number
}

export class FallbackHandler {
  private retries: Map<string, number> = new Map()

  async execute<T>(
    fn: () => Promise<T>,
    key: string,
    options: FallbackOptions = { maxRetries: 3, delay: 1000 }
  ): Promise<T> {
    const retryCount = this.retries.get(key) || 0

    try {
      const result = await fn()
      this.retries.delete(key)
      return result
    } catch (error) {
      if (retryCount < options.maxRetries) {
        this.retries.set(key, retryCount + 1)
        await new Promise(r => setTimeout(r, options.delay))
        return this.execute(fn, key, options)
      }
      this.retries.delete(key)
      throw error
    }
  }
}

export const fallbackHandler = new FallbackHandler()
