import { mutationGeneric, queryGeneric } from "convex/server";
import { v } from "convex/values";

type LeadStatus = "new" | "contacted" | "qualified" | "won" | "archived";

export const submitLead = mutationGeneric({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    projectType: v.string(),
    budget: v.optional(v.string()),
    message: v.string(),
    source: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const email = args.email.trim().toLowerCase();
    if (!email.includes("@")) {
      throw new Error("Please enter a valid email address.");
    }
    const now = Date.now();
    const id = await ctx.db.insert("leads", {
      name: args.name.trim(),
      email,
      phone: args.phone?.trim() || undefined,
      company: args.company?.trim() || undefined,
      projectType: args.projectType.trim() || "General Inquiry",
      budget: args.budget?.trim() || undefined,
      message: args.message.trim(),
      status: "new",
      notes: "",
      source: args.source || "website",
      createdAt: now,
      updatedAt: now,
    });
    return { id, status: "new" as const };
  },
});

export const listLeads = queryGeneric({
  args: {
    status: v.optional(
      v.union(
        v.literal("all"),
        v.literal("new"),
        v.literal("contacted"),
        v.literal("qualified"),
        v.literal("won"),
        v.literal("archived")
      )
    ),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Authentication required to view leads.");
    }
    if (args.status && args.status !== "all") {
      return await ctx.db
        .query("leads")
        .withIndex("by_status", (q) => q.eq("status", args.status as LeadStatus))
        .order("desc")
        .collect();
    }
    return await ctx.db.query("leads").withIndex("by_created_at").order("desc").collect();
  },
});

export const updateLeadStatus = mutationGeneric({
  args: {
    id: v.id("leads"),
    status: v.union(
      v.literal("new"),
      v.literal("contacted"),
      v.literal("qualified"),
      v.literal("won"),
      v.literal("archived")
    ),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Authentication required to update leads.");
    }
    await ctx.db.patch(args.id, {
      status: args.status,
      ...(args.notes !== undefined ? { notes: args.notes } : {}),
      updatedAt: Date.now(),
    });
    return { ok: true };
  },
});

export const getLeadStats = queryGeneric({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("leads").collect();
    const byStatus: Record<LeadStatus, number> = {
      new: 0,
      contacted: 0,
      qualified: 0,
      won: 0,
      archived: 0,
    };
    for (const lead of all) {
      const st = lead.status as LeadStatus;
      if (st in byStatus) byStatus[st] += 1;
    }
    return {
      total: all.length,
      byStatus,
    };
  },
});
