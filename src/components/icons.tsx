import { cn } from "@/lib/utils";

export const IntelliHireIcon = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn(className)}
    {...props}
  >
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
    <path d="M12 7v5" />
    <path d="M12 17h.01" />
    <path d="M7 12h5" />
    <path d="M15.5 15.5L12 12" />
    <path d="M8.5 8.5L12 12" />
  </svg>
);
