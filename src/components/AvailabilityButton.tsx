import type { ChannelStatus } from "../types";

type Channel = "call" | "chat";

interface Props {
  channel: Channel;
  status: ChannelStatus;
  advisorName: string;
  onAct: () => void;
}

const LABELS: Record<Channel, Record<ChannelStatus, string>> = {
  call: { available: "Call Now", unavailable: "Call Later" },
  chat: { available: "Chat Now", unavailable: "Chat Later" },
};

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" />
  </svg>
);

const ChatIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 3h16c1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2H8l-5 4V5c0-1.1.9-2 2-2z" />
  </svg>
);

export function AvailabilityButton({
  channel,
  status,
  advisorName,
  onAct,
}: Props) {
  const available = status === "available";
  const label = LABELS[channel][status];

  return (
    <button
      type="button"
      className={`avail-btn avail-btn--${channel} ${
        available ? "is-available" : "is-unavailable"
      }`}
      disabled={!available}
      aria-label={`${label} with ${advisorName}`}
      onClick={available ? onAct : undefined}
    >
      {channel === "call" ? <PhoneIcon /> : <ChatIcon />}
      <span>{label}</span>
    </button>
  );
}
