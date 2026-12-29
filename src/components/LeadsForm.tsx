"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { isConvexConfigured } from "./AppProviders";

export interface DemoLead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budget?: string;
  message: string;
  status: "new" | "contacted" | "qualified" | "won" | "archived";
  createdAt: number;
}

const DEMO_STORAGE_KEY = "clutchscale_starter_demo_leads";

export function loadDemoLeads(): DemoLead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DemoLead[]) : [];
  } catch {
    return [];
  }
}

export function saveDemoLeads(leads: DemoLead[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(leads));
}

export function LeadsForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState("Signature 3D Website");
  const [budget, setBudget] = useState("$15k - $30k");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        company: company.trim() || undefined,
        projectType,
        budget,
        message: message.trim(),
      };
      if (!payload.name || !payload.email.includes("@") || !payload.message) {
        throw new Error("Please complete your name, valid email, and project details.");
      }

      if (isConvexConfigured()) {
        // When Convex is connected, submit via HTTP action or generated mutation client.
        const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL!.replace(/\/$/, "");
        const res = await fetch(`${convexUrl}/api/mutation`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: "leads:submitLead", args: payload }),
        });
        if (!res.ok) throw new Error("Could not save lead to Convex.");
      } else {
        const existing = loadDemoLeads();
        existing.unshift({
          id: `demo-${Date.now()}`,
          ...payload,
          status: "new",
          createdAt: Date.now(),
        });
        saveDemoLeads(existing);
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Start Your Project</h3>
          <p className="text-sm text-slate-400">
            Captures directly into Convex real-time database{" "}
            {!isConvexConfigured() && <span className="text-amber-300">(local demo mode)</span>}
          </p>
        </div>
      </div>

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Inquiry received! Open the Admin Dashboard to manage it in real time.</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-slate-300">Full Name *</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
          />
        </label>
        <label className="block text-sm">
          <span className="text-slate-300">Work Email *</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-slate-300">Company</span>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Apex Group"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
          />
        </label>
        <label className="block text-sm">
          <span className="text-slate-300">Phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (604) 555-0199"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-slate-300">Project Type</span>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
          >
            <option>Signature 3D Website</option>
            <option>Full-Stack SaaS App</option>
            <option>Client Portal &amp; Dashboard</option>
            <option>AI + HighLevel Automation</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-slate-300">Target Budget</span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
          >
            <option>$5k - $15k</option>
            <option>$15k - $30k</option>
            <option>$30k - $75k</option>
            <option>$75k+</option>
          </select>
        </label>
      </div>

      <label className="block text-sm">
        <span className="text-slate-300">Project Goals *</span>
        <textarea
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your launch timeline, integrations, and goals..."
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-sky-400"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Submitting..." : "Submit Inquiry"}
      </button>
    </form>
  );
}
