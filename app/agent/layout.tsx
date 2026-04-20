"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Blocks,
  Bot,
  BrainCircuit,
  Cable,
  ChevronRight,
  Command,
  Cpu,
  Gauge,
  Map,
  Radar,
  Settings,
  Shield,
  SquareTerminal,
  ToyBrick,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";

type AgentLayoutProps = {
  children: ReactNode;
};

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
};

const navItems: NavItem[] = [
  {
    label: "总览",
    href: "/agent",
    icon: Gauge,
    desc: "平台状态与快捷入口",
  },
  {
    label: "连接中心",
    href: "/agent/connection",
    icon: Cable,
    desc: "设备接入与链路状态",
  },
  {
    label: "基础控制",
    href: "/agent/console",
    icon: Command,
    desc: "方向控制与运动参数",
  },
  {
    label: "感知中心",
    href: "/agent/perception",
    icon: Radar,
    desc: "摄像头与雷达数据",
  },
  {
    label: "地图定位",
    href: "/agent/mapping",
    icon: Map,
    desc: "SLAM 与定位导航",
  },
  {
    label: "智能体",
    href: "/agent/intelligence",
    icon: Bot,
    desc: "大模型理解与执行",
  },
  {
    label: "Skills",
    href: "/agent/skills",
    icon: ToyBrick,
    desc: "能力插件与技能编排",
  },
  {
    label: "多机协同",
    href: "/agent/collaboration",
    icon: Workflow,
    desc: "多设备任务协作",
  },
  {
    label: "任务中心",
    href: "/agent/tasks",
    icon: Blocks,
    desc: "任务模板与执行记录",
  },
  {
    label: "开发者",
    href: "/agent/developer",
    icon: SquareTerminal,
    desc: "接口、脚本与扩展开发",
  },
  {
    label: "系统设置",
    href: "/agent/settings",
    icon: Settings,
    desc: "平台参数与服务配置",
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/agent") return pathname === "/agent";
  return pathname.startsWith(href);
}

export default function AgentLayout({ children }: AgentLayoutProps) {
  const pathname = usePathname();

  const currentNav =
    navItems.find((item) => isActive(pathname, item.href)) ?? navItems[0];

  return (
    <div className="min-h-screen bg-[#0b0f14] text-slate-100">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-[288px] shrink-0 border-r border-white/10 bg-[#11161f] xl:flex xl:flex-col">
          {/* Brand / Back */}
          <div className="border-b border-white/10 px-5 pb-4 pt-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-[#4da3ff]/40 hover:bg-[#4da3ff]/10 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" />
              <span>返回首页</span>
            </Link>

            <div className="mt-5 flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#4da3ff]/25 bg-[#4da3ff]/10 shadow-[0_0_24px_rgba(77,163,255,0.12)]">
                <BrainCircuit className="h-6 w-6 text-[#7cc4ff]" />
              </div>
              <div className="min-w-0">
                <div className="text-[18px] font-semibold tracking-wide text-white">
                  智能体平台
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Agent Vehicle Control Platform
                </p>
              </div>
            </div>
          </div>

          {/* Device summary */}
          <div className="border-b border-white/10 px-5 py-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Current Device
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    Rover-A01
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  在线
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-400">
                <div className="rounded-xl border border-white/8 bg-black/20 px-3 py-2">
                  <div>连接方式</div>
                  <div className="mt-1 text-sm text-slate-200">Wi-Fi / ROS</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-black/20 px-3 py-2">
                  <div>控制模式</div>
                  <div className="mt-1 text-sm text-slate-200">Manual</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-black/20 px-3 py-2">
                  <div>摄像头</div>
                  <div className="mt-1 text-sm text-slate-200">2 路在线</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-black/20 px-3 py-2">
                  <div>雷达</div>
                  <div className="mt-1 text-sm text-slate-200">运行正常</div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-3 py-4">
            <div className="mb-3 px-2 text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Platform Modules
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-2xl border px-3 py-3 transition ${
                      active
                        ? "border-[#4da3ff]/35 bg-[#4da3ff]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_0_1px_rgba(77,163,255,0.08)]"
                        : "border-transparent bg-transparent hover:border-white/10 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        active
                          ? "border-[#4da3ff]/25 bg-[#4da3ff]/12 text-[#7cc4ff]"
                          : "border-white/10 bg-white/[0.03] text-slate-400 group-hover:text-slate-200"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`truncate text-sm font-medium ${
                          active ? "text-white" : "text-slate-200"
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-slate-500">
                        {item.desc}
                      </div>
                    </div>

                    <ChevronRight
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#7cc4ff]" : "text-slate-600"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 px-4 py-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <Shield className="h-4 w-4 text-emerald-400" />
                平台状态正常
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                当前静态原型阶段建议优先填充：
                连接中心、基础控制、感知中心、智能体。
              </p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-h-screen flex-1 flex-col">
          {/* Topbar */}
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0f141c]/90 backdrop-blur-md">
            <div className="flex h-[76px] items-center justify-between px-5 md:px-8">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] xl:hidden">
                    <Cpu className="h-5 w-5 text-[#7cc4ff]" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="truncate text-xl font-semibold tracking-wide text-white">
                      {currentNav.label}
                    </h1>
                    <p className="mt-1 truncate text-sm text-slate-400">
                      {currentNav.desc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300 transition hover:border-[#4da3ff]/35 hover:bg-[#4da3ff]/10 hover:text-white xl:hidden"
                >
                  <ArrowLeft className="h-4 w-4" />
                  返回首页
                </Link>

                <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-sm text-emerald-300 md:flex">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Device Online
                </div>

                <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300 md:block">
                  Rover-A01
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 bg-[radial-gradient(circle_at_top,rgba(77,163,255,0.08),transparent_28%),linear-gradient(180deg,#0b0f14_0%,#0d1219_100%)]">
            <div className="mx-auto w-full max-w-[1680px] px-4 py-5 md:px-6 md:py-6 xl:px-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}