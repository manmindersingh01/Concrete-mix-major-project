/**
 * AWS Bedrock Client
 * Handles communication with Claude AI via AWS Bedrock Runtime
 */

import {
  BedrockRuntimeClient,
  InvokeModelCommand,
  InvokeModelCommandInput,
} from "@aws-sdk/client-bedrock-runtime";

// Initialize Bedrock client
// Note: AWS credentials should be set via environment variables:
// AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION
const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

export interface ClaudeMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ClaudeResponse {
  id: string;
  type: string;
  role: string;
  content: Array<{
    type: string;
    text: string;
  }>;
  model: string;
  stop_reason: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
  };
}

/**
 * Invoke Claude via AWS Bedrock
 * @param messages - Array of conversation messages
 * @param systemPrompt - Optional system prompt to guide Claude's behavior
 * @param maxTokens - Maximum tokens in response (default: 2048)
 * @returns Claude's response text
 */
export async function invokeClaude(
  messages: ClaudeMessage[],
  systemPrompt?: string,
  maxTokens: number = 2048
): Promise<string> {
  try {
    const payload = {
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: maxTokens,
      messages: messages,
      ...(systemPrompt && { system: systemPrompt }),
    };

    const input: InvokeModelCommandInput = {
      modelId: "anthropic.claude-3-5-sonnet-20241022-v2:0",
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify(payload),
    };

    const command = new InvokeModelCommand(input);
    const response = await client.send(command);

    if (!response.body) {
      throw new Error("No response body from Bedrock");
    }

    const responseBody: ClaudeResponse = JSON.parse(
      new TextDecoder().decode(response.body)
    );

    return responseBody.content[0].text;
  } catch (error) {
    console.error("Error invoking Claude:", error);
    throw new Error(
      `Failed to get AI response: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Check if AWS credentials are configured
 */
export function isBedrockConfigured(): boolean {
  return !!(
    process.env.AWS_ACCESS_KEY_ID &&
    process.env.AWS_SECRET_ACCESS_KEY &&
    process.env.AWS_REGION
  );
}
