/**
 * Bedrock Chat API Route
 * Handles AI chat requests to Claude via AWS Bedrock
 */

import { NextRequest, NextResponse } from "next/server";
import { invokeClaude, isBedrockConfigured, ClaudeMessage } from "@/lib/bedrock/client";
import { SYSTEM_PROMPTS } from "@/lib/bedrock/prompts";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    // Check if Bedrock is configured
    if (!isBedrockConfigured()) {
      return NextResponse.json(
        {
          error: "AWS Bedrock is not configured. Please set AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and AWS_REGION environment variables.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { messages, context, promptType = "mixDesignAssistant" } = body;

    // Validate messages
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid messages format. Expected non-empty array of messages." },
        { status: 400 }
      );
    }

    // Validate message format
    for (const msg of messages) {
      if (!msg.role || !msg.content || !["user", "assistant"].includes(msg.role)) {
        return NextResponse.json(
          { error: "Invalid message format. Each message must have 'role' (user|assistant) and 'content'." },
          { status: 400 }
        );
      }
    }

    // Get appropriate system prompt
    const systemPrompt =
      SYSTEM_PROMPTS[promptType as keyof typeof SYSTEM_PROMPTS] ||
      SYSTEM_PROMPTS.mixDesignAssistant;

    // Add context to the last user message if provided
    let enhancedMessages: ClaudeMessage[] = [...messages];
    if (context) {
      const lastIndex = enhancedMessages.length - 1;
      const lastMessage = enhancedMessages[lastIndex];

      if (lastMessage.role === "user") {
        enhancedMessages[lastIndex] = {
          ...lastMessage,
          content: `${lastMessage.content}\n\n**Context:**\n${typeof context === "string" ? context : JSON.stringify(context, null, 2)}`,
        };
      }
    }

    // Invoke Claude
    const response = await invokeClaude(enhancedMessages, systemPrompt, 2048);

    return NextResponse.json({
      response,
      success: true,
    });
  } catch (error) {
    console.error("Bedrock API error:", error);

    return NextResponse.json(
      {
        error: "Failed to process AI request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  const configured = isBedrockConfigured();

  return NextResponse.json({
    status: configured ? "configured" : "not configured",
    service: "AWS Bedrock",
    model: "Claude 3.5 Sonnet",
  });
}
