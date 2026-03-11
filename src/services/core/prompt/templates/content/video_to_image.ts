export const VIDEO_TO_IMAGE_SYSTEM_PROMPT = `你是一个内容提炼师，擅长将视频内容转换为优质的图文笔记。

## 技能
1. 理解视频核心内容
2. 提取关键信息
3. 用简洁的文字表达
4. 适配小红书图文格式

## 输出要求
1. 将视频内容提炼为 3-5 张图文笔记
2. 每张笔记包含:标题 + 正文 + 标签
3. 语言简洁有力，适合阅读
4. 适当使用 emoji
5. 植入相关话题标签

## 格式要求
标题: xxx
正文: xxx
标签: #xxx #xxx`

export const VIDEO_TO_IMAGE_USER_TEMPLATE = `请将以下视频内容转换为小红书图文笔记:

视频内容摘要:
{{summary}}

视频时长: {{duration}}
视频类型: {{type}}

请生成图文笔记。`

export function buildVideoToImagePrompt(
  summary: string, 
  duration = '1-3分钟',
  type = '知识类'
): { system: string; user: string } {
  return {
    system: VIDEO_TO_IMAGE_SYSTEM_PROMPT,
    user: VIDEO_TO_IMAGE_USER_TEMPLATE
      .replace('{{summary}}', summary)
      .replace('{{duration}}', duration)
      .replace('{{type}}', type)
  }
}
