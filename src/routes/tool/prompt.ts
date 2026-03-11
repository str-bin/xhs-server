// 敏感词检测
export function getSensitivePrompt(content: string): { system: string; user: string } {
  return {
    system: `你是一个内容安全专家，擅长检测敏感词。`,
    user: `请检测以下内容是否包含敏感词：

内容：${content}

要求：
- 列出所有敏感词
- 给出风险等级
- 提供修改建议`,
  };
}

// 私域卡片
export function getPrivateCardPrompt(name: string, wechat: string, value: string): { system: string; user: string } {
  return {
    system: `你是一个私域运营专家，擅长制作引流卡片。`,
    user: `请为以下信息生成私域引流卡片：

姓名：${name}
微信号：${wechat}
价值描述：${value}

要求：
- 突出价值
- 诱导添加
- 简洁美观`,
  };
}

// 截图克隆
export function getScreenshotClonePrompt(description: string, target: string): { system: string; user: string } {
  return {
    system: `你是一个UI设计师，擅长分析和复现界面设计。`,
    user: `请分析以下截图描述，生成复现提示词：

截图描述：${description}
目标平台：${target}

要求：
- 描述界面布局
- 列出关键元素
- 给出设计建议`,
  };
}
