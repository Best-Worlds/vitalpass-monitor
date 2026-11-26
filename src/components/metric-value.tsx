import { RatingBadge } from "@/components/rating-badge";
import {
  formatCls,
  formatFcp,
  formatInp,
  formatLcp,
  formatTtfb,
  rateCls,
  rateFcp,
  rateInp,
  rateLcp,
  rateTtfb,
  type VitalRating,
} from "@/lib/vitals";

export function MetricValue({
  label,
  value,
  rating,
}: {
  label: string;
  value: string;
  rating: VitalRating | null;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="flex items-center justify-end gap-2 text-sm font-medium">
        <span className="tabular-nums">{value}</span>
        {rating ? <RatingBadge rating={rating} /> : null}
      </span>
    </div>
  );
}

export function LcpValue({ milliseconds }: { milliseconds: number | null }) {
  return (
    <MetricValue
      label="LCP"
      value={formatLcp(milliseconds)}
      rating={milliseconds === null ? null : rateLcp(milliseconds)}
    />
  );
}

export function InpValue({ milliseconds }: { milliseconds: number | null }) {
  return (
    <MetricValue
      label="INP"
      value={formatInp(milliseconds)}
      rating={milliseconds === null ? null : rateInp(milliseconds)}
    />
  );
}

export function ClsValue({ value }: { value: number | null }) {
  return (
    <MetricValue
      label="CLS"
      value={formatCls(value)}
      rating={value === null ? null : rateCls(value)}
    />
  );
}

export function FcpValue({ milliseconds }: { milliseconds: number | null }) {
  return (
    <MetricValue
      label="FCP"
      value={formatFcp(milliseconds)}
      rating={milliseconds === null ? null : rateFcp(milliseconds)}
    />
  );
}

export function TtfbValue({ milliseconds }: { milliseconds: number | null }) {
  return (
    <MetricValue
      label="TTFB"
      value={formatTtfb(milliseconds)}
      rating={milliseconds === null ? null : rateTtfb(milliseconds)}
    />
  );
}
