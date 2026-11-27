import React from "react";
import * as LucideIcons from "lucide-react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  size?: number | string;
  className?: string;
}

export function DynamicIcon({ name, size = 20, className = "", ...props }: IconProps) {
  const iconsRecord = LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number | string; className?: string }>>;
  const IconComponent = iconsRecord[name] || LucideIcons.Sparkles;
  return <IconComponent size={size} className={className} {...props} />;
}
