"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Filter,
  Languages,
  MapPin,
  Mic,
  MicOff,
  PhoneCall,
  PlayCircle,
  ShieldCheck,
  SquarePen,
  Volume2,
} from "lucide-react";

import complaintsData from "@/data/complaints.json";
import officersData from "@/data/officers.json";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { useAppStore } from "@/store/useAppStore";
import { useComplaintStore } from "@/store/useComplaintStore";
import { formatDate, getSeverityColor, cn } from "@/lib/utils";
import { complaintSchema } from "@/lib/validations";
import type { Complaint, ComplaintStatus, Language, Officer, IssueType, Severity, RoadType } from "@/types";

const complaints = complaintsData as Complaint[];
const officers = officersData as Officer[];

const supportedLanguages: Array<{ code: Language; label: string; native: string }> = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "mr", label: "Marathi", native: "मराठी" },
];

const issueTypes: IssueType[] = [
  "Pothole",
  "Waterlogging",
  "No Lighting",
  "Missing Signs",
  "Bad Construction",
  "Flooding",
  "Overgrown",
  "Safety Hazard",
  "Wrong Design",
  "Other",
];

const severities: Severity[] = ["Low", "Medium", "High", "Critical"];
const roadTypes: RoadType[] = ["NH", "SH", "MDR", "Village"];
const statuses: Array<ComplaintStatus | "All"> = ["All", "Submitted", "Acknowledged", "Assigned", "In Progress", "Resolved", "Rejected"];

const topAuthorities = officers.slice(0, 4);

function summarizePortal(language: Language, total: number, openCases: number, resolved: number) {
  const textByLanguage: Record<Language, string> = {
    en: `RoadWatch complaint portal. ${total} total complaints, ${openCases} open cases, and ${resolved} resolved reports.`,
    hi: `RoadWatch शिकायत पोर्टल। कुल ${total} शिकायतें हैं, ${openCases} खुली हैं और ${resolved} शिकायतें हल हो चुकी हैं।`,
    ta: `RoadWatch புகார் போர்டல். மொத்தம் ${total} புகார்கள், ${openCases} நிலுவையில், ${resolved} தீர்க்கப்பட்டவை.`,
    te: `RoadWatch ఫిర్యాదు పోర్టల్. మొత్తం ${total} ఫిర్యాదులు, ${openCases} తెరిచి ఉన్నాయి, ${resolved} పరిష్కరించబడ్డాయి.`,
    bn: `RoadWatch অভিযোগ পোর্টাল। মোট ${total}টি অভিযোগ, ${openCases}টি খোলা, এবং ${resolved}টি সমাধান হয়েছে।`,
    mr: `RoadWatch तक्रार पोर्टल. एकूण ${total} तक्रारी, ${openCases} प्रलंबित आणि ${resolved} निकाली निघाल्या आहेत.`,
  };

  return textByLanguage[language];
}

export function ComplaintsPortal() {
  const currentLanguage = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const addComplaint = useComplaintStore((state) => state.addComplaint);
  const voice = useVoiceInput(currentLanguage);
  const speech = useSpeechSynthesis();

  const [selectedStatus, setSelectedStatus] = useState<ComplaintStatus | "All">("All");
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(currentLanguage);
  const [roadName, setRoadName] = useState("");
  const [roadType, setRoadType] = useState<RoadType>("NH");
  const [issueType, setIssueType] = useState<IssueType>("Pothole");
  const [severity, setSeverity] = useState<Severity>("Medium");
  const [description, setDescription] = useState("");
  const [district, setDistrict] = useState("");
  const [stateName, setStateName] = useState("");
  const [address, setAddress] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  const statusCounts = useMemo(
    () =>
      complaints.reduce<Record<string, number>>((accumulator, complaint) => {
        if (selectedStatus !== "All" && complaint.status !== selectedStatus) return accumulator;
        accumulator[complaint.status] = (accumulator[complaint.status] ?? 0) + 1;
        return accumulator;
      }, {}),
    [selectedStatus],
  );

  const severityCounts = useMemo(
    () =>
      complaints.reduce<Record<string, number>>((accumulator, complaint) => {
        if (selectedStatus !== "All" && complaint.status !== selectedStatus) return accumulator;
        accumulator[complaint.severity] = (accumulator[complaint.severity] ?? 0) + 1;
        return accumulator;
      }, {}),
    [selectedStatus],
  );

  const visibleComplaints = useMemo(
    () => complaints.filter((complaint) => selectedStatus === "All" || complaint.status === selectedStatus),
    [selectedStatus],
  );

  const totalComplaints = visibleComplaints.length;
  const openCases = visibleComplaints.filter((complaint) => complaint.status !== "Resolved").length;
  const resolvedCases = visibleComplaints.filter((complaint) => complaint.status === "Resolved").length;

  const readPortalSummary = () => {
    speech.speak(summarizePortal(selectedLanguage, totalComplaints, openCases, resolvedCases), selectedLanguage);
  };

  const readComplaintsList = () => {
    const summary = visibleComplaints
      .slice(0, 5)
      .map((complaint, index) => `${index + 1}. ${complaint.road_name}, ${complaint.issue_type}, ${complaint.status}.`)
      .join(" ");
    speech.speak(summary || "No complaints available.", selectedLanguage);
  };

  const syncLanguage = (language: Language) => {
    setSelectedLanguage(language);
    setLanguage(language);
  };

  const fillFromVoice = () => {
    const transcript = voice.transcript.trim();
    if (!transcript) return;

    if (!roadName) setRoadName(transcript.slice(0, 60));
    setDescription((current) => (current ? `${current} ${transcript}` : transcript));
    voice.resetTranscript();
  };

  const handleSubmit = () => {
    const nextComplaint: Complaint = {
      id: `cmp-${Date.now()}`,
      user_id: "user-local",
      road_id: `road-${Date.now()}`,
      road_name: roadName || "Unspecified road",
      road_type: roadType,
      location: {
        lat: 0,
        lng: 0,
        address: address || "Unknown address",
        state: stateName || "Unknown state",
        district: district || "Unknown district",
      },
      issue_type: issueType,
      severity,
      description,
      photos: [],
      status: "Submitted",
      routed_to: topAuthorities[0],
      timeline: [
        {
          status: "Submitted",
          timestamp: new Date().toISOString(),
          note: "Complaint submitted from the RoadWatch portal",
        },
      ],
      created_at: new Date().toISOString(),
      upvotes: 0,
    };

    const parsed = complaintSchema.safeParse({
      road_id: nextComplaint.road_id,
      issue_type: nextComplaint.issue_type,
      severity: nextComplaint.severity,
      description: nextComplaint.description,
      latitude: nextComplaint.location.lat,
      longitude: nextComplaint.location.lng,
    });

    if (!parsed.success) {
      setSubmittedMessage(parsed.error.issues[0]?.message ?? "Please fill all required fields.");
      return;
    }

    addComplaint(nextComplaint);
    setSubmittedMessage("Complaint submitted locally. Track it in the list below.");
    speech.speak("Your complaint has been submitted successfully.", selectedLanguage);
    setRoadName("");
    setDescription("");
    setDistrict("");
    setStateName("");
    setAddress("");
    setIssueType("Pothole");
    setSeverity("Medium");
    setRoadType("NH");
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg-secondary)_100%)] px-4 py-10 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-7xl space-y-8">
        <div className="glass rounded-[2rem] border border-white/10 p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">
              <AlertTriangle className="h-4 w-4 text-[var(--primary)]" />
              Complaint portal
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
                <Languages className="h-4 w-4" />
                <select
                  value={selectedLanguage}
                  onChange={(event) => syncLanguage(event.target.value as Language)}
                  className="bg-transparent text-sm outline-none"
                  aria-label="Select language"
                >
                  {supportedLanguages.map((language) => (
                    <option key={language.code} value={language.code} className="bg-slate-900">
                      {language.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={readPortalSummary}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
              >
                <Volume2 className="h-4 w-4" />
                Read summary
              </button>
              <button
                type="button"
                onClick={readComplaintsList}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
              >
                <PlayCircle className="h-4 w-4" />
                Read reports
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                Report road problems, speak your issue, and track action in one place.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
                Submit complaints with voice input, listen to spoken updates, switch languages, and follow the
                resolution trail for national, state, district, and village roads.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/roads"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-[var(--text-primary)] transition hover:bg-white/10"
                >
                  Browse roads
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  Open dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-[var(--text-secondary)]">Total complaints</p>
                  <p className="mt-2 text-3xl font-bold text-white">{totalComplaints}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-[var(--text-secondary)]">Open cases</p>
                  <p className="mt-2 text-3xl font-bold text-white">{openCases}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-[var(--text-secondary)]">Resolved</p>
                  <p className="mt-2 text-3xl font-bold text-white">{resolvedCases}</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-3xl border border-white/10 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Voice assistant</p>
                  <h2 className="mt-1 text-xl font-semibold text-white">Speak your complaint</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                  {voice.isSupported ? "Voice ready" : "Voice not supported"}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={voice.isListening ? voice.stopListening : voice.startListening}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] px-4 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  {voice.isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  {voice.isListening ? "Stop listening" : "Start listening"}
                </button>
                <button
                  type="button"
                  onClick={fillFromVoice}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <SquarePen className="h-4 w-4" />
                  Use transcript
                </button>
                <p className="min-h-10 rounded-2xl border border-dashed border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                  {voice.transcript || "Your speech transcript will appear here."}
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="glass rounded-3xl border border-white/10 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Submit complaint</p>
                  <h2 className="mt-1 text-2xl font-semibold text-white">New complaint form</h2>
                </div>
                <CheckCircle2 className="h-5 w-5 text-emerald-300" />
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <input value={roadName} onChange={(event) => setRoadName(event.target.value)} placeholder="Road name" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <select value={roadType} onChange={(event) => setRoadType(event.target.value as RoadType)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none">
                  {roadTypes.map((type) => <option key={type} value={type} className="bg-slate-900">{type}</option>)}
                </select>
                <select value={issueType} onChange={(event) => setIssueType(event.target.value as IssueType)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none">
                  {issueTypes.map((type) => <option key={type} value={type} className="bg-slate-900">{type}</option>)}
                </select>
                <select value={severity} onChange={(event) => setSeverity(event.target.value as Severity)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none">
                  {severities.map((level) => <option key={level} value={level} className="bg-slate-900">{level}</option>)}
                </select>
                <input value={district} onChange={(event) => setDistrict(event.target.value)} placeholder="District" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <input value={stateName} onChange={(event) => setStateName(event.target.value)} placeholder="State" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <input value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Address / landmark" className="md:col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the issue in detail" rows={5} className="md:col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
              </div>

              {submittedMessage ? (
                <p className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                  {submittedMessage}
                </p>
              ) : null}

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  Submit complaint
                </button>
                <button
                  type="button"
                  onClick={() => speech.speak(description || "No description entered yet.", selectedLanguage)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <Volume2 className="h-4 w-4" />
                  Read my text
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Live complaints</p>
                  <h2 className="mt-1 text-2xl font-semibold text-white">Recent reports</h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  <Filter className="h-4 w-4" />
                  Filter-ready view
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {statuses.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setSelectedStatus(status)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition",
                      selectedStatus === status
                        ? "border-[var(--primary)] bg-[var(--primary)]/15 text-white"
                        : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10",
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {visibleComplaints.map((complaint) => (
                  <article key={complaint.id} className="glass rounded-3xl border border-white/10 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-[var(--text-muted)]">{complaint.road_type} road</p>
                        <h3 className="mt-1 text-xl font-semibold text-white">{complaint.road_name}</h3>
                        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{complaint.description}</p>
                      </div>

                      <div className={`rounded-full border px-3 py-1 text-xs font-semibold ${getSeverityColor(complaint.severity)}`}>
                        {complaint.severity}
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Status</p>
                        <p className="mt-2 font-semibold text-white">{complaint.status}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Reported</p>
                        <p className="mt-2 font-semibold text-white">{formatDate(complaint.created_at)}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Assigned to</p>
                        <p className="mt-2 font-semibold text-white">{complaint.routed_to.name}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        <MapPin className="h-4 w-4 text-[var(--primary)]" />
                        {complaint.location.district}, {complaint.location.state}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        <PhoneCall className="h-4 w-4 text-[var(--primary)]" />
                        {complaint.routed_to.phone}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <section className="glass rounded-3xl border border-white/10 p-5">
              <div className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-[var(--primary)]" />
                <h2 className="text-lg font-semibold text-white">Voice-friendly reporting</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                Use speech input to capture issue details, then read them back with text-to-speech before submitting.
              </p>
            </section>

            <section className="glass rounded-3xl border border-white/10 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Top authorities</p>
                  <h2 className="mt-1 text-lg font-semibold text-white">Routing contacts</h2>
                </div>
                <ShieldCheck className="h-5 w-5 text-emerald-300" />
              </div>

              <div className="mt-4 space-y-3">
                {topAuthorities.map((officer) => (
                  <div key={officer.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-semibold text-white">{officer.name}</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {officer.designation} · {officer.department}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      {officer.zone}, {officer.state}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass rounded-3xl border border-white/10 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Severity mix</p>
              <div className="mt-4 space-y-3">
                {Object.entries(severityCounts).map(([severity, count]) => (
                  <div key={severity} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="text-sm text-slate-300">{severity}</span>
                    <span className="font-semibold text-white">{count}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass rounded-3xl border border-white/10 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Active language</p>
              <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white">{supportedLanguages.find((item) => item.code === selectedLanguage)?.native}</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  The selected language updates the complaint portal and speech features together.
                </p>
              </div>
            </section>
          </div>
        </section>
      </section>
    </main>
  );
}
