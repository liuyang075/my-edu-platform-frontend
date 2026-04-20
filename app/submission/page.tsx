"use client";

import Link from "next/link";
import {
  FormEvent,
  MouseEvent as ReactMouseEvent,
  UIEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CircleUserRound,
  Code2,
  FileCode2,
  GraduationCap,
  LogIn,
  MessagesSquare,
  Play,
  SendHorizonal,
  ShoppingCart,
} from "lucide-react";
import { getStoredUser, type UserInfo } from "@/utils/auth";

type NavItem = {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  active?: boolean;
};

type LeftTab = "description" | "solution" | "records";

type RecordItem = {
  id: number;
  status: "通过" | "执行出错";
  date: string;
  runtime: string;
  memory: string;
  note: string;
};

const EDITOR_LINE_HEIGHT = 28;
const EDITOR_FONT_SIZE = 16;
const EDITOR_PADDING_TOP = 16;
const EDITOR_PADDING_X = 16;
const EDITOR_MIN_VISIBLE_LINES = 18;

export default function SubmissionPage() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [code, setCode] = useState(`class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            need = target - num
            if need in seen:
                return [seen[need], i]
            seen[num] = i
        return []`);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitType, setSubmitType] = useState<"success" | "info" | "">("");
  const [activeTab, setActiveTab] = useState<LeftTab>("description");
  const [leftWidth, setLeftWidth] = useState(49);
  const [isDragging, setIsDragging] = useState(false);
  const [activeLine, setActiveLine] = useState(1);
  const [editorScrollTop, setEditorScrollTop] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalWidth = rect.width;
      const pointerX = e.clientX - rect.left;

      const leftMinPx = 700;
      const rightMinPx = 760;

      const minPercent = (leftMinPx / totalWidth) * 100;
      const maxPercent = ((totalWidth - rightMinPx) / totalWidth) * 100;

      const next = (pointerX / totalWidth) * 100;
      const clamped = Math.min(maxPercent, Math.max(minPercent, next));

      setLeftWidth(clamped);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  useEffect(() => {
    const textarea = editorRef.current;
    if (!textarea) return;
    updateActiveLine(textarea);
  }, []);

  const displayName = useMemo(() => {
    return user?.username?.trim() || user?.phone?.trim() || "用户";
  }, [user]);

  const userInitial = useMemo(() => {
    if (!displayName) return "用";
    return displayName.charAt(0).toUpperCase();
  }, [displayName]);

  const navItems: NavItem[] = [
    { title: "编程学习", href: "/coding", icon: Code2 },
    { title: "课程中心", href: "/courses", icon: GraduationCap },
    { title: "商店", href: "/store", icon: ShoppingCart },
    { title: "学习社区", href: "/community", icon: MessagesSquare },
    { title: "代码提交", href: "/submission", icon: FileCode2, active: true },
    { title: "个人中心", href: "/profile", icon: CircleUserRound },
  ];

  const records: RecordItem[] = [
    { id: 9, status: "通过", date: "2025.09.16", runtime: "0 ms", memory: "12.8 MB", note: "" },
    { id: 8, status: "通过", date: "2025.09.16", runtime: "711 ms", memory: "13 MB", note: "用时: 17 m 59 s" },
    { id: 7, status: "执行出错", date: "2025.09.16", runtime: "N/A", memory: "N/A", note: "" },
    { id: 6, status: "执行出错", date: "2025.09.16", runtime: "N/A", memory: "N/A", note: "" },
    { id: 5, status: "执行出错", date: "2025.09.16", runtime: "N/A", memory: "N/A", note: "" },
    { id: 4, status: "通过", date: "2025.09.12", runtime: "0 ms", memory: "12.7 MB", note: "" },
    { id: 3, status: "通过", date: "2025.09.12", runtime: "1013 ms", memory: "13.5 MB", note: "用时: 39 m 47 s" },
    { id: 2, status: "通过", date: "2025.09.12", runtime: "2425 ms", memory: "13 MB", note: "" },
    { id: 1, status: "执行出错", date: "2025.09.12", runtime: "N/A", memory: "N/A", note: "" },
  ];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user) {
      setSubmitType("info");
      setSubmitMessage("请先登录后再提交代码。");
      return;
    }

    if (!code.trim()) {
      setSubmitType("info");
      setSubmitMessage("请输入代码内容后再提交。");
      return;
    }

    setSubmitType("success");
    setSubmitMessage("提交成功（演示版），后续这里可接入真实评测接口。");
  };

  const handleRun = () => {
    if (!code.trim()) {
      setSubmitType("info");
      setSubmitMessage("请输入代码后再运行。");
      return;
    }

    setSubmitType("success");
    setSubmitMessage("运行成功（演示版），后续这里可接入真实执行环境。");
  };

  const updateActiveLine = (textarea: HTMLTextAreaElement) => {
    const cursor = textarea.selectionStart ?? 0;
    const textBeforeCursor = textarea.value.slice(0, cursor);
    const line = textBeforeCursor.split("\n").length;
    setActiveLine(line);
  };

  const handleEditorChange = (value: string) => {
    setCode(value);
    requestAnimationFrame(() => {
      if (editorRef.current) updateActiveLine(editorRef.current);
    });
  };

  const handleEditorScroll = (e: UIEvent<HTMLTextAreaElement>) => {
    setEditorScrollTop(e.currentTarget.scrollTop);
  };

  const handleEditorClick = () => {
    if (editorRef.current) updateActiveLine(editorRef.current);
  };

  const handleEditorSelect = () => {
    if (editorRef.current) updateActiveLine(editorRef.current);
  };

  const handleEditorKeyUp = () => {
    if (editorRef.current) updateActiveLine(editorRef.current);
  };

  const actualLineCount = Math.max(code.split("\n").length, 1);
  const visualLineCount = Math.max(actualLineCount, EDITOR_MIN_VISIBLE_LINES);
  const lineNumbers = Array.from({ length: actualLineCount }, (_, i) => i + 1);

  return (
    <main className="h-screen overflow-hidden bg-[#f7f8fa] text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/96 backdrop-blur">
        <div className="mx-auto max-w-[1920px] px-5 md:px-7">
          <div className="flex h-20 items-center justify-between gap-6">
            <div className="flex min-w-0 items-center gap-8 overflow-hidden">
              <Link
                href="/"
                className="shrink-0 leading-none"
              >
                <div className="select-none text-[34px] font-extrabold tracking-tight">
                  <span className="text-slate-800">Code</span>
                  <span className="text-[rgb(255,152,0)]">Learn</span>
                </div>
              </Link>

              <nav className="hidden min-w-0 items-center gap-1.5 xl:flex">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className={`group inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[15px] font-medium transition ${
                        item.active
                          ? "bg-orange-50 text-[rgb(255,152,0)]"
                          : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon
                        className={`h-[17px] w-[17px] ${
                          item.active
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

            <div className="flex shrink-0 items-center gap-3">
              {!user ? (
                <>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
                    未登录
                  </span>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[rgb(255,152,0)] hover:text-[rgb(255,152,0)]"
                  >
                    <LogIn className="h-4 w-4" />
                    登录
                  </Link>
                </>
              ) : (
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2 transition hover:border-[rgba(255,152,0,0.30)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,152,0,0.14)] text-sm font-bold text-[rgb(255,152,0)]">
                    {userInitial}
                  </div>
                  <div className="max-w-[180px] truncate text-sm font-semibold text-slate-700">
                    {displayName}
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto h-[calc(100vh-80px)] max-w-[1920px] px-2 pb-2 pt-2 md:px-3">
        <div
          ref={containerRef}
          className="flex h-full overflow-hidden border border-slate-200 bg-white"
        >
          <div
            className="flex min-w-[700px] flex-col bg-white"
            style={{ width: `${leftWidth}%` }}
          >
            <div className="flex h-[62px] items-end border-b border-slate-200 px-4">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("description")}
                  className={`relative rounded-t-md px-4 py-3 text-sm font-semibold transition ${
                    activeTab === "description"
                      ? "bg-[#fafafa] text-slate-900"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  题目描述
                  {activeTab === "description" ? (
                    <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[rgb(255,152,0)]/80" />
                  ) : null}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("solution")}
                  className={`relative rounded-t-md px-4 py-3 text-sm font-semibold transition ${
                    activeTab === "solution"
                      ? "bg-[#fafafa] text-slate-900"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  题解
                  {activeTab === "solution" ? (
                    <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[rgb(255,152,0)]/80" />
                  ) : null}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("records")}
                  className={`relative rounded-t-md px-4 py-3 text-sm font-semibold transition ${
                    activeTab === "records"
                      ? "bg-[#fafafa] text-slate-900"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  提交记录
                  {activeTab === "records" ? (
                    <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[rgb(255,152,0)]/80" />
                  ) : null}
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
              {activeTab === "description" ? (
                <div className="max-w-none">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h1 className="text-[28px] font-bold tracking-tight text-slate-900">
                        两数之和
                      </h1>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[rgba(255,152,0,0.12)] px-3 py-1 text-xs font-semibold text-[rgb(255,152,0)]">
                          简单
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                          数组
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                          哈希表
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5 text-[15px] leading-8 text-slate-700">
                    <p>
                      给定一个整数数组{" "}
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[14px]">
                        nums
                      </code>{" "}
                      和一个整数目标值{" "}
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[14px]">
                        target
                      </code>
                      ，请你在该数组中找出和为目标值的那两个整数，并返回它们的数组下标。
                    </p>

                    <p>
                      你可以假设每种输入只会对应一个答案。但是，数组中同一个元素在答案里不能重复出现。
                    </p>

                    <p>你可以按任意顺序返回答案。</p>

                    <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5">
                      <div className="mb-2 text-sm font-bold text-slate-900">示例 1：</div>
                      <div className="space-y-1 font-mono text-[14px] leading-7 text-slate-700">
                        <div>输入：nums = [2,7,11,15], target = 9</div>
                        <div>输出：[0,1]</div>
                        <div>解释：因为 nums[0] + nums[1] == 9，返回 [0,1]。</div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5">
                      <div className="mb-2 text-sm font-bold text-slate-900">示例 2：</div>
                      <div className="space-y-1 font-mono text-[14px] leading-7 text-slate-700">
                        <div>输入：nums = [3,2,4], target = 6</div>
                        <div>输出：[1,2]</div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5">
                      <div className="mb-2 text-sm font-bold text-slate-900">示例 3：</div>
                      <div className="space-y-1 font-mono text-[14px] leading-7 text-slate-700">
                        <div>输入：nums = [3,3], target = 6</div>
                        <div>输出：[0,1]</div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/70 bg-[#f7f4ee] p-5">
                      <div className="mb-3 text-sm font-bold text-slate-900">提示：</div>
                      <ul className="list-disc space-y-1 pl-5 text-[14px] leading-7 text-slate-700">
                        <li>2 &lt;= nums.length &lt;= 10⁴</li>
                        <li>-10⁹ &lt;= nums[i] &lt;= 10⁹</li>
                        <li>-10⁹ &lt;= target &lt;= 10⁹</li>
                        <li>只会存在一个有效答案</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "solution" ? (
                <div className="space-y-5 text-[15px] leading-8 text-slate-700">
                  <h2 className="text-[24px] font-bold text-slate-900">题解解析</h2>

                  <p>
                    这道题最直接的思路是双重循环，枚举两个位置，判断它们的和是否等于目标值，
                    但时间复杂度是 O(n²)。
                  </p>

                  <p>
                    更优的方法是使用哈希表。我们一边遍历数组，一边记录已经访问过的数值和它对应的下标。
                    对于当前数字{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[14px]">
                      num
                    </code>
                    ，我们只需要检查{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[14px]">
                      target - num
                    </code>{" "}
                    是否已经在哈希表中出现过。
                  </p>

                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5">
                    <div className="mb-3 text-sm font-bold text-slate-900">核心步骤</div>
                    <ol className="list-decimal space-y-2 pl-5">
                      <li>创建哈希表，键为数字，值为下标。</li>
                      <li>遍历数组中的每个元素。</li>
                      <li>计算当前元素所需要的另一个值。</li>
                      <li>若该值已在哈希表中，直接返回两个下标。</li>
                      <li>否则把当前元素加入哈希表中。</li>
                    </ol>
                  </div>

                  <div className="rounded-2xl border border-slate-200/70 bg-[#f7f4ee] p-5">
                    <div className="mb-3 text-sm font-bold text-slate-900">复杂度分析</div>
                    <div className="space-y-1 text-[14px] leading-7">
                      <div>时间复杂度：O(n)</div>
                      <div>空间复杂度：O(n)</div>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "records" ? (
                <div>
                  <h2 className="mb-4 text-[24px] font-bold text-slate-900">提交记录</h2>

                  <div className="overflow-hidden rounded-2xl border border-slate-200/80">
                    <div className="grid grid-cols-[90px_120px_1fr_130px_130px_160px] bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-500">
                      <div>编号</div>
                      <div>状态</div>
                      <div>日期</div>
                      <div>运行时间</div>
                      <div>内存</div>
                      <div>备注</div>
                    </div>

                    {records.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-[90px_120px_1fr_130px_130px_160px] items-center border-t border-slate-100 px-5 py-4 text-sm text-slate-700"
                      >
                        <div className="font-semibold text-slate-900">{item.id}</div>
                        <div>
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                              item.status === "通过"
                                ? "bg-[rgba(76,175,80,0.10)] text-[rgb(56,142,60)]"
                                : "bg-[rgba(244,67,54,0.08)] text-[rgb(211,47,47)]"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <div>{item.date}</div>
                        <div>{item.runtime}</div>
                        <div>{item.memory}</div>
                        <div className="truncate text-slate-500">{item.note || "-"}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div
            onMouseDown={(e: ReactMouseEvent<HTMLDivElement>) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            className="relative hidden w-[8px] cursor-col-resize bg-white xl:block"
          >
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-slate-200" />
          </div>

          <div className="flex min-w-[760px] flex-1 flex-col bg-white">
            <div className="flex h-[62px] items-center justify-between gap-4 border-b border-slate-200 px-6">
              <div className="flex min-w-0 items-center gap-4">
                <span className="inline-flex shrink-0 items-center rounded-full bg-[rgba(255,152,0,0.10)] px-4 py-2 text-sm font-bold text-[rgb(255,152,0)]">
                  Python 3
                </span>
                <p className="truncate text-lg font-semibold text-slate-400">
                  支持 Python 代码编辑与提交流程演示
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
                <span className="rounded-full bg-[rgba(255,152,0,0.10)] px-4 py-2 text-sm font-bold text-[rgb(255,152,0)]">
                  可提交
                </span>

                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:border-[rgb(255,152,0)] hover:text-[rgb(255,152,0)]"
                >
                  <Play className="h-5 w-5" />
                  运行
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
                <div className="relative min-h-full border border-slate-200 bg-[#f8fafc]">
                  <div
                    className="absolute left-0 right-0 z-0"
                    style={{
                      top:
                        EDITOR_PADDING_TOP +
                        (activeLine - 1) * EDITOR_LINE_HEIGHT -
                        editorScrollTop,
                      height: EDITOR_LINE_HEIGHT,
                    }}
                  >
                    <div className="mx-2 h-full bg-[rgba(255,152,0,0.05)]" />
                  </div>

                  <div className="flex">
                    <div className="relative w-[48px] shrink-0 border-r border-slate-200 bg-[#f5f7fa] text-right">
                      <div
                        className="absolute left-0 right-0"
                        style={{
                          top:
                            EDITOR_PADDING_TOP +
                            (activeLine - 1) * EDITOR_LINE_HEIGHT -
                            editorScrollTop,
                          height: EDITOR_LINE_HEIGHT,
                        }}
                      >
                        <div className="mx-1 h-full bg-[rgba(255,152,0,0.05)]" />
                      </div>

                      <div
                        className="relative px-2 py-[16px]"
                        style={{ transform: `translateY(-${editorScrollTop}px)` }}
                      >
                        {lineNumbers.map((num) => (
                          <div
                            key={num}
                            className={`font-mono text-[13px] leading-[28px] ${
                              num === activeLine
                                ? "text-[rgb(255,152,0)]"
                                : "text-slate-400"
                            }`}
                          >
                            {num}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="relative flex-1">
                      <textarea
                        ref={editorRef}
                        value={code}
                        spellCheck={false}
                        onChange={(e) => handleEditorChange(e.target.value)}
                        onClick={handleEditorClick}
                        onSelect={handleEditorSelect}
                        onKeyUp={handleEditorKeyUp}
                        onScroll={handleEditorScroll}
                        className="relative z-10 block w-full resize-none overflow-auto bg-transparent text-slate-800 outline-none"
                        style={{
                          minHeight:
                            EDITOR_PADDING_TOP * 2 +
                            visualLineCount * EDITOR_LINE_HEIGHT,
                          paddingTop: EDITOR_PADDING_TOP,
                          paddingBottom: 16,
                          paddingLeft: EDITOR_PADDING_X,
                          paddingRight: EDITOR_PADDING_X,
                          fontSize: EDITOR_FONT_SIZE,
                          lineHeight: `${EDITOR_LINE_HEIGHT}px`,
                          fontFamily:
                            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                          whiteSpace: "pre",
                          caretColor: "#0f172a",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 bg-white px-6 py-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="min-h-[24px] text-sm">
                    {submitMessage ? (
                      <span
                        className={
                          submitType === "success"
                            ? "font-medium text-[rgb(56,142,60)]"
                            : "font-medium text-[rgb(255,152,0)]"
                        }
                      >
                        {submitMessage}
                      </span>
                    ) : (
                      <span className="text-slate-400">
                        当前为演示页面，后续可接入真实评测与运行环境。
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleRun}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[rgb(255,152,0)] hover:text-[rgb(255,152,0)]"
                    >
                      <Play className="h-4 w-4" />
                      运行代码
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[rgb(255,152,0)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      <SendHorizonal className="h-4 w-4" />
                      提交代码
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}