"use client";

import { useState } from "react";
import { X, Camera, MapPin, AlertTriangle } from "lucide-react";
import type { CommunityIssue } from "./community-types";

interface IssueCreateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const issueTypes = ["Pothole", "Waterlogging", "No Lighting", "Missing Signs", "Bad Construction", "Safety Hazard"];
const severities = ["Low", "Medium", "High", "Critical"];
const states = ["Tamil Nadu", "Maharashtra", "Delhi", "Karnataka", "Telangana", "Gujarat"];

export function IssueCreateModal({ open, onOpenChange }: IssueCreateModalProps) {
  const [form, setForm] = useState({
    title: "",
    issueType: "Pothole",
    severity: "High",
    roadName: "",
    location: "",
    state: "Tamil Nadu",
    description: "",
  });

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onOpenChange(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-2xl rounded-3xl border border-dark-600 bg-dark-700 shadow-card">
        <div className="flex items-center justify-between border-b border-dark-600 p-4">
          <div>
            <h2 className="text-lg font-bold text-white">Report a Road Issue</h2>
            <p className="text-sm text-slate-400">Share details so the community can act fast.</p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="rounded-xl border border-dark-600 bg-dark-800 p-2 text-slate-400 transition hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">Issue title</span>
              <input
                value={form.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                className="w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
                placeholder="Massive pothole near Katpadi junction"
              />
            </label>

            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">Road name</span>
              <input
                value={form.roadName}
                onChange={(event) => setForm((current) => ({ ...current, roadName: event.target.value }))}
                className="w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
                placeholder="NH48 Chennai-Bengaluru"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">Issue type</span>
              <select
                value={form.issueType}
                onChange={(event) => setForm((current) => ({ ...current, issueType: event.target.value }))}
                className="w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
              >
                {issueTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">Severity</span>
              <select
                value={form.severity}
                onChange={(event) => setForm((current) => ({ ...current, severity: event.target.value }))}
                className="w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
              >
                {severities.map((severity) => (
                  <option key={severity}>{severity}</option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">State</span>
              <select
                value={form.state}
                onChange={(event) => setForm((current) => ({ ...current, state: event.target.value }))}
                className="w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
              >
                {states.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">Location</span>
              <input
                value={form.location}
                onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
                className="w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
                placeholder="Vellore, Tamil Nadu"
              />
            </label>

            <label className="space-y-2">
              <span className="text-xs font-medium text-slate-400">Description</span>
              <textarea
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                className="min-h-[96px] w-full rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white focus:border-secondary"
                placeholder="Describe the issue clearly..."
              />
            </label>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-secondary/20 bg-secondary/10 p-3 text-sm text-secondary">
            <AlertTriangle className="h-4 w-4" />
            Photos, GPS location, and AI analysis can be attached after submission.
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-dark-600 bg-dark-800 px-4 py-2 text-sm text-slate-300 transition hover:text-white"
            >
              <Camera className="h-4 w-4" />
              Add photos
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-dark-600 bg-dark-800 px-4 py-2 text-sm text-slate-300 transition hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              Use current location
            </button>
            <button
              type="submit"
              className="ml-auto rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-2 text-sm font-semibold text-white"
            >
              Submit issue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
