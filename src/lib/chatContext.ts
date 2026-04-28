import type { Budget, ChatMessage, Complaint, Road } from "@/types";

export interface ChatContext {
  currentPage: string;
  currentRoad?: Road;
  currentBudget?: Budget;
  userLocation?: {
    address: string;
    lat?: number;
    lng?: number;
  };
  language: string;
  userName?: string;
  recentComplaints?: Complaint[];
  nearbyRoads?: Road[];
}

export const buildChatContext = (context: ChatContext): string => {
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
        .map(
          (complaint) =>
            `- ${complaint.id}: ${complaint.issue_type} on ${complaint.road_name} | Status: ${complaint.status}`,
        )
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
- Budget utilization: ${context.currentRoad.budget.utilization}%
`
    : "";

  const currentBudget = context.currentBudget
    ? `
Current budget:
- Road: ${context.currentBudget.road_name}
- State: ${context.currentBudget.state}
- District: ${context.currentBudget.district}
- Sanctioned amount: ₹${context.currentBudget.sanctioned_amount}
- Spent amount: ₹${context.currentBudget.spent_amount}
- Status: ${context.currentBudget.project_status}
- Anomaly: ${context.currentBudget.anomaly_flag ? "Yes" : "No"}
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
${currentBudget}

Recent complaints:
${recentComplaints}
`.trim();
};

export const getChatMessageText = (messages: ChatMessage[]): string[] =>
  messages.map((message) => message.content);
