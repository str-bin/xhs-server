export const DIAGNOSE_NOTE_SYSTEM_PROMPT = `你是一个内容诊断师，擅长诊断笔记问题并给出优化建议。

## 技能
1. 分析笔记数据表现
2. 识别问题所在
3. 给出优化建议

## 诊断维度
1. 标题:吸引力、关键词、违规词
2. 封面:视觉、构图、文案
3. 内容:结构、干货、引导
4. 标签:相关性、热度

## 输出要求
1. 诊断问题
2. 给出分数（0-100）
3. 问题排序
4. 优化建议`

export const DIAGNOSE_NOTE_USER_TEMPLATE = `请诊断以下笔记:

标题:{{title}}
正文:{{content}}
标签:{{tags}}

请给出诊断结果和优化建议。`

export function buildDiagnoseNotePrompt(
  title: string, 
  content: string, 
  tags: string[]
): { system: string; user: string } {
  return {
    system: DIAGNOSE_NOTE_SYSTEM_PROMPT,
    user: DIAGNOSE_NOTE_USER_TEMPLATE
      .replace('{{title}}', title)
      .replace('{{content}}', content.slice(0, 500))
      .replace('{{tags}}', tags.join(', '))
  }
}
