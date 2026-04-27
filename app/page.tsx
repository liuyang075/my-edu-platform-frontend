"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
  Search,
  User,
  ScanLine,
  Camera,
  Blocks,
  Code2,
  Star,
  Box,
  GraduationCap,
  Atom,
  Trophy,
  BriefcaseBusiness,
  MessageCircle,
  Eye,
  Users,
  Send,
  Landmark,
  BookOpen,
  Activity,
  MessageSquare,
  Tv,
  Music2,
  Play,
  type LucideIcon,
} from "lucide-react";
import { defaultLocale, languages, messages, type Locale } from "@/lib/i18n";

type HomeMessages = (typeof messages)[Locale];

const navItems = [
  { labelKey: "agent", href: "/agent" },
  { labelKey: "product", href: "/store" },
  { labelKey: "courses", href: "/courses" },
  {
    labelKey: "community",
    href: "/community",
    children: [
      { labelKey: "forum", href: "/community/forum" },
      { labelKey: "showcase", href: "/community/showcase" },
      { labelKey: "activities", href: "/community/activities" },
    ],
  },
  { labelKey: "downloads", href: "/downloads" },
  { labelKey: "about", href: "/about" },
] as const;

const productFeatures: {
  icon: LucideIcon;
  key: "lidar" | "vision" | "modular" | "coding";
  className: string;
}[] = [
  {
    icon: ScanLine,
    key: "lidar",
    className: "left-[23%] top-[53%]",
  },
  {
    icon: Camera,
    key: "vision",
    className: "left-[37%] top-[53%]",
  },
  {
    icon: Blocks,
    key: "modular",
    className: "left-[70%] top-[53%]",
  },
  {
    icon: Code2,
    key: "coding",
    className: "left-[83%] top-[53%]",
  },
];

type FilterKey = "all" | "ai" | "hardware" | "vision" | "project";
type CourseTag = Exclude<FilterKey, "all">;

const courseFilters: FilterKey[] = ["all", "ai", "hardware", "vision", "project"];

type Course = {
  id: string;
  title: string;
  href: string;
  target: string;
  tags: CourseTag[];
  status?: "ready" | "coming";
};

const courses: Course[] = [
  {
    id: "ai-smart-car",
    title: "人工智能与智能小车实践",
    href: "/courses/ai-smart-car",
    target: "初中生 / 科创实践 / AI启蒙",
    tags: ["ai", "hardware", "vision", "project"],
    status: "ready",
  },
  {
    id: "ai-basic",
    title: "AI基础启蒙课程",
    href: "/courses/ai-basic",
    target: "初中生 / AI启蒙",
    tags: ["ai"],
    status: "coming",
  },
  {
    id: "hardware-build",
    title: "智能硬件搭建实践",
    href: "/courses/hardware-build",
    target: "科创实践 / 硬件入门",
    tags: ["hardware"],
    status: "coming",
  },
  {
    id: "vision-perception",
    title: "机器视觉感知入门",
    href: "/courses/vision-perception",
    target: "视觉识别 / AI实践",
    tags: ["ai", "vision"],
    status: "coming",
  },
  {
    id: "line-tracking",
    title: "视觉循迹与导航实践",
    href: "/courses/line-tracking",
    target: "算法实践 / 项目训练",
    tags: ["vision", "project"],
    status: "coming",
  },
  {
    id: "project-innovation",
    title: "智能小车综合创新",
    href: "/courses/project-innovation",
    target: "综合创新 / 成果展示",
    tags: ["hardware", "vision", "project"],
    status: "coming",
  },
];

const applicationScenarios: {
  icon: LucideIcon;
  key: "education" | "research" | "competition" | "industry";
}[] = [
  { icon: GraduationCap, key: "education" },
  { icon: Atom, key: "research" },
  { icon: Trophy, key: "competition" },
  { icon: BriefcaseBusiness, key: "industry" },
];

const communityStats: {
  icon: LucideIcon;
  value: string;
  key: "schools" | "courses" | "members" | "activeUsers";
}[] = [
  { icon: Landmark, value: "*+", key: "schools" },
  { icon: BookOpen, value: "*+", key: "courses" },
  { icon: Users, value: "*+", key: "members" },
  { icon: Activity, value: "*+", key: "activeUsers" },
];

const communityPosts = [
  {
    avatar: "张",
    titleKey: "ros",
    userKey: "zhang",
    views: "1.2k",
    comments: "32",
  },
  {
    avatar: "李",
    titleKey: "fusion",
    userKey: "li",
    views: "856",
    comments: "18",
  },
  {
    avatar: "王",
    titleKey: "patrol",
    userKey: "wang",
    views: "642",
    comments: "12",
  },
] as const;

const communityShowcaseItems = [
  { titleKey: "coding", href: "/community/showcase", img: "/fo_1.png" },
  { titleKey: "training", href: "/community/forum", img: "/fo_2.png" },
  { titleKey: "works", href: "/community/showcase", img: "/fo_3.png" },
] as const;

const footerGroups = [
  {
    titleKey: "platform",
    links: [
      { labelKey: "agent", href: "/agent" },
      { labelKey: "product", href: "/store" },
      { labelKey: "courses", href: "/courses" },
      { labelKey: "community", href: "/community" },
    ],
  },
  {
    titleKey: "resources",
    links: [
      { labelKey: "courseResources", href: "/courses" },
      { labelKey: "downloads", href: "/downloads" },
      { labelKey: "docs", href: "/docs" },
      { labelKey: "faq", href: "/support/faq" },
    ],
  },
  {
    titleKey: "about",
    links: [
      { labelKey: "aboutUs", href: "/about" },
      { labelKey: "contact", href: "/contact" },
      { labelKey: "cooperation", href: "/cooperation" },
    ],
  },
] as const;

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="h-[clamp(24px,1.9vw,40px)] w-[6px] rounded-full bg-[#18b9ff] shadow-[0_0_18px_rgba(24,185,255,0.42)]" />
      <h2 className="text-[clamp(28px,2.15vw,44px)] font-semibold leading-none tracking-[-0.045em] text-white">
        {children}
      </h2>
    </div>
  );
}

function ProductFeatureItem({
  icon: Icon,
  title,
  desc,
  className,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  className: string;
}) {
  return (
    <div
      className={`absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 xl:block ${className}`}
    >
      <div className="flex h-[86px] w-[236px] items-center rounded-[18px] border border-white/72 bg-white/50 px-5 shadow-[0_16px_42px_rgba(75,103,132,0.13)] backdrop-blur-xl">
        <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center text-[#3f4854]">
          <Icon className="h-[29px] w-[29px]" strokeWidth={1.9} />
        </div>

        <div className="mx-4 h-[38px] w-px shrink-0 bg-[#9aa7b6]/36" />

        <div className="min-w-0 font-['HarmonyOS_Sans_SC','PingFang_SC','Microsoft_YaHei','Noto_Sans_SC',sans-serif]">
          <div className="whitespace-nowrap text-[19px] font-semibold leading-none tracking-[-0.035em] text-[#202938]">
            {title}
          </div>
          <div className="mt-2 whitespace-nowrap text-[12.5px] font-medium leading-none tracking-[-0.01em] text-[#687384]">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseCover({
  isComing,
  t,
}: {
  isComing?: boolean;
  t: HomeMessages;
}) {
  return (
    <div className="relative h-[150px] shrink-0 overflow-hidden rounded-t-[24px] xl:h-[156px] 2xl:h-[164px]">
      <div
        className={
          isComing
            ? "absolute inset-0 bg-[linear-gradient(135deg,#eef2f6_0%,#f7f8fa_46%,#e8edf3_100%)]"
            : "absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(0,210,255,0.78),transparent_28%),radial-gradient(circle_at_20%_42%,rgba(255,118,20,0.8),transparent_9%),linear-gradient(120deg,#073f94_0%,#071d58_52%,#05112e_100%)]"
        }
      />

      {!isComing && (
        <>
          <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:26px_26px]" />

          <div className="absolute bottom-[26px] right-6 text-right">
            <div className="text-[clamp(26px,2vw,38px)] font-semibold leading-none tracking-[-0.05em] text-white">
              {t.course.artificialIntelligence}
            </div>
            <div className="mt-2 text-[clamp(8px,0.56vw,11px)] font-medium uppercase tracking-[0.16em] text-white/72">
              {t.course.artificialIntelligenceEn}
            </div>
          </div>

          <div className="absolute bottom-5 right-5 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/85" />
            <span className="h-2 w-2 rounded-full bg-white/45" />
            <span className="h-2 w-2 rounded-full bg-white/45" />
          </div>
        </>
      )}

      {isComing && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-dashed border-[#9aa4b2]/40 text-[#9aa4b2]">
            <Box className="h-8 w-8" strokeWidth={1.5} />
          </div>
        </div>
      )}
    </div>
  );
}

function CourseCard({ course, t }: { course: Course; t: HomeMessages }) {
  const isComing = course.status === "coming";

  const content = (
    <div className="group flex h-[410px] w-full flex-col overflow-hidden rounded-[24px] border border-black/6 bg-white shadow-[0_18px_42px_rgba(56,94,135,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(15,23,42,0.12)]">
      <CourseCover isComing={isComing} t={t} />

      <div className="flex flex-1 flex-col px-[22px] py-[20px]">
        <h3 className="line-clamp-1 text-[22px] font-semibold leading-tight tracking-[-0.035em] text-black">
          {course.title}
        </h3>

        <div className="mt-5 flex items-start gap-2.5 text-black">
          <User className="mt-0.5 h-[17px] w-[17px] shrink-0 text-black/60" />
          <div className="min-w-0">
            <div className="text-[14px] font-semibold leading-none text-black">
              {t.course.targetLabel}
            </div>
            <div className="mt-2 truncate text-[13.5px] font-medium leading-none text-black/65">
              {course.target}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2.5 text-black">
          <Star className="h-[17px] w-[17px] shrink-0 text-black/60" />
          <span className="text-[14px] font-semibold text-black">
            {t.course.featureLabel}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex h-[30px] items-center rounded-[999px] border border-black/8 bg-[#f3f4f6] px-3 text-[13px] font-medium text-black"
            >
              {t.course.filters[tag]}
            </span>
          ))}
        </div>

        <div className="mt-auto flex justify-end pt-4">
          <span className="inline-flex items-center text-[15px] font-semibold text-black transition group-hover:translate-x-1">
            {isComing ? t.common.comingSoon : t.common.details}
            <span className="ml-2 text-[1.25em] leading-none">›</span>
          </span>
        </div>
      </div>
    </div>
  );

  if (isComing) return content;

  return (
    <Link href={course.href} className="block">
      {content}
    </Link>
  );
}

function CourseSection({ t }: { t: HomeMessages }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [startIndex, setStartIndex] = useState(0);

  const filteredCourses = useMemo(() => {
    if (activeFilter === "all") return courses;
    return courses.filter((course) => course.tags.includes(activeFilter));
  }, [activeFilter]);

  const visibleCount = 4;
  const shouldShowSlider = filteredCourses.length > visibleCount;

  const visibleCourses = useMemo(() => {
    if (!shouldShowSlider) return filteredCourses;
    return filteredCourses.slice(startIndex, startIndex + visibleCount);
  }, [filteredCourses, shouldShowSlider, startIndex]);

  function handleFilterClick(filter: FilterKey) {
    setActiveFilter(filter);
    setStartIndex(0);
  }

  function handlePrev() {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  }

  function handleNext() {
    setStartIndex((prev) =>
      Math.min(prev + 1, filteredCourses.length - visibleCount),
    );
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#f5f5f6]">
      <Image
        src="/th_bg6.png"
        alt="课程体系背景"
        width={3840}
        height={1080}
        sizes="100vw"
        className="block h-auto w-full select-none opacity-[0.08]"
        priority
      />

      <div className="absolute inset-0 z-20">
        <div className="mx-auto flex h-full max-w-[1680px] flex-col justify-center px-8 lg:px-12">
          <div className="mb-[clamp(26px,2.3vw,42px)]">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <span className="h-[clamp(28px,2.1vw,42px)] w-[8px] rounded-full bg-[#1677ff] shadow-[0_8px_20px_rgba(22,119,255,0.22)]" />
                <h2 className="text-[clamp(30px,2.2vw,44px)] font-semibold leading-none tracking-[-0.04em] text-black">
                  {t.course.title}
                </h2>
              </div>

              <Link
                href="/courses"
                className="inline-flex h-[34px] min-w-[86px] items-center justify-center rounded-full border border-black/10 bg-white px-4 text-[13px] font-semibold !text-[#111827] shadow-[0_4px_12px_rgba(60,75,95,0.06)] transition duration-300 hover:bg-[#f3f4f6] hover:!text-[#111827]"
              >
                {t.common.more}
              </Link>
            </div>

            <div className="mt-[clamp(26px,2.5vw,42px)] flex flex-wrap items-center gap-[clamp(14px,1.45vw,28px)]">
              {courseFilters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => handleFilterClick(filter)}
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? "inline-flex h-[clamp(38px,2.65vw,50px)] min-w-[clamp(118px,7.2vw,158px)] items-center justify-center rounded-full bg-[#1677ff] px-6 text-[clamp(14px,0.9vw,17px)] font-bold text-white shadow-[0_10px_24px_rgba(22,119,255,0.24)] transition hover:bg-[#0068ef]"
                        : "inline-flex h-[clamp(38px,2.65vw,50px)] min-w-[clamp(118px,7.2vw,158px)] items-center justify-center rounded-full border border-black/8 bg-white px-6 text-[clamp(14px,0.9vw,17px)] font-bold text-black shadow-[0_7px_16px_rgba(75,103,132,0.05)] transition hover:-translate-y-0.5 hover:bg-[#fafafa]"
                    }
                  >
                    {t.course.filters[filter]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative">
            {shouldShowSlider && (
              <>
                <button
                  type="button"
                  aria-label="上一组课程"
                  onClick={handlePrev}
                  disabled={startIndex === 0}
                  className="absolute -left-20 top-1/2 z-30 hidden h-[56px] w-[56px] -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-[0_16px_34px_rgba(28,35,50,0.16)] transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-35 2xl:inline-flex"
                >
                  <ChevronLeft className="h-[28px] w-[28px]" strokeWidth={2.2} />
                </button>

                <button
                  type="button"
                  aria-label="下一组课程"
                  onClick={handleNext}
                  disabled={startIndex >= filteredCourses.length - visibleCount}
                  className="absolute -right-20 top-1/2 z-30 hidden h-[56px] w-[56px] -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-[0_16px_34px_rgba(28,35,50,0.16)] transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-35 2xl:inline-flex"
                >
                  <ChevronRight className="h-[28px] w-[28px]" strokeWidth={2.2} />
                </button>
              </>
            )}

            <div className="grid grid-cols-1 gap-[clamp(20px,2vw,36px)] md:grid-cols-2 xl:grid-cols-4">
              {visibleCourses.map((course) => (
                <CourseCard key={course.id} course={course} t={t} />
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="flex h-[410px] items-center justify-center rounded-[24px] border border-dashed border-black/10 bg-white text-[clamp(15px,1vw,20px)] font-medium text-black/55">
                {t.course.empty}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FourthSection({ t }: { t: HomeMessages }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#04122e]">
      <Image
        src="/fo_bg.png"
        alt="应用场景与社区背景"
        width={3840}
        height={2160}
        sizes="100vw"
        className="block h-auto w-full select-none"
        priority
      />

      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(1,8,24,0.12)_0%,rgba(1,8,24,0.34)_48%,rgba(1,8,24,0.5)_100%)]" />

      <div className="absolute inset-0 z-20">
        <div className="mx-auto flex h-full max-w-[1720px] flex-col px-8 pt-[clamp(46px,3.8vw,72px)] pb-[clamp(42px,4vw,72px)] lg:px-12">
          <SectionTitle>{t.scenario.title}</SectionTitle>

          <div className="mx-auto mt-[clamp(48px,4.4vw,80px)] w-full max-w-[1500px]">
            <div className="grid grid-cols-2 gap-[clamp(16px,1.5vw,24px)] xl:grid-cols-4">
              {applicationScenarios.map((item) => {
                const Icon = item.icon;
                const content = t.scenario[item.key];

                return (
                  <div
                    key={item.key}
                    className="group relative flex min-h-[236px] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#26a7ff]/24 bg-[linear-gradient(180deg,rgba(9,43,96,0.46)_0%,rgba(5,24,61,0.42)_100%)] px-6 text-center shadow-[0_12px_30px_rgba(0,0,0,0.14)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#29c6ff]/40"
                  >
                    <div className="relative z-10 flex h-[58px] w-[58px] items-center justify-center text-[#16bdff]">
                      <Icon className="h-[42px] w-[42px]" strokeWidth={1.8} />
                    </div>

                    <h3 className="relative z-10 mt-5 text-[clamp(18px,1.08vw,24px)] font-semibold tracking-[-0.03em] text-white">
                      {content.title}
                    </h3>

                    <div className="relative z-10 mt-4 space-y-1.5 text-[clamp(13px,0.82vw,15px)] font-medium leading-relaxed text-white/65">
                      {content.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-[clamp(78px,6.2vw,112px)]">
            <SectionTitle>{t.community.title}</SectionTitle>

            <div className="mt-[clamp(28px,2.3vw,40px)]">
              <div className="grid grid-cols-2 gap-y-6 border-t border-b border-white/8 py-7 xl:grid-cols-4">
                {communityStats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.key}
                      className={`flex items-center justify-center gap-4 px-4 ${
                        index !== communityStats.length - 1
                          ? "xl:border-r xl:border-white/10"
                          : ""
                      } ${
                        index === 0
                          ? "border-r border-white/10 xl:border-r xl:border-white/10"
                          : ""
                      }`}
                    >
                      <div className="flex h-[50px] w-[50px] items-center justify-center text-[#8edfff]">
                        <Icon className="h-[31px] w-[31px]" strokeWidth={1.7} />
                      </div>

                      <div>
                        <div className="text-[clamp(32px,1.9vw,42px)] font-semibold leading-none tracking-[-0.05em] text-white">
                          {stat.value}
                        </div>
                        <div className="mt-2 text-[clamp(13px,0.78vw,15px)] font-medium text-white/62">
                          {t.community.stats[stat.key]}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mx-auto mt-[clamp(24px,2.4vw,38px)] max-w-[1320px]">
              <div className="grid grid-cols-1 gap-y-10 xl:grid-cols-[560px_1px_610px] xl:justify-center xl:gap-x-[34px]">
                <div className="justify-self-end xl:w-[560px]">
                  <div className="space-y-0">
                    {communityPosts.map((post, index) => (
                      <div
                        key={post.titleKey}
                        className={`flex items-center gap-4 py-5 ${
                          index !== communityPosts.length - 1
                            ? "border-b border-white/8"
                            : ""
                        }`}
                      >
                        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#29c6ff]/20 bg-[#0d4a82]/18 text-[17px] font-semibold text-[#b8ecff]">
                          {post.avatar}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[clamp(18px,1vw,22px)] font-semibold text-white/95">
                            {t.community.posts[post.titleKey]}
                          </div>
                          <div className="mt-1.5 text-[14px] font-medium text-white/56">
                            {t.community.posts[post.userKey]}
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-6 text-[14px] font-medium text-white/50">
                            <span className="inline-flex items-center gap-1.5">
                              <Eye className="h-4 w-4" />
                              {post.views} {t.community.views}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MessageCircle className="h-4 w-4" />
                              {post.comments} {t.community.comments}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="hidden xl:block bg-white/12" />

                <div className="justify-self-start xl:w-[610px]">
                  <div className="space-y-0">
                    {communityShowcaseItems.map((item, index) => (
                      <div key={item.titleKey}>
                        <Link
                          href={item.href}
                          className="group flex items-stretch gap-4 py-4"
                        >
                          <div className="flex w-[128px] shrink-0 flex-col justify-center pr-1">
                            <div className="text-[clamp(18px,1vw,22px)] font-semibold text-white">
                              {t.community.showcase[item.titleKey]}
                            </div>
                            <div className="mt-3 h-[3px] w-[34px] rounded-full bg-[#29c6ff]" />
                          </div>

                          <div className="relative min-h-[96px] w-full max-w-[440px] flex-1 overflow-hidden rounded-[16px]">
                            <Image
                              src={item.img}
                              alt={t.community.showcase[item.titleKey]}
                              fill
                              sizes="440px"
                              className="object-cover transition duration-300 group-hover:scale-[1.02]"
                            />
                          </div>
                        </Link>

                        {index !== 2 && <div className="border-b border-white/8" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
                <Link
                  href="/community"
                  className="inline-flex h-[52px] min-w-[176px] items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#27c4ff_0%,#1677ff_100%)] px-6 text-[16px] font-semibold text-white shadow-[0_12px_28px_rgba(22,119,255,0.24)] transition hover:-translate-y-0.5"
                >
                  <Users className="h-5 w-5" />
                  {t.community.join}
                </Link>

                <Link
                  href="/community/showcase"
                  className="inline-flex h-[52px] min-w-[176px] items-center justify-center gap-2 rounded-[12px] border border-[#58bfff]/28 bg-transparent px-6 text-[16px] font-semibold text-white/88 transition hover:-translate-y-0.5 hover:bg-white/[0.04]"
                >
                  <Send className="h-5 w-5" />
                  {t.community.publish}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FooterSection({
  locale,
  t,
  onLanguageChange,
}: {
  locale: Locale;
  t: HomeMessages;
  onLanguageChange: (locale: Locale) => void;
}) {
  return (
    <footer className="relative w-full overflow-hidden bg-[#202020] font-['HarmonyOS_Sans_SC','PingFang_SC','Microsoft_YaHei','Noto_Sans_SC',sans-serif]">
      <div className="relative aspect-[3840/540] w-full min-h-[220px] max-h-[540px]">
        <Image
          src="/fif_bg2.png"
          alt="泡泡小车底部栏背景"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />

        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(32,32,32,0.08)_0%,rgba(20,20,20,0.18)_100%)]" />

        <div className="absolute inset-0 z-20">
          <div className="mx-auto flex h-full max-w-[1720px] flex-col justify-center px-8 lg:px-12">
            <div className="grid items-center gap-[clamp(26px,3vw,54px)] xl:grid-cols-[1.15fr_2.1fr_1.05fr]">
              <div className="flex flex-col items-center justify-center text-center">
                <Link href="/" aria-label="泡泡小车首页" className="inline-flex">
                  <Image
                    src="/logo13.png"
                    alt="泡泡小车 Logo"
                    width={720}
                    height={220}
                    priority
                    className="h-auto w-[clamp(72px,4.8vw,108px)] object-contain"
                  />
                </Link>

                <p className="mt-[clamp(10px,0.9vw,16px)] text-[clamp(13px,0.8vw,16px)] font-light tracking-[0.12em] text-white/52">
                  {t.footer.slogan}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-[clamp(28px,3.4vw,68px)]">
                {footerGroups.map((group) => (
                  <div key={group.titleKey}>
                    <h3 className="text-[clamp(14px,0.88vw,17px)] font-medium tracking-[0.04em] text-white/88">
                      {t.footer[group.titleKey]}
                    </h3>
                    <div className="mt-2 h-[2px] w-[22px] rounded-full bg-white/24" />

                    <div className="mt-[clamp(10px,0.85vw,16px)] space-y-[clamp(7px,0.58vw,11px)]">
                      {group.links.map((item) => (
                        <Link
                          key={item.labelKey}
                          href={item.href}
                          className="block text-[clamp(12px,0.75vw,14px)] font-light tracking-[0.02em] text-white/46 transition hover:text-white/82"
                        >
                          {t.footer.links[item.labelKey]}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="justify-self-start xl:justify-self-end">
                <h3 className="text-[clamp(14px,0.88vw,17px)] font-medium tracking-[0.04em] text-white/88">
                  {t.footer.follow}
                </h3>
                <div className="mt-2 h-[2px] w-[22px] rounded-full bg-white/24" />

                <div className="mt-[clamp(12px,1vw,18px)] flex items-center gap-3">
                  {[
                    { icon: MessageSquare, label: t.footer.social.wechat },
                    { icon: Tv, label: t.footer.social.video },
                    { icon: Music2, label: t.footer.social.shortVideo },
                    { icon: Play, label: t.footer.social.platform },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.label}
                        type="button"
                        aria-label={item.label}
                        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.02] text-white/64 transition hover:bg-white/[0.05] hover:text-white/88"
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/contact"
                  className="mt-[clamp(14px,1.1vw,22px)] inline-flex h-[40px] min-w-[142px] items-center justify-center gap-2 rounded-[10px] border border-white/12 bg-white/[0.015] px-5 text-[13px] font-light text-white/76 transition hover:bg-white/[0.05] hover:text-white"
                >
                  <MessageCircle className="h-[17px] w-[17px]" strokeWidth={1.9} />
                  {t.footer.contact}
                </Link>
              </div>
            </div>

            <div className="mt-[clamp(18px,1.7vw,30px)] h-px w-full bg-white/10" />

            <div className="flex flex-col gap-3 pt-[clamp(11px,1vw,18px)] md:flex-row md:items-center md:justify-between">
              <p className="text-[clamp(11px,0.68vw,13px)] font-light tracking-[0.02em] text-white/36">
                {t.footer.copyright}
              </p>

              <div className="flex items-center gap-3 text-[clamp(11px,0.68vw,13px)] font-light tracking-[0.02em]">
                <button
                  type="button"
                  onClick={() => onLanguageChange("zh-CN")}
                  className={`transition ${
                    locale === "zh-CN"
                      ? "text-white/78"
                      : "text-white/36 hover:text-white/72"
                  }`}
                >
                  {t.footer.languageZh}
                </button>
                <span className="text-white/24">/</span>
                <button
                  type="button"
                  onClick={() => onLanguageChange("en-US")}
                  className={`transition ${
                    locale === "en-US"
                      ? "text-white/78"
                      : "text-white/36 hover:text-white/72"
                  }`}
                >
                  {t.footer.languageEn}
                </button>
                <span className="text-white/24">/</span>
                <button
                  type="button"
                  onClick={() => onLanguageChange("ug-CN")}
                  className={`transition ${
                    locale === "ug-CN"
                      ? "text-white/78"
                      : "text-white/36 hover:text-white/72"
                  }`}
                >
                  {t.footer.languageUg}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isLocaleReady, setIsLocaleReady] = useState(false);

  const t = messages[locale];

  useEffect(() => {
    const savedLocale = localStorage.getItem("site-locale") as Locale | null;

    if (savedLocale && savedLocale in messages) {
      setLocale(savedLocale);
    }

    setIsLocaleReady(true);
  }, []);

  function handleLanguageChange(nextLocale: Locale) {
    setLocale(nextLocale);
    setLanguageOpen(false);

    if (typeof window !== "undefined") {
      localStorage.setItem("site-locale", nextLocale);
    }
  }

  if (!isLocaleReady) {
    return <main className="min-h-screen bg-black" />;
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/bg9.png"
            alt="首页背景图"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/18" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/26 via-black/10 to-black/10" />
        </div>

        <header className="absolute inset-x-0 top-0 z-30">
          <div className="mx-auto max-w-[1680px] px-8 pt-[30px] lg:px-12">
            <div className="flex h-[42px] items-center justify-between">
              <Link href="/" className="inline-flex items-center" aria-label="首页">
                <Image
                  src="/logo13.png"
                  alt="泡泡小车 Logo"
                  width={520}
                  height={120}
                  priority
                  className="h-auto w-[126px] object-contain lg:w-[156px]"
                />
              </Link>

              <nav className="hidden xl:flex">
                <div className="flex items-center gap-9">
                  {navItems.map((item) => {
                    if ("children" in item && item.children) {
                      return (
                        <div key={item.labelKey} className="group relative">
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium text-white/92 transition hover:text-white"
                          >
                            {t.nav[item.labelKey]}
                            <ChevronDown className="h-4 w-4" />
                          </Link>

                          <div className="invisible absolute left-1/2 top-[28px] z-40 w-[176px] -translate-x-1/2 rounded-[18px] border border-white/10 bg-black/58 p-2.5 opacity-0 shadow-[0_18px_50px_rgba(0,0,0,0.30)] backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:top-[36px] group-hover:opacity-100">
                            {item.children.map((child) => (
                              <Link
                                key={child.labelKey}
                                href={child.href}
                                className="flex h-11 items-center justify-center rounded-[12px] whitespace-nowrap text-[15px] font-medium text-white/86 transition duration-200 hover:bg-white/10 hover:text-white"
                              >
                                {t.nav[child.labelKey]}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.labelKey}
                        href={item.href}
                        className="whitespace-nowrap text-[15px] font-medium text-white/92 transition hover:text-white"
                      >
                        {t.nav[item.labelKey]}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              <div className="hidden items-center gap-2 xl:flex">
                <button
                  type="button"
                  aria-label="搜索"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/88 transition hover:bg-white/10 hover:text-white"
                >
                  <Search className="h-[17px] w-[17px]" />
                </button>

                <div className="group relative">
                  <button
                    type="button"
                    aria-label="账户"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/88 transition hover:bg-white/10 hover:text-white"
                  >
                    <User className="h-[17px] w-[17px]" />
                  </button>

                  <div className="invisible absolute right-0 top-[28px] z-40 w-[146px] rounded-[18px] border border-white/10 bg-black/58 p-2.5 opacity-0 shadow-[0_18px_50px_rgba(0,0,0,0.30)] backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:top-[36px] group-hover:opacity-100">
                    <Link
                      href="/login"
                      className="flex h-11 items-center justify-center rounded-[12px] whitespace-nowrap text-[15px] font-medium text-white/86 transition duration-200 hover:bg-white/10 hover:text-white"
                    >
                      {t.nav.login}
                    </Link>
                    <Link
                      href="/register"
                      className="flex h-11 items-center justify-center rounded-[12px] whitespace-nowrap text-[15px] font-medium text-white/86 transition duration-200 hover:bg-white/10 hover:text-white"
                    >
                      {t.nav.register}
                    </Link>
                  </div>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    aria-label="语言切换"
                    onClick={() => setLanguageOpen((prev) => !prev)}
                    className="inline-flex h-9 min-w-[138px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/10 px-4 text-[14px] font-medium text-white/92 backdrop-blur-md transition hover:bg-white/14 hover:text-white"
                  >
                    <Globe className="h-[15px] w-[15px] shrink-0" />
                    <span className="whitespace-nowrap">{t.language.current}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition ${
                        languageOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {languageOpen && (
                    <div className="absolute right-0 top-[44px] z-50 w-[166px] overflow-hidden rounded-[16px] border border-white/10 bg-black/70 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.30)] backdrop-blur-xl">
                      {languages.map((language) => {
                        const isActive = locale === language.code;

                        return (
                          <button
                            key={language.code}
                            type="button"
                            onClick={() => handleLanguageChange(language.code)}
                            className={`flex h-10 w-full items-center justify-between rounded-[12px] px-3 text-left text-[14px] transition ${
                              isActive
                                ? "bg-white/12 text-white"
                                : "text-white/72 hover:bg-white/8 hover:text-white"
                            }`}
                          >
                            <span>{language.label}</span>
                            {isActive && <span className="text-[#58bfff]">●</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="relative z-20 mx-auto flex min-h-screen max-w-[1680px] items-center px-8 pb-20 lg:px-12">
          <div className="max-w-[980px]" dir={locale === "ug-CN" ? "rtl" : "ltr"}>
            <h1 className="text-[34px] font-semibold leading-[1.12] text-white md:text-[52px] lg:text-[72px]">
              {t.hero.title}
            </h1>

            <p className="mt-8 max-w-[980px] text-[18px] leading-[1.75] text-white/82 md:text-[24px] lg:text-[34px]">
              {t.hero.subtitle}
            </p>

            <div className="mt-14 flex flex-wrap items-center gap-4">
              <Link
                href="/agent"
                className="inline-flex h-[72px] min-w-[282px] items-center justify-center rounded-full border border-white/28 bg-white/8 px-10 text-[22px] font-medium text-white backdrop-blur-sm transition hover:bg-white/14"
              >
                {t.hero.enter}
                <span className="ml-4 text-[30px] leading-none">›</span>
              </Link>

              <div className="inline-flex h-[50px] items-center gap-3 rounded-full border border-white/10 bg-black/18 px-5 text-[14px] text-white/78 shadow-[0_8px_24px_rgba(0,0,0,0.16)] backdrop-blur-md md:text-[15px]">
                <span className="inline-flex h-7 items-center rounded-full border border-white/10 bg-white/8 px-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white/72">
                  {t.hero.demo}
                </span>
                <span className="leading-none">{t.hero.demoText}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-[#dfe8f0]">
        <Image
          src="/se_bg16.png"
          alt="智能移动小车产品展示"
          width={3840}
          height={1080}
          priority
          sizes="100vw"
          className="block h-auto w-full select-none"
        />

        <div className="absolute left-0 right-0 top-[9%] z-20 text-center">
          <div className="mx-auto flex items-center justify-center gap-4 text-[#1682ff]">
            <span className="h-px w-[44px] bg-[#1682ff]/75" />
            <span className="text-[clamp(13px,0.86vw,17px)] font-semibold tracking-[0.08em] text-[#1682ff]">
              {t.product.label}
            </span>
            <span className="h-px w-[44px] bg-[#1682ff]/75" />
          </div>

          <div className="mt-[0.75vw] flex w-full items-center justify-center">
            <div className="relative inline-block">
              <h2 className="text-center text-[clamp(34px,3.1vw,62px)] font-semibold leading-none tracking-[-0.02em] text-[#111827]">
                {t.product.title}
              </h2>

              <Link
                href="/store"
                className="group absolute left-full top-1/2 ml-[2.2vw] inline-flex h-[clamp(34px,2.2vw,42px)] min-w-[clamp(116px,7vw,146px)] -translate-y-1/2 items-center justify-center rounded-full bg-[#1677ff] px-6 text-[clamp(13px,0.82vw,16px)] font-medium text-white shadow-[0_10px_28px_rgba(22,119,255,0.28)] transition duration-300 hover:-translate-y-[calc(50%+2px)] hover:bg-[#005eea] hover:shadow-[0_16px_36px_rgba(22,119,255,0.36)]"
              >
                {t.common.learnMore}
                <span className="ml-2 text-[1.15em] leading-none transition duration-300 group-hover:translate-x-1">
                  ›
                </span>
              </Link>
            </div>
          </div>
        </div>

        {productFeatures.map((item) => (
          <ProductFeatureItem
            key={item.key}
            icon={item.icon}
            title={t.product.features[item.key].title}
            desc={t.product.features[item.key].desc}
            className={item.className}
          />
        ))}
      </section>

      <CourseSection t={t} />

      <FourthSection t={t} />

      <FooterSection locale={locale} t={t} onLanguageChange={handleLanguageChange} />
    </main>
  );
}