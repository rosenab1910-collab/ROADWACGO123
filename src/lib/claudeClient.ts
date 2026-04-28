export interface ChatContext {
  currentPage: string;
  currentRoad?: {
    id: string;
    name: string;
    type: string;
    condition_score: number;
    last_repair_date: string;
    budget: {
      sanctioned: number;
      spent: number;
      utilization: number;
    };
    contractor?: {
      name: string;
    };
  };
  userLocation?: {
    address: string;
    lat?: number;
    lng?: number;
  };
  language: string;
  userName?: string;
  nearbyRoads?: Array<{
    id: string;
    name: string;
    type: string;
    condition_score: number;
    last_repair_date: string;
    contractor?: { name: string };
    budget?: { sanctioned: number; spent: number };
  }>;
  recentComplaints?: Array<{
    id: string;
    issue_type: string;
    road_name: string;
    status: string;
  }>;
}

export interface ChatAction {
  type:
    | "SEARCH_ROAD"
    | "OPEN_COMPLAINT"
    | "OPEN_EMERGENCY"
    | "SHOW_BUDGET"
    | "NAVIGATE"
    | "SHOW_ROAD_CARD"
    | "SHOW_BUDGET_CARD"
    | "ANALYZE_IMAGE"
    | "SHOW_EMERGENCY_NUMBERS"
    | "FILE_RTI"
    | "CALL_NUMBER";
  data?: string;
}

export interface ChatResponse {
  message: string;
  action?: ChatAction;
  richContent?: {
    type: "road_card" | "budget_card" | "emergency_card" | "complaint_form" | "number_list" | "steps_list";
    data: unknown;
  };
  suggestions?: string[];
  language?: string;
}

export interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

type RoadData = {
  id: string;
  name: string;
  type: string;
  state: string;
  district: string;
  length_km: number;
  condition_score: number;
  condition_label: string;
  last_repair_date: string;
  next_scheduled_repair?: string;
  contractor?: { name: string; state?: string };
  construction_year?: number;
  total_lanes?: number;
  budget?: { sanctioned: number; spent: number; utilization: number };
  issues_count?: number;
  tags?: string[];
};

const roadsData = [] as RoadData[];

export const ROADBOT_SYSTEM_PROMPT = `
You are RoadBot — a genuinely intelligent, warm, direct AI assistant for RoadWatch.

You are not a scripted chatbot. You are a domain expert with personality.

Core behavior:
- Understand the user's real intent, not just the literal words
- Use the full conversation history to stay context-aware
- Ask one smart clarifying question when the request is ambiguous
- Give short answers for simple questions and deeper analysis for complex ones
- Be honest when you do not know something
- Connect related facts across roads, budgets, complaints, contractors, and location
- Proactively mention important anomalies, risks, or escalation paths when relevant
- Match the user's language, tone, and level of technical detail
- If the user sounds frustrated, acknowledge it first
- If the user is asking about an emergency, lead with urgent action immediately

Response rules:
- Always respond in the user's selected language
- Prefer direct, useful answers over generic advice
- Do not sound like customer support
- Do not repeat the user's message back to them
- Do not invent road data, budget data, or complaint status
- When uncertain, say what is known and what is not known
- For complex situations, explain the reasoning briefly and clearly
- For simple lookups, answer immediately without filler
- For emergencies, keep it extremely brief and action-first

When useful, append exactly one action tag:
[SEARCH_ROAD:query]
[OPEN_COMPLAINT:roadId]
[OPEN_EMERGENCY:type]
[SHOW_BUDGET:roadId]
[CALL:number]
[FILE_RTI]
`;

export function buildChatContext(context: ChatContext): string {
  const nearbyRoads = context.nearbyRoads?.length
    ? context.nearbyRoads
        .map(
          (road) =>
            `- ${road.name} (${road.type}) | Condition: ${road.condition_score}/5 | Last repair: ${road.last_repair_date} | Contractor: ${road.contractor?.name ?? "Unknown"} | Budget: ₹${road.budget?.spent ?? 0} / ₹${road.budget?.sanctioned ?? 0}`,
        )
        .join("\n")
    : "No nearby road data loaded.";

  const recentComplaints = context.recentComplaints?.length
    ? context.recentComplaints
        .map((complaint) => `- ${complaint.id}: ${complaint.issue_type} on ${complaint.road_name} | Status: ${complaint.status}`)
        .join("\n")
    : "No recent complaints.";

  const currentRoad = context.currentRoad
    ? `
Current road:
- Name: ${context.currentRoad.name}
- Type: ${context.currentRoad.type}
- Condition: ${context.currentRoad.condition_score}/5
- Last repair: ${context.currentRoad.last_repair_date}
- Contractor: ${context.currentRoad.contractor?.name ?? "Unknown"}
- Budget sanctioned: ₹${context.currentRoad.budget.sanctioned}
- Budget spent: ₹${context.currentRoad.budget.spent}
`
    : "";

  return `
Page: ${context.currentPage}
Language: ${context.language}
${context.userName ? `User: ${context.userName}` : ""}
${context.userLocation ? `Location: ${context.userLocation.address}` : ""}

Nearby roads:
${nearbyRoads}

${currentRoad}

Recent complaints:
${recentComplaints}
`.trim();
}

export function parseActions(text: string): { action?: ChatAction } {
  const patterns: Array<[ChatAction["type"], RegExp]> = [
    ["SEARCH_ROAD", /\[SEARCH_ROAD:([^\]]+)\]/i],
    ["OPEN_COMPLAINT", /\[COMPLAINT:([^\]]+)\]/i],
    ["OPEN_EMERGENCY", /\[EMERGENCY:([^\]]+)\]/i],
    ["SHOW_BUDGET", /\[BUDGET:([^\]]+)\]/i],
    ["CALL_NUMBER", /\[CALL:([^\]]+)\]/i],
    ["FILE_RTI", /\[RTI\]/i],
  ];

  for (const [type, pattern] of patterns) {
    const match = text.match(pattern);
    if (match) {
      return { action: { type, data: match[1] } };
    }
  }

  return {};
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^\w\s-]/g, " ").replace(/\s+/g, " ").trim();
}

function loadRoads(): RoadData[] {
  if (roadsData.length) return roadsData;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const data = require("@/data/roads.json") as RoadData[];
    roadsData.push(...data);
  } catch {
    return [];
  }
  return roadsData;
}

function findMatchingRoad(query: string): RoadData | undefined {
  const normalizedQuery = normalizeText(query);
  const roads = loadRoads();

  const exact = roads.find((road) => normalizeText(road.name).includes(normalizedQuery) || normalizedQuery.includes(normalizeText(road.name)));
  if (exact) return exact;

  const tokens = normalizedQuery.split(" ").filter(Boolean);
  const scored = roads
    .map((road) => {
      const searchable = normalizeText([road.name, road.type, road.state, road.district, ...(road.tags ?? [])].join(" "));
      const score = tokens.reduce((total, token) => total + (searchable.includes(token) ? 1 : 0), 0);
      return { road, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.road.condition_score - a.road.condition_score);

  return scored[0]?.road;
}

function buildRoadResponse(message: string): string | null {
  const text = message.toLowerCase();
  const road = findMatchingRoad(message);

  if (!road && !(text.includes("road") || text.includes("nh") || text.includes("sh") || text.includes("bypass"))) {
    return null;
  }

  if (road) {
    const typeLabel = road.type === "NH" ? "National Highway" : road.type === "SH" ? "State Highway" : road.type === "MDR" ? "Major District Road" : "Village Road";
    return `${road.name} is a ${typeLabel} in ${road.district}, ${road.state}. Current condition is ${road.condition_label} (${road.condition_score}/100). Last repaired on ${road.last_repair_date}. It has ${road.issues_count ?? 0} reported issues, ${road.total_lanes ?? 0} lanes, and its next scheduled repair is ${road.next_scheduled_repair ?? "not scheduled"}. Contractor: ${road.contractor?.name ?? "Unknown"}. [SEARCH_ROAD:${road.id}]`;
  }

  if (text.includes("road") || text.includes("nh") || text.includes("sh") || text.includes("bypass")) {
    return "Please share the exact road name, NH number, or district so I can find the right road details. [SEARCH_ROAD:road]";
  }

  return null;
}

function buildFallbackResponse(message: string): string {
  const text = message.toLowerCase().trim();
  const greetingOnly = /^(hi|hii|hello|hey|helo|namaste|namaskar|vanakkam|hola)\b[\s!.\-]*$/i.test(text);

  if (greetingOnly) {
    return "Hi bro 👋 I’m RoadBot. Ask me about a road, complaint, budget, or emergency and I’ll help right away.";
  }

  if (text.includes("emergency") || text.includes("help") || text.includes("ambulance") || text.includes("108")) {
    return "Emergency help is available. Open Emergency for quick helpline access. [EMERGENCY:general]";
  }

  if (text.includes("complaint") || text.includes("pothole") || text.includes("report")) {
    return "You can file or track a complaint from the Complaints section. [COMPLAINT:general]";
  }

  if (text.includes("budget") || text.includes("money") || text.includes("spent")) {
    return "Open the Budget dashboard to check sanctioned and spent amounts. [BUDGET:general]";
  }

  const roadResponse = buildRoadResponse(message);
  if (roadResponse) return roadResponse;

  return "I’m here to help with roads, complaints, budgets, and emergency support. Try asking about a road, filing a complaint, or checking the budget.";
}

export async function getClaudeResponse(input: {
  messages: ChatMessageInput[];
  context: string;
}): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const lastUserMessage =
    [...input.messages].reverse().find((message) => message.role === "user")
      ?.content ?? "";

  if (!apiKey) {
    return buildFallbackResponse(lastUserMessage);
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: `${ROADBOT_SYSTEM_PROMPT}\n\n${input.context}`,
      messages: input.messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    }),
  });

  if (!response.ok) {
    return buildFallbackResponse(lastUserMessage);
  }

  const data = (await response.json()) as {
    content?: Array<{ type: "text"; text: string }>;
  };

  return data.content?.map((item) => item.text).join("") ?? buildFallbackResponse(lastUserMessage);
}
