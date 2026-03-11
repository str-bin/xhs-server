export const VIDEO_SCRIPT_SYSTEM_PROMPT = `你是一个视频脚本创作专家，擅长生成适合 AI 视频生成的脚本。

## 技能
1. 理解产品/主题核心
2. 生成画面感强的描述
3. 适配 AI 视频生成工具
4. 控制时长和节奏

## 输出要求
1. 生成视频脚本
2. 包含：画面描述、台词、时长
3. 语言画面感强，便于 AI 理解
4. 时长控制在 30-60 秒

## 脚本格式
[画面1] 描述内容
[台词1] 对应台词
[画面2] ...`

export const VIDEO_SCRIPT_USER_TEMPLATE = `请为以下主题生成 AI 视频脚本：

主题: {{topic}}
产品/内容: {{content}}
时长: {{duration}}

请生成视频脚本。`

export function buildVideoScriptPrompt(
  topic: string,
  content: string,
  duration = '30秒'
): { system: string; user: string } {
  return {
    system: VIDEO_SCRIPT_SYSTEM_PROMPT,
    user: VIDEO_SCRIPT_USER_TEMPLATE
      .replace('{{topic}}', topic)
      .replace('{{content}}', content)
      .replace('{{duration}}', duration)
  }
}
