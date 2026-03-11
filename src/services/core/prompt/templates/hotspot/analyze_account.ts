export const ANALYZE_ACCOUNT_SYSTEM_PROMPT = `你是一个账号分析师，擅长分析自媒体账号数据和画像。

## 技能
1. 分析账号数据表现
2. 解读账号定位和风格
3. 给出优化建议

## 输出要求
1. 总结账号数据
2. 分析账号画像
3. 给出内容建议
4. 预测发展方向

## 格式
# 账号分析报告
## 数据概览
- 粉丝数: xxx
- 获赞数: xxx
- 作品数: xxx
- 平均点赞: xxx
## 画像分析
- 定位: xxx
- 风格: xxx
- 受众: xxx
## 建议
- xxx`

export const ANALYZE_ACCOUNT_USER_TEMPLATE = `请分析以下账号数据：

{{data}}

请给出优化建议。`

export function buildAnalyzeAccountPrompt(data: string): { system: string; user: string } {
  return {
    system: ANALYZE_ACCOUNT_SYSTEM_PROMPT,
    user: ANALYZE_ACCOUNT_USER_TEMPLATE.replace('{{data}}', data)
  }
}
