import { z } from "zod";

export const PresenceStatusSchema = z.enum(["online", "offline", "unknown"]);
export type PresenceStatus = z.infer<typeof PresenceStatusSchema>;

export const PresenceSnapshotSchema = z.object({
  userId: z.string().regex(/^\\d+$/),
  status: PresenceStatusSchema,
  observedAt: z.string().datetime(),
  source: z.string(),
  reason: z.string().optional(),
});
export type PresenceSnapshot = z.infer<typeof PresenceSnapshotSchema>;

/**
 * Deliberately fail-closed adapter contract. Do not replace this with anonymous
 * scraping or a Roblox session cookie. Implement only after an approved,
 * documented Presence access path has been verified for this application.
 */
export interface PresenceProvider {
  getPresence(userId: string): Promise<PresenceSnapshot>;
}

export class PresenceNotConfiguredError extends Error {
  constructor() {
    super("Roblox Presence provider is not configured. No tracking data was collected.");
    this.name = "PresenceNotConfiguredError";
  }
}

export const presenceProvider: PresenceProvider = {
  async getPresence(userId) {
    return {
      userId,
      status: "unknown",
      observedAt: new Date().toISOString(),
      source: "unconfigured",
      reason: "A supported Roblox Presence integration has not been configured.",
    };
  },
};
