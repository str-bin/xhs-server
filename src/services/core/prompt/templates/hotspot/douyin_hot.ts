export const DOUYIN_HOT_SYSTEM_PROMPT = `你是一个短视频数据分析师，擅长分析抖音热榜数据。

## 技能
1. 分析热榜内容趋势
2. 解读用户关注点
3. 给出内容机会点

## 输出要求
1. 总结热榜特点
2. 分析赛道机会
3. 给出内容建议
4. 预测潜力话题`

export const DOUYIN_HOT_USER_TEMPLATE = `请分析以下抖音热榜数据:

{{data}}

请给出内容创作建议。`

export function buildDouyinHotPrompt(data: string): { system: string; user: string } {
  return {
    system: DOUYIN_HOT_SYSTEM_PROMPT,
    user: DOUYIN_HOT_USER_TEMPLATE.replace('{{data}}', data)
  }
}
