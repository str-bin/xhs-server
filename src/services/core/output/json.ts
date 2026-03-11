export interface JsonParseOptions {
  schema?: Record<string, any>
  strict?: boolean
}

export class JsonOutputParser {
  private options: JsonParseOptions

  constructor(options: JsonParseOptions = {}) {
    this.options = options
  }

  parse(text: string): any {
    // 尝试提取 JSON
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) 
      || text.match(/```\n([\s\S]*?)\n```/)
      || text.match(/\{[\s\S]*\}/)

    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1] || jsonMatch[0])
      } catch {
        // JSON 解析失败，继续尝试其他方式
      }
    }

    // 如果不要求严格模式，返回原始文本
    if (!this.options.strict) {
      return { _raw: text }
    }

    throw new Error('无法解析 JSON 输出')
  }

  // 解析为字符串数组（适用于标题列表等）
  parseLines(text: string): string[] {
    const lines = text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      // 去除编号
      .map(line => line.replace(/^\d+[.、]\s*/, ''))
      // 过滤掉 Markdown 标题格式 (# 标题) 和加粗格式 (**文字**)
      .filter(line => !line.startsWith('#') && !line.match(/^\*\*.*\*\*$/))
      // 过滤掉只包含 emoji 的行
      .filter(line => !line.match(/^[🎀✨🔥💡📊❓🔄✅😱]*$/))

    return lines
  }
}
