"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Globe,
  Search,
  User,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "控制平台", href: "/agent" },
  { label: "产品中心", href: "/store" },
  { label: "线上课程", href: "/courses" },
  {
    label: "学习社区",
    href: "/community",
    children: [
      { label: "论坛", href: "/community/forum" },
      { label: "作品展示", href: "/community/showcase" },
      { label: "活动竞赛", href: "/community/activities" },
    ],
  },
  { label: "软件下载", href: "/downloads" },
  { label: "关于我们", href: "/about" },
];

export default function HomePage() {
  const [communityOpen, setCommunityOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative min-h-screen overflow-hidden">
        {/* 背景图 */}
        <div className="absolute inset-0">
          <Image
            src="/bg6.png"
            alt="首页背景图"
            fill
            priority
            sizes="100vw"
            unoptimized
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/18" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/48 via-black/18 to-black/8" />
        </div>

        {/* 顶部导航 */}
        <header className="relative z-30">
          <div className="mx-auto flex h-28 max-w-[1680px] items-center px-8 lg:px-12">
            {/* 左侧 Logo */}
            <div className="flex w-[250px] shrink-0 items-center">
              <Link
                href="/"
                className="inline-flex items-center"
                aria-label="返回首页"
              >
                <Image
                  src="/logo7.png"
                  alt="CodeLearn Logo"
                  width={520}
                  height={110}
                  priority
                  className="h-auto w-[185px] object-contain lg:w-[215px]"
                />
              </Link>
            </div>

            {/* 中间导航 */}
            <nav className="hidden flex-1 items-center justify-center gap-9 xl:flex">
              {navItems.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setCommunityOpen(true)}
                      onMouseLeave={() => setCommunityOpen(false)}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center gap-1.5 text-[15px] font-medium text-white/90 transition hover:text-white"
                      >
                        {item.label}
                        <ChevronDown className="h-4 w-4" />
                      </Link>

                      {communityOpen && (
                        <div className="absolute left-1/2 top-full mt-4 w-44 -translate-x-1/2 rounded-2xl border border-white/10 bg-black/48 p-2 shadow-[0_16px_60px_rgba(0,0,0,0.30)] backdrop-blur-xl">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block rounded-xl px-4 py-2.5 text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[15px] font-medium text-white/90 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* 右侧功能区 */}
            <div className="hidden w-[290px] shrink-0 items-center justify-end gap-5 xl:flex">
              <button
                type="button"
                aria-label="搜索"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/88 transition hover:bg-white/10 hover:text-white"
              >
                <Search className="h-[18px] w-[18px]" />
              </button>

              {/* 账户 */}
              <div
                className="relative"
                onMouseEnter={() => setAccountOpen(true)}
                onMouseLeave={() => setAccountOpen(false)}
              >
                <button
                  type="button"
                  aria-label="账户"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/88 transition hover:bg-white/10 hover:text-white"
                >
                  <User className="h-[18px] w-[18px]" />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 top-full mt-4 w-36 rounded-2xl border border-white/10 bg-black/48 p-2 shadow-[0_16px_60px_rgba(0,0,0,0.30)] backdrop-blur-xl">
                    <Link
                      href="/login"
                      className="block rounded-xl px-4 py-2.5 text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                    >
                      登录
                    </Link>
                    <Link
                      href="/register"
                      className="block rounded-xl px-4 py-2.5 text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                    >
                      注册
                    </Link>
                  </div>
                )}
              </div>

              {/* 语言切换 */}
              <div
                className="relative"
                onMouseEnter={() => setLangOpen(true)}
                onMouseLeave={() => setLangOpen(false)}
              >
                <button
                  type="button"
                  aria-label="语言切换"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-[14px] font-medium text-white/90 backdrop-blur-md transition hover:bg-white/10 hover:text-white"
                >
                  <Globe className="h-[16px] w-[16px]" />
                  <span>中文大陆</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {langOpen && (
                  <div className="absolute right-0 top-full mt-4 w-40 rounded-2xl border border-white/10 bg-black/48 p-2 shadow-[0_16px_60px_rgba(0,0,0,0.30)] backdrop-blur-xl">
                    <button
                      type="button"
                      className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                    >
                      中文大陆
                    </button>
                    <button
                      type="button"
                      className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                    >
                      English
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* 第一屏主体内容 */}
        <div className="relative z-20 mx-auto flex min-h-[calc(100vh-112px)] max-w-[1680px] items-center px-8 pb-20 lg:px-12">
          <div className="max-w-[760px] pt-4">
            <h1 className="text-[34px] font-semibold leading-[1.18] text-white md:text-[48px] lg:text-[62px]">
              智能小车教育与开发平台
            </h1>

            <p className="mt-6 max-w-[980px] text-[17px] leading-[1.75] text-white/80 md:text-[22px] lg:text-[28px]">
              AI编程实验｜小车控制｜课程商城｜项目实战
            </p>

            <div className="mt-12">
              <Link
                href="/agent"
                className="inline-flex h-[66px] min-w-[220px] items-center justify-center rounded-full border border-white/28 bg-white/6 px-10 text-[22px] font-medium text-white backdrop-blur-sm transition hover:bg-white/12"
              >
                进入控制平台
                <span className="ml-4 text-[28px] leading-none">›</span>
              </Link>

              <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/12 bg-black/18 px-4 py-2.5 text-sm text-white/78 shadow-[0_8px_24px_rgba(0,0,0,0.16)] backdrop-blur-md">
                <span className="inline-flex h-5 items-center rounded-full border border-white/10 bg-white/8 px-2 text-[11px] font-medium tracking-[0.12em] text-white/72 uppercase">
                  Demo
                </span>
                <span className="leading-none">
                  当前为平台演示版本，部分功能仍在开发与完善中。
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}