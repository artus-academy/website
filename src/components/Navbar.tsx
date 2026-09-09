"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ReactNode, useState } from "react";
import Image from "next/image";
import { Raleway } from "next/font/google";
import {
  Briefcase,
  ChevronDown,
  CircleQuestionMark,
  Globe,
  Headset,
  Megaphone,
  Menu,
  Rss,
  Film,
} from "lucide-react";
import { Accordion } from "./ui/accordion";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import ThemeToggle from "./ThemeToggle";
import { ApplyNowDialog } from "./ApplyNowDialog";
import { Url } from "next/dist/shared/lib/router/router";
import { cn } from "@/lib/utils";

type Link = {
  href?: Url;
  label: string;
  componentClass?: string;
  components?: {
    label: string;
    icon?: ReactNode;
    href: Url;
    description?: string;
    target?: string;
  }[];
};

const links: Link[] = [
  { href: "/", label: "Home" },
  { href: "https://workshops.artusacademy.com", label: "Workshops" },
  { href: "/about", label: "About" },
  {
    href: "/courses",
    label: "Courses",
    components: [
      {
        label: "Full Stack Web Development",
        icon: <Globe className="size-10 text-primary" />,
        href: "/courses/web-development",
        description:
          "Be a professional web developer, learn technologies from the basic of web to React, Java Spring boot and MySql. A fully covered course on how to become a professional web application development.",
      },
      {
        label: "Digital Marketing",
        icon: <Megaphone className="size-10 text-primary" />,
        href: "/courses/digital-marketing",
        description:
          "Learn how to market a product to success! Learn different tools of SEO, PPC and other strategies and become a professional digital marketer.",
      },
      {
        label: "Video Editing",
        icon: <Film className="size-10 text-primary" />,
        href: "/courses/video-editing",
        description:
          "Master the art of cutting, motion graphics, and delivery. Learn professional editing workflows in Adobe Premiere Pro and After Effects.",
      },
    ],
  },
  {
    label: "More",
    components: [
      {
        label: "Careers",
        icon: <Briefcase className="size-5" />,
        href: "https://in.indeed.com/cmp/Papemi-Techologies-LLP/jobs",
        target: "_blank",
      },
      {
        label: "FAQ",
        icon: <CircleQuestionMark className="size-5" />,
        href: "/#faq",
      },
      {
        label: "Blogs",
        icon: <Rss className="size-5" />,
        href: "/blogs",
      },
      {
        label: "Contact",
        icon: <Headset className="size-5" />,
        href: "/contact",
      },
    ],
  },
];

import { usePathname, useSearchParams } from "next/navigation";

export const raleway = Raleway({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isMinimal = searchParams.get("mode") === "minimal" || pathname === "/profile";

  if (isMinimal) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur px-2 sm:px-6 md:px-10">
      <div className="flex h-16 items-center justify-between w-full">
        <Link href="/" className="flex items-center gap-x-2">
          <Image
            src="/logo.png"
            alt="ArtUs Academy logo"
            className="dark:invert-100 dark:saturate-0"
            width={50}
            height={50}
            priority
          />
          <div className={`${raleway.className} flex flex-col`}>
            <span className="font-bold text-xl leading-none">
              ArtUs Academy
            </span>
            <span className="font-thin text-xs text-muted-foreground">
              Artists in Education
            </span>
          </div>
        </Link>
        {/* Desktop nav */}

        <NavigationMenu className="hidden md:flex items-center gap-3">
          <NavigationMenuList>
            {links.map((l) => (
              <NavigationMenuItem key={l.label}>
                {l.components ? (
                  <NavigationMenuTrigger className="bg-transparent">
                    {l.href ? (
                      <Link href={l.href} passHref>
                        {l.label}
                      </Link>
                    ) : (
                      <span>{l.label}</span>
                    )}
                  </NavigationMenuTrigger>
                ) : (
                  <NavigationMenuLink
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                    asChild
                  >
                    {l.href ? (
                      <Link href={l.href} passHref>
                        {l.label}
                      </Link>
                    ) : (
                      <span>{l.label}</span>
                    )}
                  </NavigationMenuLink>
                )}

                <NavigationMenuContent>
                  <ul
                    className={cn(
                      "grid w-100 gap-2 grid-cols-1",
                      l.componentClass
                    )}
                  >
                    {l.components?.map((c) => (
                      <ListItem
                        key={c.label}
                        title={c.label}
                        href={c.href}
                        icon={c.icon}
                        target={c.target}
                      >
                        {c.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>

          <ApplyNowDialog trigger={<Button>Apply</Button>} />
          <ThemeToggle />
        </NavigationMenu>

        {/* Mobile nav */}
        <Sheet open={open} onOpenChange={setOpen}>
          <div className="flex items-center gap-x-2 md:hidden">
            <ThemeToggle />
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu />
              </Button>
            </SheetTrigger>
          </div>
          <SheetContent side="right" className="w-64 px-3 z-52">
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation Menu</SheetTitle>
              <SheetDescription>Primary site navigation</SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6">
              {links.map((l) =>
                l.components ? (
                  <Accordion
                    key={l.label}
                    type="single"
                    collapsible
                    className="w-full"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="text-lg font-medium hover:text-primary flex items-center gap-x-1">
                        {l.label}
                        <ChevronDown className="size-5" />
                      </AccordionTrigger>
                      <AccordionContent className="flex flex-col gap-3 text-balance pl-3 mt-3">
                        {l.components.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            target={c.target}
                            rel={c.target === "_blank" ? "noopener noreferrer" : undefined}
                            onClick={() => setOpen(false)}
                            className="font-medium hover:text-primary"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ) : l.href ? (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium hover:text-primary"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <span className="text-lg font-medium">{l.label}</span>
                )
              )}
              <Button asChild className="mt-4">
                <Link href="/admissions">Apply</Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function ListItem({
  title,
  children,
  href,
  icon,
  target,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & {
  href: Url;
  icon: ReactNode;
  target?: string;
}) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
        >
          <div className="flex gap-x-2 items-center">
            <div className="flex items-center justify-center">{icon}</div>
            <div>
              <div className="text-sm leading-none font-medium">{title}</div>
              {children && (
                <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                  {children}
                </p>
              )}
            </div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
