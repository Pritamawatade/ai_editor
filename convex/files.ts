import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { verifyAuth } from "./auth";




export const getFiles = query({
    args:{projectId: v.id("projects")},
    handler: async (ctx, args) => {
        const identity = await verifyAuth(ctx);

        return await ctx.db.query("projects")
            .withIndex("by_owner", (q) => q.eq("ownerId", identity.subject))
            .order("desc")
            .collect();
    }
})
