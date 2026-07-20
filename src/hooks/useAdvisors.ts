import { useCallback, useEffect, useState } from "react";
import type { Advisor } from "../types";
import { fetchAvailability, fetchListings } from "../api/advisors";

const REFRESH_MS = 30_000;

type LoadStatus = "loading" | "ready" | "error";

interface UseAdvisors {
  advisors: Advisor[];
  status: LoadStatus;
  lastUpdated: Date | null;
  reload: () => void;
}

/**
 * Loads the advisor collection once, then refreshes each advisor's call/chat
 * availability every 30s (bonus requirement).
 */
export function useAdvisors(): UseAdvisors {
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const listings = await fetchListings();
      setAdvisors(listings);
      setStatus("ready");
      setLastUpdated(new Date());
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (status !== "ready") return;

    const timer = setInterval(async () => {
      const updates = await Promise.all(
        advisors.map((a) => fetchAvailability(a.id).catch(() => null)),
      );
      setAdvisors((current) =>
        current.map((advisor) => {
          const update = updates.find((u) => u?.advisorId === advisor.id);
          if (!update) return advisor;
          return {
            ...advisor,
            callAvailability: update.callAvailability,
            chatAvailability: update.chatAvailability,
          };
        }),
      );
      setLastUpdated(new Date());
    }, REFRESH_MS);

    return () => clearInterval(timer);
  }, [status, advisors]);

  return { advisors, status, lastUpdated, reload: load };
}
