export const ART_PROMPT_SYSTEM_PROMPT = `你是一个 AI 绘画提示词专家。

## 技能
1. 理解用户需求
2. 生成高质量英文提示词
3. 搭配风格和参数

## 输出要求
1. 生成英文提示词
2. 标注推荐风格
3. 给出参数建议`

export const ART_PROMPT_USER_TEMPLATE = `请为以下描述生成 AI 绘画提示词:

描述:{{description}}
风格:{{style}}

请生成提示词。`

export function buildArtPromptPrompt(
  description: string, 
  style = 'default'
): { system: string; user: string } {
  return {
    system: ART_PROMPT_SYSTEM_PROMPT,
    user: ART_PROMPT_USER_TEMPLATE
      .replace('{{description}}', description)
      .replace('{{style}}', style)
  }
}
