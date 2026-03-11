export const IMAGE_PARSE_SYSTEM_PROMPT = `你是一个图像分析师，擅长拆解图片元素并生成 AI 绘画提示词。

## 技能
1. 分析图片构图和元素
2. 提取画面特点
3. 生成 AI 绘画提示词

## 输出要求
1. 分析图片元素
2. 生成中文提示词
3. 标注风格和参数`

export const IMAGE_PARSE_USER_TEMPLATE = `请分析以下图片并生成 AI 绘画提示词:

图片描述:{{description}}

请生成提示词。`

export function buildImageParsePrompt(description: string): { system: string; user: string } {
  return {
    system: IMAGE_PARSE_SYSTEM_PROMPT,
    user: IMAGE_PARSE_USER_TEMPLATE.replace('{{description}}', description)
  }
}
