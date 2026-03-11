import { defaultLLM } from '../../services/core/llm';
import * as prompt from './prompt';

// 爆款改写
export async function rewriteContent(
  content: string,
  platform: string = 'xiaohongshu'
): Promise<string> {
  const { system, user } = prompt.getRewritePrompt(content, platform);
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

// 爆款写作（5段式结构）
export async function viralWriting(
  topic: string,
  category: string = '职场'
): Promise<string> {
  const { system, user } = prompt.getViralWritingPrompt(topic, category);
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
