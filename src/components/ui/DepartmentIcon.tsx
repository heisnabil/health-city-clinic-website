import React from "react";
import {
  Activity,
  Baby,
  Bone,
  Brain,
  ChartLine,
  Droplet,
  Ear,
  HeartPulse,
  Scan,
  Sparkles,
  Stethoscope,
  TestTube,
  Venus,
} from "lucide-react";

export function DepartmentIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey:
    | "stethoscope"
    | "venus"
    | "activity"
    | "dental"
    | "bone"
    | "baby"
    | "ear"
    | "brain"
    | "droplet"
    | "test-tube"
    | "scan"
    | "heart-pulse"
    | "chart-line";
  className?: string;
}) {
  const props = { className, strokeWidth: 1.7 };
  switch (iconKey) {
    case "stethoscope":
      return <Stethoscope {...props} />;
    case "venus":
      return <Venus {...props} />;
    case "activity":
      return <Activity {...props} />;
    case "dental":
      return <Sparkles {...props} />;
    case "bone":
      return <Bone {...props} />;
    case "baby":
      return <Baby {...props} />;
    case "ear":
      return <Ear {...props} />;
    case "brain":
      return <Brain {...props} />;
    case "droplet":
      return <Droplet {...props} />;
    case "test-tube":
      return <TestTube {...props} />;
    case "scan":
      return <Scan {...props} />;
    case "heart-pulse":
      return <HeartPulse {...props} />;
    case "chart-line":
      return <ChartLine {...props} />;
    default:
      return <Activity {...props} />;
  }
}
