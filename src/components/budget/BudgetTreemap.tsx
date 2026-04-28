"use client";

import { ResponsiveContainer, Treemap, Customized } from "recharts";

export interface BudgetTreemapDatum {
  name: string;
  value: number;
  fill?: string;
  children?: BudgetTreemapDatum[];
}

export interface BudgetTreemapProps {
  data: BudgetTreemapDatum[];
}

interface TreemapNodePayload {
  name?: string;
  value?: number;
  fill?: string;
}

interface TreemapContentProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  value?: number;
  fill?: string;
  payload?: TreemapNodePayload;
}

function TreemapCell(props: TreemapContentProps) {
  const {
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    name,
    value,
    fill,
    payload,
  } = props;
  if (width < 20 || height < 20) {
    return null;
  }

  const cellColor = fill ?? payload?.fill ?? "#22d3ee";
  const label = name ?? payload?.name ?? "";
  const numericValue = value ?? payload?.value ?? 0;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={12}
        ry={12}
        fill={cellColor}
        opacity={0.9}
      />
      {width > 72 && height > 42 ? (
        <>
          <text x={x + 12} y={y + 24} fill="#fff" fontSize={12} fontWeight={600}>
            {label}
          </text>
          <text x={x + 12} y={y + 42} fill="rgba(255,255,255,0.75)" fontSize={11}>
            {numericValue}
          </text>
        </>
      ) : null}
    </g>
  );
}

export function BudgetTreemap({ data }: BudgetTreemapProps) {
  return (
    <div className="h-[340px] rounded-2xl border border-white/10 bg-slate-950/70 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <Treemap
          data={data}
          dataKey="value"
          stroke="rgba(255,255,255,0.12)"
          fill="#22d3ee"
          aspectRatio={4 / 3}
        >
          <Customized component={TreemapCell} />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
}
