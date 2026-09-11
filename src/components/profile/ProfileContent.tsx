"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  Code2,
  Globe,
  Instagram,
  Youtube,
  Github,
  Linkedin,
  Facebook,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Megaphone,
  Film,
  MapPin,
  Share2,
  BookOpen,
  Terminal,
  ScrollText,
} from "lucide-react";
import { examples } from "@/app/examples/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const socials = [
  {
    label: "Instagram",
    handle: "@artus_academy",
    href: "https://www.instagram.com/artus_academy/",
    icon: Instagram,
    color: "from-pink-500 via-purple-500 to-amber-500",
  },
  {
    label: "YouTube",
    handle: "@artusacademy",
    href: "https://www.youtube.com/@artusacademy",
    icon: Youtube,
    color: "from-red-600 to-red-500",
  },
  {
    label: "GitHub",
    handle: "artus-academy",
    href: "https://www.github.com/artus-academy/",
    icon: Github,
    color: "from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800",
  },
  {
    label: "LinkedIn",
    handle: "ArtUs Academy",
    href: "https://www.linkedin.com/company/artus-academy",
    icon: Linkedin,
    color: "from-blue-600 to-blue-700",
  },
  {
    label: "Facebook",
    handle: "artusacademy",
    href: "https://www.facebook.com/artusacademy/",
    icon: Facebook,
    color: "from-blue-500 to-indigo-600",
  },
  {
    label: "Website",
    handle: "artusacademy.com",
    href: "https://artusacademy.com",
    icon: Globe,
    color: "from-emerald-500 to-teal-600",
  },
];

const courses = [
  {
    title: "Full Stack Web Dev",
    desc: "HTML, CSS, JS, React, Java, Spring Boot & MySQL",
    duration: "6 Months",
    href: "/courses/web-development",
    icon: Code2,
    badge: "Most Popular",
  },
  {
    title: "Digital Marketing",
    desc: "SEO, SEM, Meta Ads, WordPress & Analytics",
    duration: "4 Months",
    href: "/courses/digital-marketing",
    icon: Megaphone,
  },
  {
    title: "Video Editing",
    desc: "Premiere Pro, After Effects & Motion VFX",
    duration: "3 Months",
    href: "/courses/video-editing",
    icon: Film,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardScaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 16 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

import { useState, useEffect } from "react";
import ProfileSkeleton from "./ProfileSkeleton";

export default function ProfileContent() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Descending order of examples (latest first)
  const descendingExamples = [...examples].reverse();

  if (!mounted) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="relative min-h-screen py-10 md:py-16 px-4 sm:px-6 bg-linear-to-b from-background via-muted/30 to-background flex flex-col items-center overflow-x-hidden">
      {/* ---------------- MOVING AMBIENT GRADIENT BLOBS ---------------- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div
          className="absolute -top-10 left-10 w-96 h-96 bg-primary/30 blur-3xl rounded-full"
          animate={{
            x: [0, 80, -80, 0],
            y: [0, -50, 50, 0],
          }}
          transition={{
            duration: 16,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute top-1/3 right-5 w-80 h-80 dark:bg-pink-500/20 bg-pink-600/20 blur-3xl rounded-full"
          animate={{
            x: [0, -70, 70, 0],
            y: [0, 70, -70, 0],
          }}
          transition={{
            duration: 18,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-80 h-80 dark:bg-purple-500/20 bg-indigo-500/20 blur-3xl rounded-full"
          animate={{
            x: [0, 60, -60, 0],
            y: [0, -40, 40, 0],
          }}
          transition={{
            duration: 20,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      </div>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-4xl space-y-10"
      >
        {/* ---------------- PROFILE BENTO HEADER ---------------- */}
        <motion.div
          variants={fadeUpVariants}
          className="rounded-3xl border bg-card/80 backdrop-blur p-6 md:p-8 shadow-sm relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center gap-6"
        >
          <div className="relative group shrink-0">
            <div className="absolute -inset-1 rounded-full bg-linear-to-r from-primary via-purple-500 to-pink-500 blur-sm opacity-70 group-hover:opacity-100 transition duration-300 animate-pulse" />
            <div className="relative size-24 rounded-full overflow-hidden border-2 border-background bg-card p-2 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="ArtUs Academy"
                width={80}
                height={80}
                className="object-contain dark:brightness-200 dark:saturate-0 dark:invert"
                priority
              />
            </div>
          </div>

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                ArtUs Academy
              </h1>
              <Badge variant="secondary" className="rounded-full">
                @artus_academy
              </Badge>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1 font-medium">
                <MapPin className="size-3.5 text-primary" /> Kakkanad, Kochi
              </span>
              <span>•</span>
              <span>Artists in Education</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
              Empowering tech and digital careers through hands-on project-based
              learning, expert mentorship & real industry exposure.
            </p>
          </div>

          <div className="shrink-0">
            <Button asChild size="sm" className="rounded-full shadow-xs">
              <Link href="/courses">
                Explore Courses <ArrowRight className="ml-1 size-3.5" />
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* ---------------- SECTION 1: CODE EXAMPLES GRID (DESCENDING) ---------------- */}
        <motion.section variants={fadeUpVariants} className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <Sparkles className="size-4" />
              </div>
              <h2 className="text-lg font-bold tracking-tight">
                Interactive Code Examples
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                Latest First
              </Badge>
              <Link
                href="/examples"
                className="text-xs text-primary hover:underline font-medium flex items-center gap-1"
              >
                All Examples <ArrowRight className="size-3" />
              </Link>
            </div>
          </div>

          {/* Grid Container for Examples */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {descendingExamples.map((ex, index) => {
              const IconComponent = ex.Icon;
              const githubUrl = `https://github.com/artus-academy/website/blob/master/src/examples/${ex.path}/example.tsx`;
              const exampleTargetUrl = `/examples/${ex.slug}`;

              return (
                <motion.div
                  key={ex.slug}
                  variants={cardScaleVariants}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl border bg-card/90 backdrop-blur p-5 shadow-xs hover:shadow-md hover:border-primary/40 transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                          <IconComponent className="size-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                            Example #{descendingExamples.length - index}
                          </span>
                          <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors">
                            {ex.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {ex.description && (
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {ex.description}
                      </p>
                    )}
                  </div>

                  {/* Action Link Buttons */}
                  <div className="pt-3 space-y-2 border-t border-border/50">
                    {/* Main Action: Try Example */}
                    <Button
                      asChild
                      size="sm"
                      variant="default"
                      className="w-full rounded-xl text-xs gap-1.5 font-medium shadow-xs"
                    >
                      <Link href={exampleTargetUrl}>
                        <Terminal className="size-3.5" />
                        <span>Try Example</span>
                      </Link>
                    </Button>

                    {/* Secondary Actions: Read Blog & GitHub Code */}
                    <div className="grid grid-cols-2 gap-2">
                      {ex.blogUrl && (
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="w-full rounded-xl text-xs gap-1.5 hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          <Link href={ex.blogUrl}>
                            <ScrollText className="size-3.5" />
                            <span>Read Blog</span>
                          </Link>
                        </Button>
                      )}

                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className={cn(
                          "w-full rounded-xl text-xs gap-1.5 hover:bg-primary/5 hover:text-primary transition-colors",
                          !ex.blogUrl && "col-span-2",
                        )}
                      >
                        <Link
                          rel="noopener noreferrer"
                          target="_blank"
                          href={githubUrl}
                        >
                          <Github className="size-3.5" />
                          <span>GitHub code</span>
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.section>

        {/* ---------------- SECTION 2: COURSES GRID ---------------- */}
        <motion.section variants={fadeUpVariants} className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <BookOpen className="size-4" />
              </div>
              <h2 className="text-lg font-bold tracking-tight">
                Featured Career Programs
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-xs text-primary hover:underline font-medium flex items-center gap-1"
            >
              All Courses <ArrowRight className="size-3" />
            </Link>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {courses.map((course) => {
              const CourseIcon = course.icon;
              return (
                <motion.div
                  key={course.href}
                  variants={cardScaleVariants}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl border bg-card/90 backdrop-blur p-5 shadow-xs hover:shadow-md hover:border-primary/40 transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                        <CourseIcon className="size-5" />
                      </div>
                      {course.badge && (
                        <Badge className="text-[10px] px-2 py-0.5">
                          {course.badge}
                        </Badge>
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {course.duration} Intensive
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {course.desc}
                    </p>
                  </div>

                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="w-full rounded-xl text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                  >
                    <Link href={course.href}>
                      <span>Explore Course</span>
                      <ArrowRight className="ml-1.5 size-3.5" />
                    </Link>
                  </Button>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.section>

        {/* ---------------- SECTION 3: SOCIAL MEDIA GRID ---------------- */}
        <motion.section variants={fadeUpVariants} className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <Share2 className="size-4" />
              </div>
              <h2 className="text-lg font-bold tracking-tight">
                Social Media & Channels
              </h2>
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3"
          >
            {socials.map((soc) => {
              const SocialIcon = soc.icon;
              return (
                <motion.div
                  key={soc.label}
                  variants={cardScaleVariants}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <Link
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border bg-card/80 backdrop-blur p-4 hover:border-primary/50 hover:bg-card hover:shadow-md transition-all duration-200 space-y-3 h-full"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`p-2.5 rounded-xl bg-linear-to-br ${soc.color} text-white shadow-xs group-hover:scale-105 transition-transform`}
                      >
                        <SocialIcon className="size-4" />
                      </div>
                      <ExternalLink className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        {soc.label}
                      </h3>
                      <span className="text-xs text-muted-foreground block truncate">
                        {soc.handle}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.section>

        {/* ---------------- FOOTER BRANDING ---------------- */}
        <motion.div
          variants={fadeUpVariants}
          className="text-center pt-8 pb-4 space-y-2 border-t"
        >
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ArtUs Academy • Artists in Education
          </p>
        </motion.div>
      </motion.main>
    </div>
  );
}
