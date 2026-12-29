"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Database, ShieldCheck, Users } from "lucide-react";
import { isClerkConfigured, isConvexConfigured } from "./AppProviders";
import { loadDemoLeads, saveDemoLeads, type DemoLead } from "./LeadsForm";

const SEED_LEADS: DemoLead[] = [
  {
    id: "seed-1",
    name: "Jordan Vance",
    email: "jordan@northpeak.io",
    company: "NorthPeak Logistics",
    projectType: "Full-Stack SaaS App",
    budget: "$30k - $75k",
    message: "Need a real-time dispatch portal with Convex backend and Clerk SSO.",
    status: "qualified",
    createdAt: Date.now() - 3600_000 * 6,
  },
  {
    id: "seed-2",
    name: "Maya Lin",
    email: "maya@atelier3d.ca",
    company: "Atelier 3D Studio",
    projectType: "Signature 3D Website",
    budget: "$15k - $30k",
    message: "Interactive Three.js flagship showcase with instant lead capture.",
    status: "new",
    createdAt: Date.now() - 3600_000 * 2,
  },
];

export function AdminDashboard() {
  const [leads, setLeads] = useState<DemoLead[]>([]);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const stored = loadDemoLeads();
    setLeads(stored.length ? stored : SEED_LEADS);
  }, []);

  function updateStatus(id: string, status: DemoLead["status"]) {
    const next = leads.map((l) => (l.id === id ? { ...l, status } : l));
    setLeads(next);
    saveDemoLeads(next);
  }

  const visible = filter === "all" ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/" className="mb-2 inline-flex items-center gap-1.5 text-xs text-sky-400 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Site
          </Link>
          <h1 className="text-2xl font-bold text-white">Client Admin Dashboard</h1>
          <p className="text-sm text-slate-400">
            Real-time Convex lead pipeline &amp; auth-gated operations console
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-slate-300">
            <Database className="h-3.5 w-3.5 text-sky-400" />
            Convex: {isConvexConfigured() ? "Connected" : "Demo Mode"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-slate-300">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
            Clerk Auth: {isClerkConfigured() ? "Active" : "Set Keys to Enforce"}
          </span>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Leads", value: leads.length },
          { label: "New", value: leads.filter((l) => l.status === "new").length },
          { label: "Qualified", value: leads.filter((l) => l.status === "qualified").length },
          { label: "Won", value: leads.filter((l) => l.status === "won").length },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="text-xs text-slate-400">{kpi.label}</div>
            <div className="mt-1 text-2xl font-bold text-white">{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <Users className="h-4 w-4 text-sky-400" /> Lead Pipeline
        </div>
        <div className="flex gap-1.5">
          {["all", "new", "contacted", "qualified", "won", "archived"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg px-3 py-1 text-xs font-medium capitalize transition ${
                filter === st
                  ? "bg-sky-500 text-slate-950"
                  : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
            <tr>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Budget</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {visible.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-800/30">
                <td className="px-4 py-3">
                  <div className="font-medium text-white">{lead.name}</div>
                  <div className="text-xs text-slate-400">
                    {lead.email}
                    {lead.company ? ` · ${lead.company}` : ""}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="text-slate-200">{lead.projectType}</div>
                  <div className="max-w-md truncate text-xs text-slate-400">{lead.message}</div>
                </td>
                <td className="px-4 py-3 text-slate-300">{lead.budget || "—"}</td>
                <td className="px-4 py-3">
                  <select
                    value={lead.status}
                    onChange={(e) => updateStatus(lead.id, e.target.value as DemoLead["status"])}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-white"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="won">Won</option>
                    <option value="archived">Archived</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
