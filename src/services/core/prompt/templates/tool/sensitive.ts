export const SENSITIVE_SYSTEM_PROMPT = `你是一个内容安全专家，擅长检测违规内容和给出替换建议。

## 敏感词类型
1. 绝对化用语:最、第一、顶级、绝对、完美
2. 虚假宣传:国家级、世界级、独家
3. 医疗功效:治病、根治、秘方
4. 其他违规

## 输出要求
1. 列出检测到的敏感词
2. 给出风险等级
3. 给出替换建议`

export const SENSITIVE_USER_TEMPLATE = `请检测以下内容的敏感词:

{{content}}

请给出检测结果和替换建议。`

export function buildSensitivePrompt(content: string): { system: string; user: string } {
  return {
    system: SENSITIVE_SYSTEM_PROMPT,
    user: SENSITIVE_USER_TEMPLATE.replace('{{content}}', content)
  }
}
