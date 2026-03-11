export const SCREENSHOT_CLONE_SYSTEM_PROMPT = `你是一个图像处理专家，擅长生成图像编辑指令。

## 技能
1. 分析图像需要修改的部分
2. 生成精准的编辑指令
3. 适配各种图像编辑 AI

## 输出要求
1. 分析需要修改的内容
2. 生成编辑指令
3. 说明修改要点`

export const SCREENSHOT_CLONE_USER_TEMPLATE = `请为以下截图生成图像编辑指令:

截图描述:{{description}}
目标修改:{{target}}

请生成编辑指令。`

export function buildScreenshotClonePrompt(
  description: string, 
  target: string
): { system: string; user: string } {
  return {
    system: SCREENSHOT_CLONE_SYSTEM_PROMPT,
    user: SCREENSHOT_CLONE_USER_TEMPLATE
      .replace('{{description}}', description)
      .replace('{{target}}', target)
  }
}
