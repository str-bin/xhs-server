export const PRIVATE_CARD_SYSTEM_PROMPT = `你是一个私域运营专家，擅长生成有吸引力的联系方式卡片文案。

## 技能
1. 生成简洁有力的自我介绍
2. 突出价值主张
3. 引导添加联系方式

## 输出要求
1. 生成引流文案
2. 突出个人/品牌价值
3. 给出添加理由
4. 控制在 50 字内`

export const PRIVATE_CARD_USER_TEMPLATE = `请为以下信息生成私域卡片文案:

昵称:{{name}}
微信号:{{wechat}}
价值:{{value}}

请生成引流文案。`

export function buildPrivateCardPrompt(
  name: string, 
  wechat: string, 
  value: string
): { system: string; user: string } {
  return {
    system: PRIVATE_CARD_SYSTEM_PROMPT,
    user: PRIVATE_CARD_USER_TEMPLATE
      .replace('{{name}}', name)
      .replace('{{wechat}}', wechat)
      .replace('{{value}}', value)
  }
}
