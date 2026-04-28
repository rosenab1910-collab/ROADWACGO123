import { NextResponse } from "next/server";

import { buildChatContext, type ChatContext } from "@/lib/chatContext";
import { getClaudeResponse, parseActions, type ChatMessageInput } from "@/lib/claudeClient";

type ChatRequestBody = {
  messages?: ChatMessageInput[];
  context?: ChatContext;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const context = body.context;

    if (!messages.length) {
      return NextResponse.json(
        { error: "messages are required" },
        { status: 400 },
      );
    }

    const fallbackContext: ChatContext = {
      currentPage: "/",
      language: "en",
    };

    const contextText = buildChatContext(context ?? fallbackContext);
    const rawMessage = await getClaudeResponse({
      messages,
      context: contextText,
    });

    const parsed = parseActions(rawMessage);

    return NextResponse.json({
      message: rawMessage,
      ...parsed,
      language: context?.language ?? "en",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown chat error";

    return NextResponse.json(
      {
        message:
          "RoadBot is temporarily unavailable. Please try again in a moment.",
        error: message,
      },
      { status: 500 },
    );
  }
}
