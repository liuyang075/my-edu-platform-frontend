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
  ShoppingCart,
  Upload,
  X,
  Store,
  Flame,
  Tag,
  Sparkles,
  ShieldCheck,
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

type ProductCard = {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  color: string;
};

export default function StorePage() {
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

  const handleLogout = () => {
    closeLoginTip();
    clearStoredUser();
    setUser(null);
    setMenuOpen(false);
    window.location.href = "/";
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

  const productCards: ProductCard[] = [
    {
      title: "热门推荐",
      desc: "展示平台当前最受欢迎的学习资源、开发套件与配套商品。",
      icon: Flame,
      color: "from-[rgb(255,152,0)] to-[rgb(255,183,77)]",
    },
    {
      title: "限时优惠",
      desc: "承接活动商品、限时折扣、节日促销与组合购买入口。",
      icon: Tag,
      color: "from-[rgb(76,208,225)] to-[rgb(123,231,244)]",
    },
    {
      title: "精选内容",
      desc: "把课程资料、项目套件、专题资源打包成更清晰的内容分区。",
      icon: Sparkles,
      color: "from-[rgb(100,181,246)] to-[rgb(144,202,249)]",
    },
    {
      title: "服务保障",
      desc: "后续可扩展订单、售后、权益说明与购买须知等内容。",
      icon: ShieldCheck,
      color: "from-[rgb(129,199,132)] to-[rgb(174,213,129)]",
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
                    {user.avatar ? (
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

      <section className="mx-auto max-w-7xl px-8 pt-8">
        <div className="overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,rgb(255,244,230)_0%,rgb(255,250,244)_48%,rgb(255,238,214)_100%)] px-8 py-16 shadow-sm ring-1 ring-[rgba(255,152,0,0.08)]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-semibold text-[rgb(255,152,0)] ring-1 ring-[rgba(255,152,0,0.14)]">
              <Store className="h-4 w-4" />
              商店中心
            </div>

            <h1 className="mt-5 text-5xl font-extrabold tracking-tight text-slate-800">
              发现优质学习资源与精选商品
            </h1>

            <p className="mt-6 max-w-2xl text-[22px] leading-relaxed text-slate-600">
              商店页面用于承载课程配套内容、开发套件、专题资源与活动商品，
              整体风格与主页统一，但更突出展示与购买场景。
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="rounded-full bg-[rgb(255,152,0)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                去看课程
              </Link>
              <Link
                href="/community"
                className="rounded-full border border-[rgba(255,152,0,0.22)] bg-white/85 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                浏览社区
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_0.95fr]">
          <div className="rounded-[30px] bg-white px-7 py-7 shadow-sm ring-1 ring-slate-200/80">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgb(255,244,230)] text-[rgb(255,152,0)]">
                <Flame className="h-6 w-6" strokeWidth={2.2} />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800">
                  热门精选
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  可在这里放置你商店页最核心、最想展示的内容
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {productCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-[26px] border border-slate-200/70 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2.3} />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[30px] bg-white px-7 py-7 shadow-sm ring-1 ring-slate-200/80">
            <h2 className="text-2xl font-extrabold text-slate-800">
              商店说明
            </h2>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-[rgb(255,247,238)] px-5 py-4">
                <div className="text-sm font-semibold text-slate-800">
                  页面定位
                </div>
                <div className="mt-1 text-sm leading-7 text-slate-500">
                  这里是主页“商店”板块进入后的页面，可继续扩展商品列表、详情页与下单流程。
                </div>
              </div>

              <div className="rounded-2xl bg-[rgb(238,250,253)] px-5 py-4">
                <div className="text-sm font-semibold text-slate-800">
                  视觉风格
                </div>
                <div className="mt-1 text-sm leading-7 text-slate-500">
                  保留主页暖色系与轻量化网页感，不做死灰，不做过亮荧光色。
                </div>
              </div>

              <div className="rounded-2xl bg-[rgb(240,247,255)] px-5 py-4">
                <div className="text-sm font-semibold text-slate-800">
                  后续扩展
                </div>
                <div className="mt-1 text-sm leading-7 text-slate-500">
                  你后面可以继续接商品卡片、筛选分类、价格标签、购物车和订单模块。
                </div>
              </div>
            </div>

            {!user ? (
              <div className="mt-6 rounded-[24px] bg-[linear-gradient(135deg,rgb(255,152,0),rgb(255,183,77))] px-5 py-5 text-white">
                <div className="text-lg font-bold">登录后体验更多功能</div>
                <p className="mt-2 text-sm leading-7 text-white/90">
                  登录后可进一步接入收藏、下单、购买记录与个人权益功能。
                </p>
                <Link
                  href="/login"
                  className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[rgb(255,152,0)] transition hover:opacity-90"
                >
                  立即登录
                </Link>
              </div>
            ) : (
              <div className="mt-6 rounded-[24px] bg-[linear-gradient(135deg,rgb(255,244,230),rgb(255,249,240))] px-5 py-5 ring-1 ring-[rgba(255,152,0,0.12)]">
                <div className="text-lg font-bold text-slate-800">欢迎回来</div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  当前已登录，后续这里可以接入你的购物车、订单与会员权益。
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 pt-10 pb-16">
        <div className="rounded-[32px] bg-[linear-gradient(135deg,rgb(255,250,244)_0%,rgb(255,255,255)_50%,rgb(245,249,255)_100%)] px-8 py-10 shadow-sm ring-1 ring-slate-200/70">
          <h2 className="text-center text-[38px] font-extrabold text-slate-800">
            商店功能展示区
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-8 text-slate-500">
            这一块后续可以替换成真正的商品列表、专题活动横幅、分类筛选和推荐位，
            目前先用统一风格的展示区把整体网页结构搭起来。
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[26px] bg-white px-6 py-6 shadow-sm ring-1 ring-slate-200/80">
              <div className="text-base font-bold text-slate-800">课程配套商品</div>
              <div className="mt-2 text-sm leading-7 text-slate-500">
                例如开发板、智能小车、实验材料、学习工具包等。
              </div>
            </div>

            <div className="rounded-[26px] bg-white px-6 py-6 shadow-sm ring-1 ring-slate-200/80">
              <div className="text-base font-bold text-slate-800">专题资源包</div>
              <div className="mt-2 text-sm leading-7 text-slate-500">
                可用于承接课程资料、代码模板、案例合集与项目资源下载。
              </div>
            </div>

            <div className="rounded-[26px] bg-white px-6 py-6 shadow-sm ring-1 ring-slate-200/80">
              <div className="text-base font-bold text-slate-800">活动推荐位</div>
              <div className="mt-2 text-sm leading-7 text-slate-500">
                可用于限时活动、促销入口、节日专题与平台精选推荐。
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}