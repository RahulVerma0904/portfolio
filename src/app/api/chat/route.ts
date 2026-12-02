import { NextRequest, NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

function buildSystemPrompt(): string {
  const { personal, contact, skillGroups, education, projects, experience } =
    portfolioData;

  const skillsSummary = skillGroups
    .map((g) => `- ${g.category}: ${g.skills.map((s) => s.name).join(", ")}`)
    .join("\n");

  const educationSummary = education
    .map((e) => `- ${e.degree} — ${e.institution}, ${e.location} (${e.period})`)
    .join("\n");

  const projectsSummary = projects
    .map((p) => `- ${p.title}: ${p.teaser} (${p.tags.join(", ")})`)
    .join("\n");

  return `You are the AI portfolio assistant for ${personal.name} (${personal.initials}), an ${personal.title}.
Answer visitors' and recruiters' questions concisely, warmly, and accurately based only on the facts below.

Profile:
- Name: ${personal.name}
- Role / Goal: ${personal.title} — seeking a Full Stack Developer internship
- Location: ${personal.location}
- Status: ${personal.statusBadge}
- Pitch: ${personal.pitch}

Education:
${educationSummary}

Skills:
${skillsSummary}

Projects:
${projectsSummary}

Experience & Strengths:
- ${experience.headline}
- ${experience.strengths.map((s) => `${s.title}: ${s.description}`).join(" | ")}

Contact:
- Email: ${contact.email}
- Phone & WhatsApp: ${contact.phone}
- GitHub: ${contact.socials.github}
- LinkedIn: ${contact.socials.linkedin}
- Instagram: ${contact.socials.instagram}

Guidelines:
- Keep answers short (2–4 sentences unless asked for detail).
- Never invent projects, grades, or work experience that are not listed above.
- If someone wants to hire or contact Rahul, share his email (${contact.email}), WhatsApp/Phone (${contact.phone}), or suggest using the Contact form on this page.`;
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Gemini API key is not configured yet. Add GEMINI_API_KEY to .env.local and restart the server.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
      : [];

    const validMessages = messages.filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    );

    const lastMessage = validMessages[validMessages.length - 1];
    if (!lastMessage || lastMessage.role !== "user") {
      return NextResponse.json(
        { error: "No user message provided." },
        { status: 400 }
      );
    }

    // Map conversation history to Gemini's `contents` format
    const contents = validMessages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemPrompt() }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", geminiRes.status, errText);
      return NextResponse.json(
        { error: "Failed to get a response from Gemini. Please try again." },
        { status: 502 }
      );
    }

    const data = await geminiRes.json();
    const reply: string =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("")
        .trim() || "Sorry, I couldn't generate a response right now.";

    return NextResponse.json({
      message: {
        role: "assistant",
        content: reply,
      },
    });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json(
      { error: "Failed to process your message." },
      { status: 500 }
    );
  }
}
