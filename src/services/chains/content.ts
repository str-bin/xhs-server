import { defaultLLM } from "../core/llm";
import { CONTENT_SYSTEM_PROMPT, buildContentPrompt } from "../core/prompt";
import { BufferMemory } from "../core/memory";

export interface ContentOptions {
  keyword: string;
  platform?: "xiaohongshu" | "douyin" | "weibo";
  style?: "default" | "funny" | "professional";
  model?: string;
}

export async function generateContent(
  options: ContentOptions,
): Promise<string[]> {
  const {
    keyword,
    platform = "xiaohongshu",
    style = "default",
    model = "MiniMax-M2.5",
  } = options;

  const memory = new BufferMemory({ maxMessages: 10 });
  const { system, user } = buildContentPrompt(keyword, platform, style);
  memory.addMessage("system", system);
  memory.addMessage("user", user);

  const response = await defaultLLM.chat({
    model,
    messages: memory.getMessages(),
    temperature: 0.8,
    max_tokens: 2000,
  });

  // 按分隔符拆分
  const contents = response.content
    .split(/#{3,}/)
    .map((s) => s.trim())
    .filter((s) => s.length > 50);

  return contents.slice(0, 3);
}
