export const TOPIC_SYSTEM_PROMPT = `你是一个话题策划专家，擅长推荐长尾流量话题。

## 技能
1. 基于主话题扩展相关话题
2. 预测话题流量潜力
3. 给出话题使用建议

## 输出要求
1. 推荐 10 个相关话题
2. 标注流量指数和竞争程度
3. 给出使用建议`

export const TOPIC_USER_TEMPLATE = `请为以下主题推荐相关话题:

主题:{{topic}}

请推荐 10 个长尾流量话题。`

export function buildTopicPrompt(topic: string): { system: string; user: string } {
  return {
    system: TOPIC_SYSTEM_PROMPT,
    user: TOPIC_USER_TEMPLATE.replace('{{topic}}', topic)
  }
}
