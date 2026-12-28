import React from "react";
import {
  Layers,
  Database,
  Workflow,
  Smartphone,
  GraduationCap,
  Compass,
  Code2,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

export function ServiceIcon({
  name,
  className = "size-5",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  switch (name) {
    case "layers":
      return <Layers className={className} strokeWidth={1.75} />;
    case "database":
      return <Database className={className} strokeWidth={1.75} />;
    case "workflow":
      return <Workflow className={className} strokeWidth={1.75} />;
    case "smartphone":
      return <Smartphone className={className} strokeWidth={1.75} />;
    case "graduation-cap":
      return <GraduationCap className={className} strokeWidth={1.75} />;
    case "compass":
      return <Compass className={className} strokeWidth={1.75} />;
    case "code":
      return <Code2 className={className} strokeWidth={1.75} />;
  }
}
