import { Clock, Hash, Link, LucideIcon } from "lucide-react";

export type Example = {
  slug: string;
  path: string;
  title: string;
  description?: string;
  blogUrl?: string;
  youtubeUrl?: string;
  Icon: LucideIcon;
};

export const examples: Example[] = [
  {
    slug: "use-state-counter",
    path: "01-use-state-counter",
    title: "useState Counter",
    description:
      "Interactive counter component showing basic useState state management.",
    blogUrl: "/blogs/react-use-state",
    youtubeUrl: "https://www.youtube.com/shorts/FwJ2aZ6NOvw",
    Icon: Hash,
  },
  {
    slug: "use-effect-dependency",
    path: "02-use-effect-dependency",
    title: "useEffect Dependency",
    description:
      "Demonstrating how dependency arrays control useEffect execution.",
    blogUrl: "/blogs/react-use-effect",
    youtubeUrl: "https://www.youtube.com/shorts/mfOmPJ1fg_E",
    Icon: Link,
  },
  {
    slug: "use-effect-timer",
    path: "03-use-effect-timer",
    title: "useEffect Timer",
    description:
      "Timer component demonstrating interval setup and cleanup with useEffect.",
    blogUrl: "/blogs/react-use-effect",
    Icon: Clock,
  },
];
