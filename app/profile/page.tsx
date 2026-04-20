"use client";

import Link from "next/link";
import {
  ChangeEvent,
  MouseEvent as ReactMouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CircleUserRound,
  Code2,
  FileCode,
  GraduationCap,
  LogOut,
  MessagesSquare,
  MoreHorizontal,
  Phone,
  ShoppingCart,
  Upload,
  UserRound,
  X,
  ShieldCheck,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import {
  clearStoredUser,
  getStoredUser,
  setStoredUser,
  type UserInfo,
} from "@/utils/auth";

type NavItem = {
  title: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLoginTip, setShowLoginTip] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const tipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (tipTimerRef.current !== null) {
        window.clearTimeout(tipTimerRef.current);
      }
    };
  }, []);

  const closeLoginTip = () => {
    setShowLoginTip(false);
    if (tipTimerRef.current !== null) {
      window.clearTimeout(tipTimerRef.current);
      tipTimerRef.current = null;
    }
  };

  const openLoginTip = () => {
    setShowLoginTip(true);

    if (tipTimerRef.current !== null) {
      window.clearTimeout(tipTimerRef.current);
    }

    tipTimerRef.current = window.setTimeout(() => {
      setShowLoginTip(false);
      tipTimerRef.current = null;
    }, 3500);
  };

  const displayName = useMemo(() => {
    return user?.username?.trim() || user?.phone?.trim() || "用户";
  }, [user]);

  const userInitial = useMemo(() => {
    if (!displayName) return "用";
    return displayName.charAt(0).toUpperCase();
  }, [displayName]);

  const navItems: NavItem[] = [
    {
      title: "编程学习",
      icon: Code2,
      href: "/coding",
    },
    {
      title: "课程中心",
      icon: GraduationCap,
      href: "/courses",
    },
    {
      title: "商店",
      icon: ShoppingCart,
      href: "/store",
    },
    {
      title: "学习社区",
      icon: MessagesSquare,
      href: "/community",
    },
    {
      title: "代码提交",
      icon: FileCode,
      href: "/submission",
    },
    {
      title: "个人中心",
      icon: CircleUserRound,
      href: "/profile",
    },
  ];

  const handleToggleMenu = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    closeLoginTip();
    setMenuOpen((prev) => !prev);
  };

  const handleFeatureClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    item: { href: string }
  ) => {
    closeLoginTip();

    if (item.href === "/coding" && !user) {
      e.preventDefault();
      openLoginTip();
    }
  };

  const isActiveNav = (href: string) => {
    if (pathname === "/") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogoClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    closeLoginTip();

    if (pathname === "/") {
      e.preventDefault();
      router.refresh();
      window.location.reload();
    }
  };

  const handleOpenFilePicker = () => {
    closeLoginTip();
    fileInputRef.current?.click();
    setMenuOpen(false);
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (!file.type.startsWith("image/")) {
      alert("请上传图片文件");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const avatar = reader.result as string;
      const updatedUser = { ...user, avatar };
      setStoredUser(updatedUser);
      setUser(updatedUser);
    };
    reader.readAsDataURL(file);

    e.target.value = "";
  };

  const handleLogout = () => {
    clearStoredUser();
    setUser(null);
    setMenuOpen(false);
    window.location.href = "/";
  };

  return (
    <main
      className="min-h-screen bg-[#f5f6f8] text-slate-800"
      onClickCapture={() => {
        if (showLoginTip) {
          closeLoginTip();
        }
      }}
    >
      {showLoginTip ? (
        <div className="pointer-events-none fixed right-6 top-24 z-50">
          <div className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-amber-200 bg-white px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
            <div className="mt-0.5 h-2.5 w-2.5 rounded-full bg-[rgb(255,152,0)]" />
            <div className="pr-2">
              <div className="text-sm font-semibold text-slate-800">
                需要先登录
              </div>
              <div className="mt-1 text-sm text-slate-500">
                请先登录后再进入编程学习页面。
              </div>
              <div className="mt-3">
                <Link
                  href="/login"
                  onClick={closeLoginTip}
                  className="inline-flex items-center rounded-full bg-[rgb(255,152,0)] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
                >
                  去登录
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={closeLoginTip}
              className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label="关闭提示"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}

      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-8">
          <div className="flex min-w-0 items-center gap-8">
            <Link
              href="/"
              onClick={handleLogoClick}
              className="shrink-0 leading-none"
            >
              <div className="select-none text-[34px] font-extrabold tracking-tight">
                <span className="text-slate-800">Code</span>
                <span className="text-[rgb(255,152,0)]">Learn</span>
              </div>
            </Link>

            <nav className="hidden items-center gap-1.5 lg:flex">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActiveNav(item.href);

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={(e) => handleFeatureClick(e, item)}
                    className={`group inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[15px] font-medium transition ${
                      active
                        ? "bg-orange-50 text-[rgb(255,152,0)]"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <Icon
                      className={`h-[17px] w-[17px] transition ${
                        active
                          ? "text-[rgb(255,152,0)]"
                          : "text-slate-500 group-hover:text-slate-700"
                      }`}
                      strokeWidth={2.2}
                    />
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />

          {!user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/register"
                onClick={closeLoginTip}
                className="rounded-full bg-[rgb(255,152,0)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                注册
              </Link>

              <Link
                href="/login"
                onClick={closeLoginTip}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                登录
              </Link>
            </div>
          ) : (
            <div className="relative shrink-0" ref={menuRef}>
              <div className="flex items-center rounded-full px-1 py-1">
                <button
                  type="button"
                  onClick={() => {
                    closeLoginTip();
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-3 rounded-full px-2 py-1"
                >
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[linear-gradient(135deg,rgb(255,152,0),rgb(255,183,77))]">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt="用户头像"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm font-bold text-white">
                        {userInitial}
                      </div>
                    )}
                  </div>

                  <div className="max-w-[110px] text-left">
                    <div className="truncate text-[16px] font-semibold text-slate-700">
                      {displayName}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleToggleMenu}
                  className="ml-3 rounded-full p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
                  aria-label="打开设置菜单"
                >
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>

              {menuOpen ? (
                <div className="absolute right-0 top-[60px] z-20 w-48 rounded-3xl bg-white p-2 shadow-[0_18px_40px_rgba(15,23,42,0.12)] ring-1 ring-slate-200">
                  <button
                    type="button"
                    onClick={handleOpenFilePicker}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <Upload className="h-4 w-4" />
                    上传头像
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <LogOut className="h-4 w-4" />
                    退出登录
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-8 pt-8 pb-16">
        {!user ? (
          <section className="rounded-[32px] bg-white px-8 py-14 text-center shadow-[0_16px_40px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
              <UserRound className="h-10 w-10 text-slate-400" />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
              请先登录
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500">
              当前尚未检测到登录信息，请先登录后再查看个人中心内容。
            </p>

            <div className="mt-8 flex items-center justify-center gap-4">
              <Link
                href="/login"
                className="rounded-full bg-[rgb(255,152,0)] px-7 py-3 text-base font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                去登录
              </Link>
              <Link
                href="/"
                className="rounded-full border border-slate-200 px-7 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                返回首页
              </Link>
            </div>
          </section>
        ) : (
          <>
            <section className="overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,rgb(255,244,230)_0%,rgb(255,250,244)_42%,rgb(236,247,255)_100%)] px-8 py-10 shadow-sm ring-1 ring-[rgba(255,152,0,0.08)]">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-5">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-[linear-gradient(135deg,rgb(255,152,0),rgb(255,183,77))] shadow-sm">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt="用户头像"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-white">
                        {userInitial}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-sm font-semibold text-[rgb(255,152,0)] ring-1 ring-[rgba(255,152,0,0.14)]">
                      <BadgeCheck className="h-4 w-4" />
                      个人中心
                    </div>

                    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
                      {displayName}
                    </h2>
                    <p className="mt-2 text-base text-slate-600">
                      欢迎回来，继续你的学习之旅
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleOpenFilePicker}
                    className="inline-flex items-center gap-2 rounded-full bg-[rgb(255,152,0)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                  >
                    <Upload className="h-4 w-4" />
                    上传头像
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                  >
                    <LogOut className="h-4 w-4" />
                    退出登录
                  </button>
                </div>
              </div>
            </section>

            <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-[rgba(255,152,0,0.12)] p-3">
                    <UserRound className="h-5 w-5 text-[rgb(255,152,0)]" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">用户名</div>
                    <div className="mt-1 text-xl font-bold text-slate-900">
                      {user.username || "未设置"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-[rgba(100,181,246,0.14)] p-3">
                    <Phone className="h-5 w-5 text-[rgb(100,181,246)]" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">手机号</div>
                    <div className="mt-1 text-xl font-bold text-slate-900">
                      {user.phone || "未绑定"}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-[rgba(255,152,0,0.10)] p-3">
                    <ShieldCheck className="h-5 w-5 text-[rgb(255,152,0)]" />
                  </div>
                  <div className="text-lg font-bold text-slate-900">账号安全</div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  当前支持基础登录态识别与账号展示，后续可继续接入密码修改、绑定管理与安全提醒。
                </p>
              </div>

              <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-[rgba(100,181,246,0.14)] p-3">
                    <Sparkles className="h-5 w-5 text-[rgb(100,181,246)]" />
                  </div>
                  <div className="text-lg font-bold text-slate-900">学习状态</div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  后续这里可以扩展学习进度、课程收藏、练习记录与成长轨迹等个人数据展示。
                </p>
              </div>

              <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-[rgba(129,199,132,0.16)] p-3">
                    <CircleUserRound className="h-5 w-5 text-[rgb(76,175,80)]" />
                  </div>
                  <div className="text-lg font-bold text-slate-900">个人服务</div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  你后面可以继续把订单、社区互动、资料下载、系统通知等入口放进个人中心。
                </p>
              </div>
            </section>

            <section className="mt-8 rounded-[28px] bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70">
              <h3 className="text-xl font-bold text-slate-900">账号说明</h3>
              <p className="mt-4 text-base leading-8 text-slate-500">
                当前个人中心为基础版本，已支持头像展示、上传头像、查看用户名和手机号以及退出登录。
                后续你可以继续在这里扩展修改密码、学习记录、课程收藏、社区互动记录、订单信息等功能。
              </p>
            </section>
          </>
        )}
      </section>
    </main>
  );
}