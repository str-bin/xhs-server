import { defaultLLM } from '../../services/core/llm';
import * as prompt from './prompt';

// 热门搜索分析
export async function hotSearch(keywords: string[]): Promise<string> {
  const { system, user } = prompt.getHotSearchPrompt(keywords);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.7,
  });
  return response.content;
}

// 话题推荐
export async function recommendTopic(topic: string): Promise<string> {
  const { system, user } = prompt.getTopicPrompt(topic);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.7,
  });
  return response.content;
}

// 抖音热榜
export async function douyinHot(data: string): Promise<string> {
  const { system, user } = prompt.getDouyinHotPrompt(data);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.7,
  });
  return response.content;
}

// 分析同行
export async function analyzeAccount(data: string): Promise<string> {
  const { system, user } = prompt.getAnalyzeAccountPrompt(data);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.7,
  });
  return response.content;
}

// 笔记诊断
export async function diagnoseNote(
  title: string,
  content: string,
  tags: string[]
): Promise<string> {
  const { system, user } = prompt.getDiagnoseNotePrompt(title, content, tags);
  const response = await defaultLLM.chat({
    model: 'MiniMax-M2.5',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.5,
  });
  return response.content;
}
