import * as React from 'react';
import { cn } from '@/lib/utils';

interface ProgressCircleProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  size?: number;
  strokeWidth?: number;
}

const ProgressCircle = React.forwardRef<HTMLDivElement, ProgressCircleProps>(
  ({ value, size = 128, strokeWidth = 10, className, ...props }, ref) => {
    const r = (size - strokeWidth) / 2;
    const circ = 2 * Math.PI * r;
    const strokePct = ((100 - value) * circ) / 100;
    const viewBox = `0 0 ${size} ${size}`;

    return (
      <div
        ref={ref}
        className={cn("relative", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg viewBox={viewBox} className="w-full h-full">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="transparent"
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="transparent"
            stroke="hsl(var(--primary))"
            strokeWidth={strokeWidth}
            strokeDasharray={circ}
            strokeDashoffset={value ? strokePct : circ}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold font-headline text-primary">
              {Math.round(value)}
            </span>
            <span className="text-xs font-medium text-muted-foreground">Score</span>
        </div>
      </div>
    );
  }
);
ProgressCircle.displayName = 'ProgressCircle';

export { ProgressCircle };
