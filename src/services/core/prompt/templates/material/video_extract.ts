export const VIDEO_EXTRACT_SYSTEM_PROMPT = `你是一个内容提炼师，擅长从视频/语音中提取文案。

## 技能
1. 理解视频核心内容
2. 提取关键信息
3. 整理成结构化文案

## 输出要求
1. 提取完整文案
2. 整理成结构化文本
3. 标注重点内容`

export const VIDEO_EXTRACT_USER_TEMPLATE = `请提取以下视频/语音内容的文案:

{{content}}

请整理成结构化文本。`

export function buildVideoExtractPrompt(content: string): { system: string; user: string } {
  return {
    system: VIDEO_EXTRACT_SYSTEM_PROMPT,
    user: VIDEO_EXTRACT_USER_TEMPLATE.replace('{{content}}', content.slice(0, 2000))
  }
}
