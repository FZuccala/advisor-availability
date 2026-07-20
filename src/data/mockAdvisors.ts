import type { Advisor } from "../types";

/**
 * Local fixtures mirroring the challenge mock. Used as a fallback when the
 * live mock API (demo2255213.mockable.io) is unreachable so the app always
 * renders. Photos come from a deterministic avatar service.
 */
export const mockAdvisors: Advisor[] = [
  {
    id: 100,
    name: "Advisor Laura",
    imageUrl: "https://i.pravatar.cc/160?img=45",
    pricePerMinute: 4.99,
    callAvailability: "available",
    chatAvailability: "unavailable",
  },
  {
    id: 101,
    name: "Miss Elisabeth",
    imageUrl: "https://i.pravatar.cc/160?img=49",
    pricePerMinute: 7.99,
    callAvailability: "available",
    chatAvailability: "unavailable",
  },
  {
    id: 102,
    name: "Advisor Jada",
    imageUrl: "https://i.pravatar.cc/160?img=32",
    pricePerMinute: 2.49,
    callAvailability: "available",
    chatAvailability: "unavailable",
  },
  {
    id: 103,
    name: "RexFrederick",
    imageUrl: "https://i.pravatar.cc/160?img=12",
    pricePerMinute: 4.25,
    callAvailability: "available",
    chatAvailability: "available",
  },
];
