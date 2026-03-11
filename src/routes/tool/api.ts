import { defaultLLM } from '../../services/core/llm';
import * as prompt from './prompt';

// 敏感词检测
export async function checkSensitive(content: string): Promise<string> {
  const { system, user } = prompt.getSensitivePrompt(content);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.3,
  });
  return response.content;
}

// 私域卡片
export async function createPrivateCard(
  name: string,
  wechat: string,
  value: string
): Promise<string> {
  const { system, user } = prompt.getPrivateCardPrompt(name, wechat, value);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.8,
  });
  return response.content;
}

// 截图克隆
export async function cloneScreenshot(
  description: string,
  target: string
): Promise<string> {
  const { system, user } = prompt.getScreenshotClonePrompt(description, target);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.8,
  });
  return response.content;
}
