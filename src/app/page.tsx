import Link from "next/link";
import { ArrowRight, Layers, Shield, Sparkles, Zap } from "lucide-react";
import { Hero3DSlot } from "@/components/Hero3DSlot";
import { LeadsForm } from "@/components/LeadsForm";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 font-bold text-slate-950">
            CS
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-white">ClutchScale Starter</div>
            <div className="text-[11px] text-slate-400">Next.js · Convex · Clerk · Vercel</div>
          </div>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <a href="#contact" className="text-slate-300 hover:text-white">Contact</a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 font-medium text-white hover:border-sky-400/60"
          >
            Admin Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </header>

      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            <Sparkles className="h-3.5 w-3.5" /> Production Agency Starter Template
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Real-Time Full-Stack Apps with 3D Impact.
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Built on Next.js App Router, Convex real-time database &amp; serverless functions, Clerk authentication,
            Three.js 3D section slots, and Vercel edge hosting — wired for Master Brain Live Ops &amp; Medic monitoring.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Zap, label: "Convex Real-Time", sub: "Schema, queries & mutations" },
              { icon: Shield, label: "Clerk JWT Auth", sub: "Protected /admin routes" },
              { icon: Layers, label: "3D Scene Slots", sub: "Three.js / R3F ready" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <item.icon className="mb-1.5 h-4 w-4 text-sky-400" />
                <div className="text-xs font-semibold text-white">{item.label}</div>
                <div className="text-[11px] text-slate-400">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <Hero3DSlot
          slotId="hero-3d-primary"
          headline="Hero 3D Slot"
          sublabel="Drop in Signature 3D Kit or custom GLTF"
        />
      </section>

      <section id="contact" className="mt-20 grid items-start gap-10 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-bold text-white">Capture &amp; Qualify Leads Automatically</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Every submission writes to the <code className="text-sky-300">leads</code> table in Convex and
            appears instantly in <code className="text-sky-300">/admin</code>. Health and telemetry endpoints
            (<code className="text-sky-300">/api/health</code> and <code className="text-sky-300">/api/stats</code>)
            plug directly into Master Brain Client Builds.
          </p>
          <Hero3DSlot
            slotId="secondary-3d-slot"
            headline="Secondary 3D Showcase Slot"
            sublabel="Product configurator / interactive card"
            accentColor="#818cf8"
            heightClass="h-[220px]"
          />
        </div>
        <div className="lg:col-span-3">
          <LeadsForm />
        </div>
      </section>
    </main>
  );
}
