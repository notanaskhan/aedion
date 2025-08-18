import { NumberTicker } from '@/components/magicui/number-ticker';

export interface KpiCardProps {
  /** A short human-readable label for the KPI */
  label: string;
  /** The numeric value to animate */
  value: number;
}

/**
 * A small statistic card used to display a single KPI on the dashboard.  The
 * value animates using MagicUI's NumberTicker component, giving life to the
 * otherwise static numbers.  The card uses backdrop blur and translucent
 * backgrounds to fit the glass aesthetic of the dashboard.  The
 * implementation leaves spacing and size flexible to adapt to different grid
 * layouts.
 */
export default function KpiCard({ label, value }: KpiCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-lg shadow-md">
      <span className="text-sm text-gray-300">{label}</span>
      <div className="mt-2 text-3xl font-semibold text-white">
        <NumberTicker value={value} />
      </div>
    </div>
  );
}