import { BaseLLM, LLMRequest, LLMResponse, LLMOptions } from "./types";

export class OpenAIClient extends BaseLLM {
  constructor(options: LLMOptions = {}) {
    super({
      apiKey: options.apiKey,
      baseUrl: options.baseUrl || "https://api.minimaxi.com/v1",
      timeout: options.timeout || 30000,
      maxRetries: options.maxRetries || 3,
    });
  }

  async chat(request: LLMRequest): Promise<LLMResponse> {
    console.log("[LLM] Request:", JSON.stringify(request, null, 2));

    const resp = await fetch(`${this.baseUrl}/text/chatcompletion_v2`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: request.model,
        messages: request.messages,
        temperature: request.temperature ?? 0.7,
        max_tokens: request.max_tokens ?? 4096,
      }),
    });

    const data = await resp.json() as any;
    console.log("[LLM] Response:", JSON.stringify(data, null, 2));

    if (!resp.ok) {
      throw new Error(`API Error: ${JSON.stringify(data)}`);
    }

    const content = data.choices?.[0]?.message?.content || "";

    return { content, usage: data.usage };
  }

  async chatStream(
    request: LLMRequest,
    onChunk: (chunk: string) => void
  ): Promise<void> {
    const response = await this.chat(request);
    onChunk(response.content);
  }
}
