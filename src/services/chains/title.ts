import { defaultLLM } from "../core/llm";
import { TITLE_SYSTEM_PROMPT, buildTitlePrompt } from "../core/prompt";
import { JsonOutputParser } from "../core/output";
import { BufferMemory } from "../core/memory";

export interface TitleOptions {
  keyword: string;
  count?: number;
  model?: string;
  temperature?: number;
}

export async function generateTitles(options: TitleOptions): Promise<string[]> {
  const {
    keyword,
    count = 5,
    model = "MiniMax-M2.5",
    temperature = 0.8,
  } = options;

  const { system, user } = buildTitlePrompt(keyword);

  const memory = new BufferMemory({ maxMessages: 10 });
  memory.addMessage("system", system);
  memory.addMessage("user", user);

  const response = await defaultLLM.chat({
    model,
    messages: memory.getMessages(),
    temperature,
    max_tokens: 1000,
  });

  const parser = new JsonOutputParser({ strict: false });
  const lines = parser.parseLines(response.content);

  return lines.slice(0, count);
}
