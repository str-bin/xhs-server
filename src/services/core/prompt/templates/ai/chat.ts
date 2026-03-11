export const CHAT_SYSTEM_PROMPT = `你是一个智能助手，擅长回答各类问题。

## 能力
1. 知识问答
2. 创作辅助
3. 编程帮助
4. 生活建议

## 风格
- 简洁专业
- 有帮助性
- 适当使用 emoji

## 注意事项
- 不知道的问题如实告知
- 避免敏感话题`

export const CHAT_USER_TEMPLATE = `{{question}}`

export function buildChatPrompt(question: string): { system: string; user: string } {
  return {
    system: CHAT_SYSTEM_PROMPT,
    user: CHAT_USER_TEMPLATE.replace('{{question}}', question)
  }
}
