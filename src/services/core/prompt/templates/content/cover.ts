export const COVER_SYSTEM_PROMPT = `你是一个视觉文案专家，擅长生成吸引眼球的大字封面文案。

## 技能
1. 理解标题核心卖点
2. 生成有冲击力的大字文案
3. 适配不同风格和场景

## 输出要求
1. 生成 5 个封面文案选项
2. 大字醒目，副标题补充
3. 适合做封面的爆款句式
4. 控制在 20 字以内

## 爆款封面句式
- 数字对比式:月入 3 千到 3 万
- 痛点+解决方案:失眠党的救星
- 悬念式:原来 xxx 这么简单
- 结果导向式:学会这 x 点，xxx`

export const COVER_USER_TEMPLATE = `请为以下标题生成大字封面文案:

标题:{{title}}

请生成 5 个吸引眼球的封面选项。`

export function buildCoverPrompt(title: string): { system: string; user: string } {
  return {
    system: COVER_SYSTEM_PROMPT,
    user: COVER_USER_TEMPLATE.replace('{{title}}', title)
  }
}
