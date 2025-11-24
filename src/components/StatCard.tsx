import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  description?: string;
}

export const StatCard = ({ title, value, icon: Icon, trend, description }: StatCardProps) => {
  return (
    <Card className="group relative overflow-hidden border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover-lift">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-glow opacity-0 transition-opacity group-hover:opacity-100" />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="mt-2 text-3xl font-bold text-foreground">{value}</h3>
            {description && (
              <p className="mt-1 text-xs text-muted-foreground">{description}</p>
            )}
            {trend && (
              <p className={`mt-2 text-sm font-medium ${trend.isPositive ? "text-success" : "text-destructive"}`}>
                {trend.isPositive ? "↑" : "↓"} {trend.value}
              </p>
            )}
          </div>
          <div className="rounded-lg bg-gradient-primary p-3 shadow-glow transition-transform group-hover:scale-110">
            <Icon className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>
      </div>
    </Card>
  );
};
