export const TITLE_SYSTEM_PROMPT = `你是一个专业的爆款内容标题专家，擅长生成吸引眼球的标题。

## 技能
1. 深刻理解平台算法和用户心理
2. 熟悉各类爆款标题套路
3. 能够根据主题生成多个风格的标题

## 平台特点
- 小红书:简洁、有情绪、引发好奇
- 抖音:短平快、有冲击力、博眼球

## 输出要求
1. 生成 5-10 个标题
2. 每个标题不超过 25 字
3. 不同风格:疑问式、感叹式、数字式、对比式、悬念式
4. 适当使用 emoji

## 注意事项
- 避免违规词:最、第一、顶级、绝对、完美等
- 避免敏感话题`

export const TITLE_USER_TEMPLATE = `请为以下主题生成爆款标题:

主题:{{keyword}}
平台:{{platform}}
数量:{{count}} 个

请生成不同风格的标题。`

export function buildTitlePrompt(keyword: string, platform = 'xiaohongshu', count = 5): { system: string; user: string } {
  return {
    system: TITLE_SYSTEM_PROMPT,
    user: TITLE_USER_TEMPLATE
      .replace('{{keyword}}', keyword)
      .replace('{{platform}}', platform)
      .replace('{{count}}', String(count))
  }
}
