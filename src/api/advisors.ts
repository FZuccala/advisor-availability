import type { Advisor, AdvisorAvailability, ChannelStatus } from "../types";
import { mockAdvisors } from "../data/mockAdvisors";

const BASE_URL = "https://demo2255213.mockable.io";

/**
 * The challenge's mock account (demo2255213.mockable.io) has expired and now
 * 404s, so the app defaults to local fixtures. Set VITE_USE_LIVE_API=true to
 * hit the documented endpoints instead — the fetch code below is unchanged.
 */
const USE_LIVE_API = import.meta.env.VITE_USE_LIVE_API === "true";

/** GET /listings — the full collection of advisors. */
export async function fetchListings(): Promise<Advisor[]> {
  if (!USE_LIVE_API) return mockAdvisors;

  const res = await fetch(`${BASE_URL}/listings`);
  if (!res.ok) throw new Error(`Listings request failed (${res.status})`);
  return (await res.json()) as Advisor[];
}

/** GET /advisor-availability?advisorId=… — current call/chat availability. */
export async function fetchAvailability(
  advisorId: number,
): Promise<AdvisorAvailability> {
  if (!USE_LIVE_API) return simulateAvailability(advisorId);

  const res = await fetch(
    `${BASE_URL}/advisor-availability?advisorId=${advisorId}`,
  );
  if (!res.ok) throw new Error(`Availability request failed (${res.status})`);
  return (await res.json()) as AdvisorAvailability;
}

/**
 * Without a live API, flip availability at random on each poll so the 30s
 * refresh (bonus requirement) is visibly working.
 */
function simulateAvailability(advisorId: number): AdvisorAvailability {
  const roll = (): ChannelStatus =>
    Math.random() < 0.5 ? "available" : "unavailable";
  return { advisorId, callAvailability: roll(), chatAvailability: roll() };
}
