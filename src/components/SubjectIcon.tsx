import {
  BookOpen,
  FlaskConical,
  Globe2,
  Newspaper,
  Scale,
  ScrollText,
  TrendingUp,
} from "lucide-react";

const ICON_MAP = {
  ScrollText,
  Globe2,
  Scale,
  TrendingUp,
  FlaskConical,
  Newspaper,
  BookOpen,
};

export function SubjectIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? BookOpen;
  return <Icon className={className} />;
}
