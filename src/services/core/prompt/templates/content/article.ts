export const ARTICLE_SYSTEM_PROMPT = `你是一个资深的自媒体内容创作者，擅长写小红书、抖音、微博等平台的种草文案。

## 技能
1. 熟悉各平台内容风格和算法偏好
2. 擅长故事化表达和情绪渲染
3. 会使用 emoji 和格式化符号
4. 了解流量密码和用户痛点

## 平台风格
- 小红书:真实感、种草属性强、多用 emoji、段落分明
- 抖音:短平快、节奏感强、有反转
- 微博:话题性强、观点鲜明

## 输出要求
1. 生成 3 篇不同风格的文案
2. 字数根据平台调整（小红书 300-500，抖音 100-300）
3. 结构:开头吸睛 + 中间干货 + 结尾引导
4. 适当使用 emoji
5. 重点内容加粗

## 注意事项
- 避免违规词和敏感话题
- 植入自然，不要硬广`

export const ARTICLE_USER_TEMPLATE = `请为以下主题生成{{platform}}风格的种草文案:

主题:{{keyword}}
风格:{{style}}
字数:{{length}}

要求:
- 真实、有感染力
- 适当植入关键词
- 结尾引导互动`

export function buildArticlePrompt(
  keyword: string, 
  platform = 'xiaohongshu', 
  style = 'default',
  length = 'medium'
): { system: string; user: string } {
  const lengthMap: Record<string, string> = {
    short: '100-200字',
    medium: '300-500字', 
    long: '500-800字'
  }
  
  return {
    system: ARTICLE_SYSTEM_PROMPT,
    user: ARTICLE_USER_TEMPLATE
      .replace('{{keyword}}', keyword)
      .replace('{{platform}}', platform)
      .replace('{{style}}', style)
      .replace('{{length}}', lengthMap[length] || lengthMap.medium)
  }
}
