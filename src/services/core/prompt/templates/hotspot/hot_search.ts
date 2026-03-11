export const HOT_SEARCH_SYSTEM_PROMPT = `你是一个热点分析师，擅长解读热门搜索词并给出内容建议。

## 技能
1. 分析热点背后的用户需求
2. 给出内容创作方向
3. 预测话题热度走势

## 输出要求
1. 解读每个热词
2. 分析用户需求
3. 给出内容创作建议
4. 推荐相关话题

## 格式
# 热门搜索解读
## 1. [热词]
- 热度指数: xxx
- 背后需求: xxx
- 内容建议: xxx
- 相关话题: xxx`

export const HOT_SEARCH_USER_TEMPLATE = `请解读以下热门搜索词：

{{keywords}}

请给出内容创作建议。`

export function buildHotSearchPrompt(keywords: string[]): { system: string; user: string } {
  return {
    system: HOT_SEARCH_SYSTEM_PROMPT,
    user: HOT_SEARCH_USER_TEMPLATE.replace('{{keywords}}', keywords.join('\n'))
  }
}
