import type { Advisor, Channel } from "../types";
import { AvailabilityButton } from "./AvailabilityButton";

interface Props {
  advisor: Advisor;
  onAct: (advisor: Advisor, channel: Channel) => void;
}

export function AdvisorCard({ advisor, onAct }: Props) {
  const online =
    advisor.callAvailability === "available" ||
    advisor.chatAvailability === "available";

  return (
    <article className="advisor">
      <div className="advisor__avatar">
        <img src={advisor.imageUrl} alt="" loading="lazy" />
        {online && <span className="advisor__dot" title="Available now" />}
      </div>

      <h2 className="advisor__name">{advisor.name}</h2>

      <div className="advisor__actions">
        <p className="advisor__price">
          <span className="advisor__price-amount">
            ${advisor.pricePerMinute.toFixed(2)}
          </span>
          <span className="advisor__price-unit">/min</span>
        </p>
        <AvailabilityButton
          channel="call"
          status={advisor.callAvailability}
          advisorName={advisor.name}
          onAct={() => onAct(advisor, "call")}
        />
        <AvailabilityButton
          channel="chat"
          status={advisor.chatAvailability}
          advisorName={advisor.name}
          onAct={() => onAct(advisor, "chat")}
        />
      </div>
    </article>
  );
}
