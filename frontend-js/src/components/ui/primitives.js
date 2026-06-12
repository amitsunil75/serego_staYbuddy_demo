import { cn } from "@/lib/utils";

export function Button({ children, className, variant = "primary", size = "md", ...props }) {
  const variants = {
    primary: "bg-[#8C57FF] text-white hover:bg-[#7E4EE6]",
    outline: "border border-[#4318FF]/20 bg-white text-[#4318FF] hover:bg-[#F4F7FE]",
    ghost: "text-[#707EAE] hover:bg-[#F4F7FE] hover:text-[#4318FF]",
    danger: "bg-[#EE5D50] text-white hover:bg-[#d94f43]",
    destructive: "bg-[#EE5D50] text-white hover:bg-[#d94f43]",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-sm",
    icon: "size-9 p-0",
  };
  return (
    <button
      className={cn("inline-flex items-center justify-center rounded-xl font-semibold transition disabled:opacity-50", variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, className }) {
  return <div className={cn("rounded-2xl border border-[#4318FF]/10 bg-white shadow-sm", className)}>{children}</div>;
}

export function CardHeader({ children, className }) {
  return <div className={cn("border-b border-[#4318FF]/8 px-5 py-4", className)}>{children}</div>;
}

export function CardContent({ children, className }) {
  return <div className={cn("p-5", className)}>{children}</div>;
}

export function CardTitle({ children, className }) {
  return <h3 className={cn("text-lg font-semibold text-[#2B3674]", className)}>{children}</h3>;
}

export function Badge({ children, className }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", className)}>{children}</span>;
}

export function Table({ children, className }) {
  return <div className={cn("overflow-x-auto", className)}><table className="w-full text-sm">{children}</table></div>;
}

export function TableHeader({ children }) {
  return <thead className="border-b border-[#4318FF]/10 bg-[#F4F7FE] text-left text-xs font-semibold uppercase tracking-wide text-[#A3AED0]">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-[#4318FF]/8">{children}</tbody>;
}

export function TableRow({ children }) {
  return <tr className="hover:bg-[#F4F7FE]/50">{children}</tr>;
}

export function TableHead({ children, className }) {
  return <th className={cn("px-4 py-3", className)}>{children}</th>;
}

export function TableCell({ children, className }) {
  return <td className={cn("px-4 py-3 text-[#2B3674]", className)}>{children}</td>;
}

export function Tabs({ defaultValue, children }) {
  return <div data-default-tab={defaultValue}>{children}</div>;
}

export function TabsList({ children, className }) {
  return <div className={cn("flex flex-wrap gap-1 rounded-xl bg-[#EFF4FB] p-1", className)}>{children}</div>;
}

export function TabsTrigger({ value, activeTab, onTabChange, children }) {
  const active = activeTab === value;
  return (
    <button
      type="button"
      onClick={() => onTabChange(value)}
      className={cn(
        "rounded-lg px-4 py-2 text-sm font-medium transition",
        active ? "bg-white text-[#4318FF] shadow-sm" : "text-[#707EAE] hover:text-[#4318FF]"
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, activeTab, children, className }) {
  if (activeTab !== value) return null;
  return <div className={cn("mt-4", className)}>{children}</div>;
}

export function Switch({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#4318FF]/10 p-4">
      <div>
        <p className="font-medium text-[#2B3674]">{label}</p>
        {description && <p className="text-sm text-[#707EAE]">{description}</p>}
      </div>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[#4318FF]" />
    </label>
  );
}

export function Select({ value, onChange, options, className }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "appearance-none rounded-xl border border-[#E0E5F2] bg-white px-4 py-2.5 pr-10 text-sm font-medium text-[#2B3674] outline-none transition focus:border-[#4318FF] focus:ring-2 focus:ring-[#4318FF]/15",
        "bg-[length:16px] bg-[position:right_12px_center] bg-no-repeat",
        className
      )}
      style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23A3AED0' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
      }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

export function Checkbox({ checked, disabled, onCheckedChange, className }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      className={cn(
        "size-[18px] shrink-0 cursor-pointer rounded border-[#E0E5F2] text-[#8C57FF] transition focus:ring-2 focus:ring-[#8C57FF]/25 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    />
  );
}
