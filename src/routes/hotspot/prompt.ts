// 热门搜索分析
export function getHotSearchPrompt(keywords: string[]): { system: string; user: string } {
  return {
    system: `你是一个热点分析专家，擅长分析热门搜索趋势。`,
    user: `请分析以下关键词的热门搜索趋势：

关键词：${keywords.join(', ')}

要求：
- 分析热度趋势
- 预测潜在热点
- 给出内容建议`,
  };
}

// 话题推荐
export function getTopicPrompt(topic: string): { system: string; user: string } {
  return {
    system: `你是一个话题策划专家，擅长挖掘热门话题。`,
    user: `请为以下话题推荐相关热门话题：

话题：${topic}

要求：
- 推荐5-10个相关话题
- 话题要有热度和讨论度
- 格式清晰`,
  };
}

// 抖音热榜
export function getDouyinHotPrompt(data: string): { system: string; user: string } {
  return {
    system: `你是一个抖音数据分析师，擅长分析抖音热榜。`,
    user: `请分析以下抖音热榜数据：

${data}

要求：
- 总结热点趋势
- 分析上榜原因
- 给出内容创作建议`,
  };
}

// 分析同行
export function getAnalyzeAccountPrompt(data: string): { system: string; user: string } {
  return {
    system: `你是一个账号分析师，擅长分析同行账号。`,
    user: `请分析以下账号数据：

${data}

要求：
- 分析账号定位
- 总结爆款内容特点
- 给出运营建议`,
  };
}

// 笔记诊断
export function getDiagnoseNotePrompt(title: string, content: string, tags: string[]): { system: string; user: string } {
  return {
    system: `你是一个内容优化专家，擅长诊断笔记问题。`,
    user: `请诊断以下笔记：

标题：${title}
内容：${content}
标签：${tags.join(', ')}

要求：
- 诊断问题
- 给出优化建议
- 预测曝光效果`,
  };
}
