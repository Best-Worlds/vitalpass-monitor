import { BanIcon, CheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { VitalRating } from "@/lib/vitals";

const RATING_STYLES: Record<VitalRating, string> = {
  good: "border-transparent bg-[#0cce6b] text-[#d8ffe9]",
  "needs-improvement": "border-transparent bg-[#ffa400] text-[#fff1cc]",
  poor: "border-transparent bg-[#ff4e42] text-[#ffe0dd]",
};

function ratingLabel(rating: VitalRating) {
  if (rating === "good") return "Good";
  if (rating === "poor") return "Poor";
  return "Needs improvement";
}

function RatingIcon({ rating }: { rating: VitalRating }) {
  if (rating === "good") {
    return <CheckIcon aria-hidden strokeWidth={2.5} />;
  }

  if (rating === "poor") {
    return <BanIcon aria-hidden strokeWidth={2.5} />;
  }

  return (
    <span aria-hidden className="text-xs font-bold leading-none">
      !
    </span>
  );
}

export function RatingBadge({ rating }: { rating: VitalRating }) {
  return (
    <Badge
      aria-label={ratingLabel(rating)}
      title={ratingLabel(rating)}
      className={`h-6 w-6 justify-center rounded-full px-0 [&>svg]:size-3.5! ${RATING_STYLES[rating]}`}
    >
      <RatingIcon rating={rating} />
    </Badge>
  );
}
