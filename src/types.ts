/** A way to reach an advisor. */
export type Channel = "call" | "chat";

/** Whether a given channel (call or chat) can be started right now. */
export type ChannelStatus = "available" | "unavailable";

/** An advisor as returned by GET /listings. */
export interface Advisor {
  id: number;
  name: string;
  imageUrl: string;
  pricePerMinute: number;
  callAvailability: ChannelStatus;
  chatAvailability: ChannelStatus;
}

/** Live availability for a single advisor, from GET /advisor-availability. */
export interface AdvisorAvailability {
  advisorId: number;
  callAvailability: ChannelStatus;
  chatAvailability: ChannelStatus;
}
