import * as React from "react";
import { cn } from "../lib/utils";

export interface ScaleProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: number;
  min?: number;
  max: number;
  /** Texto de la cifra, ya formateado: "27 %", "62 de 100". */
  display: string;
  /** Extremos de la escala: ["0 %", "40 %"], ["Baja", "Alta"]. */
  ends: [string, string];
  /** Valor con el que se compara, por ejemplo la media del lote. */
  reference?: { value: number; label: string };
}

const SEGMENTS = ["bg-scale-1", "bg-scale-2", "bg-scale-3", "bg-scale-4", "bg-scale-5"];

/**
 * Escala con marcador: sitúa una cifra entre sus extremos. Sustituye a los
 * anillos y a las barras con degradado. Nunca lleva oro, porque no es una acción.
 */
export function Scale({
  label,
  value,
  min = 0,
  max,
  display,
  ends,
  reference,
  className,
  ...props
}: ScaleProps) {
  const position = (v: number) =>
    max > min ? Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100)) : 0;

  return (
    <div className={cn("flex flex-col gap-2 font-sans tabular-nums", className)} {...props}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-muted">{label}</span>
        <span className="font-serif text-2xl font-medium text-foreground">{display}</span>
      </div>
      <div className="relative h-3" aria-hidden="true">
        <div className="flex h-3 gap-0.5 overflow-hidden rounded-full">
          {SEGMENTS.map((segment) => (
            <div key={segment} className={cn("flex-1", segment)} />
          ))}
        </div>
        {reference && (
          <div
            className="absolute -top-1 h-5 w-0.5 -translate-x-1/2 bg-muted"
            style={{ left: `${position(reference.value)}%` }}
          />
        )}
        <div
          className="absolute -top-1 h-5 w-1.5 -translate-x-1/2 rounded-full bg-foreground ring-2 ring-surface"
          style={{ left: `${position(value)}%` }}
        />
      </div>
      <div className="flex justify-between gap-4 text-sm text-muted">
        <span>{ends[0]}</span>
        {reference && <span>{reference.label}</span>}
        <span>{ends[1]}</span>
      </div>
    </div>
  );
}
