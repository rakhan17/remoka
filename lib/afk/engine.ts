import type { PresenceSnapshot } from "@/lib/roblox/presence";

export type SessionState = "active" | "ended" | "indeterminate";
export interface AfkSession {
  id: string;
  userId: string;
  startedAt: string;
  lastConfirmedOnlineAt: string;
  endedAt: string | null;
  state: SessionState;
  endReason: "offline_confirmed" | "manual" | null;
}

export interface TrackingPolicy {
  gracePeriodMs: number;
  offlineConfirmations: number;
}

export const DEFAULT_TRACKING_POLICY: TrackingPolicy = {
  gracePeriodMs: 5 * 60 * 1000,
  offlineConfirmations: 2,
};

/** Pure transition helper. Persist transitions transactionally in the backend. */
export function applyPresenceObservation(
  session: AfkSession | null,
  observation: PresenceSnapshot,
  consecutiveOfflineCount: number,
  policy: TrackingPolicy = DEFAULT_TRACKING_POLICY,
): { session: AfkSession | null; consecutiveOfflineCount: number; action: "start" | "continue" | "hold" | "end" | "none" } {
  if (observation.status === "unknown") {
    return { session: session ? { ...session, state: "indeterminate" } : null, consecutiveOfflineCount: 0, action: "hold" };
  }
  if (observation.status === "online") {
    const next = session && session.state !== "ended"
      ? { ...session, state: "active" as const, lastConfirmedOnlineAt: observation.observedAt }
      : { id: crypto.randomUUID(), userId: observation.userId, startedAt: observation.observedAt, lastConfirmedOnlineAt: observation.observedAt, endedAt: null, state: "active" as const, endReason: null };
    return { session: next, consecutiveOfflineCount: 0, action: session && session.state !== "ended" ? "continue" : "start" };
  }
  const count = consecutiveOfflineCount + 1;
  if (!session || session.state === "ended") return { session, consecutiveOfflineCount: count, action: "none" };
  const lastOnline = Date.parse(session.lastConfirmedOnlineAt);
  const offlineObserved = Date.parse(observation.observedAt);
  const graceElapsed = offlineObserved - lastOnline >= policy.gracePeriodMs;
  if (count < policy.offlineConfirmations || !graceElapsed) {
    return { session, consecutiveOfflineCount: count, action: "hold" };
  }
  return { session: { ...session, state: "ended", endedAt: session.lastConfirmedOnlineAt, endReason: "offline_confirmed" }, consecutiveOfflineCount: count, action: "end" };
}
