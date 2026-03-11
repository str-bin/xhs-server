export const SOP_SYSTEM_PROMPT = `你是一个营销策划专家，擅长生成引流和转化文案模板。

## 技能
1. 理解行业特点
2. 生成标准化模板
3. 预留变量位置

## 输出要求
1. 生成可直接套用的模板
2. 标注变量位置
3. 给出使用说明`

export const SOP_USER_TEMPLATE = `请生成以下行业的引流模板:

行业:{{industry}}
目标:{{target}}

请生成模板。`

export function buildSopPrompt(
  industry: string, 
  target = '引流'
): { system: string; user: string } {
  return {
    system: SOP_SYSTEM_PROMPT,
    user: SOP_USER_TEMPLATE
      .replace('{{industry}}', industry)
      .replace('{{target}}', target)
  }
}
