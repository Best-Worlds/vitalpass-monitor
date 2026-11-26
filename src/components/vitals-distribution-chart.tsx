import { RatingBadge } from "@/components/rating-badge";
import {
  clsThresholds,
  fcpThresholds,
  formatCls,
  formatFcp,
  formatInp,
  formatLcp,
  formatTtfb,
  inpThresholds,
  lcpThresholds,
  rateCls,
  rateFcp,
  rateInp,
  rateLcp,
  rateTtfb,
  ttfbThresholds,
  type VitalRating,
  type VitalsDistribution,
} from "@/lib/vitals";

export type VitalsMetricInput = {
  p75: number | null;
  distribution: VitalsDistribution | null;
};

type Thresholds = { good: number; needsImprovement: number };

const SEGMENTS = [
  { key: "good", label: "Good", className: "bg-[#0cce6b]" },
  {
    key: "needsImprovement",
    label: "Needs improvement",
    className: "bg-[#ffa400]",
  },
  { key: "poor", label: "Poor", className: "bg-[#ff4e42]" },
] as const;

function formatShare(value: number): string {
  return `${Math.round(value * 100)}%`;
}

/**
 * Place the p75 marker inside the distribution segment for its rating,
 * interpolated by how far the value sits between thresholds.
 */
function markerPercent(
  value: number,
  distribution: VitalsDistribution,
  thresholds: Thresholds,
): number | null {
  const total =
    distribution.good + distribution.needsImprovement + distribution.poor;

  if (total <= 0) {
    return null;
  }

  const goodWidth = (distribution.good / total) * 100;
  const needsWidth = (distribution.needsImprovement / total) * 100;
  const poorWidth = (distribution.poor / total) * 100;

  const { good, needsImprovement: poor } = thresholds;

  if (value <= good) {
    if (goodWidth <= 0) {
      return null;
    }
    const progress = good <= 0 ? 1 : Math.min(1, Math.max(0, value / good));
    return progress * goodWidth;
  }

  if (value <= poor) {
    if (needsWidth <= 0) {
      return goodWidth;
    }
    const span = poor - good;
    const progress =
      span <= 0 ? 1 : Math.min(1, Math.max(0, (value - good) / span));
    return goodWidth + progress * needsWidth;
  }

  if (poorWidth <= 0) {
    return goodWidth + needsWidth;
  }

  const progress = Math.min(1, Math.max(0, (value - poor) / poor));
  return goodWidth + needsWidth + progress * poorWidth;
}

function DistributionBar({
  label,
  value,
  distribution,
  thresholds,
  formattedValue,
}: {
  label: string;
  value: number;
  distribution: VitalsDistribution;
  thresholds: Thresholds;
  formattedValue: string;
}) {
  const total =
    distribution.good + distribution.needsImprovement + distribution.poor;
  const summary = SEGMENTS.map((segment) => {
    return `${formatShare(distribution[segment.key])} ${segment.label.toLowerCase()}`;
  }).join(", ");
  const marker = markerPercent(value, distribution, thresholds);
  const markerLeft =
    marker === null ? null : Math.min(98.5, Math.max(1.5, marker));

  return (
    <div
      className="relative h-2.5 w-full"
      role="img"
      aria-label={`${label} ${formattedValue}; distribution: ${summary}`}
    >
      <div className="flex h-full w-full overflow-hidden rounded-full">
        {SEGMENTS.map((segment) => {
          const share = total > 0 ? distribution[segment.key] / total : 0;

          if (share <= 0) {
            return null;
          }

          return (
            <div
              key={segment.key}
              className={segment.className}
              style={{ width: `${(share * 100).toFixed(2)}%` }}
              title={`${segment.label}: ${formatShare(distribution[segment.key])}`}
            />
          );
        })}
      </div>
      {markerLeft !== null ? (
        <span
          aria-hidden
          className="absolute top-[-5px] bottom-[-5px] w-0.5 -translate-x-1/2 rounded-full bg-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.85)]"
          style={{ left: `${markerLeft.toFixed(2)}%` }}
        />
      ) : null}
    </div>
  );
}

function MetricRow({
  abbreviation,
  name,
  value,
  formattedValue,
  rating,
  distribution,
  thresholds,
}: {
  abbreviation: string;
  name: string;
  value: number | null;
  formattedValue: string;
  rating: VitalRating | null;
  distribution: VitalsDistribution | null;
  thresholds: Thresholds;
}) {
  const label = `${abbreviation} ${name}`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-baseline gap-1.5 text-sm font-medium">
          <span className="shrink-0">{abbreviation}</span>
          <span className="truncate font-normal text-muted-foreground" title={name}>
            {name}
          </span>
        </span>
        <span className="shrink-0 tabular-nums text-sm font-medium">
          {formattedValue}
        </span>
      </div>
      {distribution || rating ? (
        <div className="flex items-center gap-2 rounded-full bg-foreground/5 px-2 py-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.12),inset_0_-1px_1px_rgba(255,255,255,0.4)]">
          {distribution && value !== null ? (
            <div className="min-w-0 flex-1">
              <DistributionBar
                label={label}
                value={value}
                distribution={distribution}
                thresholds={thresholds}
                formattedValue={formattedValue}
              />
            </div>
          ) : (
            <div className="min-w-0 flex-1" />
          )}
          {rating ? <RatingBadge rating={rating} /> : null}
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">No distribution.</p>
      )}
    </div>
  );
}

export function VitalsDistributionChart({
  lcp,
  inp,
  cls,
  fcp,
  ttfb,
}: {
  lcp: VitalsMetricInput;
  inp: VitalsMetricInput;
  cls: VitalsMetricInput;
  fcp: VitalsMetricInput;
  ttfb: VitalsMetricInput;
}) {
  return (
    <div className="flex flex-col gap-5">
      <MetricRow
        abbreviation="LCP"
        name="Largest Contentful Paint"
        value={lcp.p75}
        formattedValue={formatLcp(lcp.p75)}
        rating={lcp.p75 === null ? null : rateLcp(lcp.p75)}
        distribution={lcp.distribution}
        thresholds={lcpThresholds}
      />
      <MetricRow
        abbreviation="INP"
        name="Interaction to Next Paint"
        value={inp.p75}
        formattedValue={formatInp(inp.p75)}
        rating={inp.p75 === null ? null : rateInp(inp.p75)}
        distribution={inp.distribution}
        thresholds={inpThresholds}
      />
      <MetricRow
        abbreviation="CLS"
        name="Cumulative Layout Shift"
        value={cls.p75}
        formattedValue={formatCls(cls.p75)}
        rating={cls.p75 === null ? null : rateCls(cls.p75)}
        distribution={cls.distribution}
        thresholds={clsThresholds}
      />
      <div className="flex flex-col gap-5 border-t pt-5">
        <MetricRow
          abbreviation="FCP"
          name="First Contentful Paint"
          value={fcp.p75}
          formattedValue={formatFcp(fcp.p75)}
          rating={fcp.p75 === null ? null : rateFcp(fcp.p75)}
          distribution={fcp.distribution}
          thresholds={fcpThresholds}
        />
        <MetricRow
          abbreviation="TTFB"
          name="Time to First Byte"
          value={ttfb.p75}
          formattedValue={formatTtfb(ttfb.p75)}
          rating={ttfb.p75 === null ? null : rateTtfb(ttfb.p75)}
          distribution={ttfb.distribution}
          thresholds={ttfbThresholds}
        />
      </div>
    </div>
  );
}
