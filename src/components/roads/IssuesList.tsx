import { SeverityBadge } from "@/components/ui/SeverityBadge";
import type { Severity } from "@/types";

type IssueRecord = {
  id?: string | number;
  road_id?: string | number;
  title?: string;
  complaint?: string;
  description?: string;
  severity?: string;
  status?: string;
  created_at?: string;
};

type IssuesListProps = {
  complaints: IssueRecord[];
};

const severityFallback: Severity = "Low";

function toSeverity(value?: string): Severity {
  if (value === "Low" || value === "Medium" || value === "High" || value === "Critical") {
    return value;
  }

  const normalized = value?.toLowerCase().trim();

  if (normalized === "critical") return "Critical";
  if (normalized === "high") return "High";
  if (normalized === "medium") return "Medium";
  if (normalized === "low") return "Low";

  return severityFallback;
}

export default function IssuesList({ complaints }: IssuesListProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl" id="issues">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Issues</p>
        <h2 className="mt-1 text-xl font-semibold text-white">Resident complaints</h2>
      </div>

      <div className="space-y-3">
        {complaints.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-slate-400">No complaints have been reported for this road.</p>
        ) : (
          complaints.map((complaint, index) => (
            <article key={String(complaint.id ?? index)} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-medium text-white">{complaint.title ?? complaint.complaint ?? "Untitled issue"}</h3>
                <SeverityBadge severity={toSeverity(complaint.severity)} />
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{complaint.description ?? complaint.complaint ?? "No additional details available."}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                {complaint.status ? <span>Status: {complaint.status}</span> : null}
                {complaint.created_at ? <span>Reported: {complaint.created_at}</span> : null}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
