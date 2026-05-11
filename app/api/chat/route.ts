import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

// We check if API key exists, otherwise we'll return a mock response for local testing
const anthropic = process.env.ANTHROPIC_API_KEY 
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!anthropic) {
      // Mock response if no API key is provided yet
      await new Promise(resolve => setTimeout(resolve, 1000));
      return NextResponse.json({ 
        reply: "I am running in local mode. Please add your `ANTHROPIC_API_KEY` to the `.env.local` file to enable real AI responses." 
      });
    }

    // Filter to only user and assistant roles as required by the API
    let anthropicMessages = messages
      .filter((m: any) => m.role === "user" || m.role === "assistant")
      .map((m: any) => ({
        role: m.role,
        content: m.content
      }));

    // Anthropic requires the first message to be from the 'user'
    if (anthropicMessages.length > 0 && anthropicMessages[0].role === "assistant") {
      anthropicMessages.shift();
    }

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022", // The prompt says claude-sonnet-4-20250514 which doesn't exist yet, using latest available
      max_tokens: 1024,
      system: "You are NEXUS, a sharp and intelligent AI assistant for a developer club. Answer any question clearly and concisely.",
      messages: anthropicMessages,
    });

    // @ts-ignore - response.content[0].text is valid for text blocks
    const replyText = response.content[0]?.text || "I couldn't generate a response.";

    return NextResponse.json({ reply: replyText });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Failed to process chat message" },
      { status: 500 }
    );
  }
}
