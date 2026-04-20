"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { setStoredUser } from "@/utils/auth";

const LOGIN_HISTORY_KEY = "login_history_accounts";
const MAX_HISTORY_COUNT = 3;

function getStoredAccounts(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(LOGIN_HISTORY_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const normalized = parsed
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);

    return Array.from(new Set(normalized)).slice(0, MAX_HISTORY_COUNT);
  } catch {
    return [];
  }
}

function saveAccountToHistory(account: string) {
  if (typeof window === "undefined") return;

  const normalized = account.trim();
  if (!normalized) return;

  const current = getStoredAccounts();
  const next = [
    normalized,
    ...current.filter((item) => item !== normalized),
  ].slice(0, MAX_HISTORY_COUNT);

  localStorage.setItem(LOGIN_HISTORY_KEY, JSON.stringify(next));
}

export default function LoginPage() {
  const router = useRouter();
  const accountWrapRef = useRef<HTMLDivElement | null>(null);

  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [historyAccounts, setHistoryAccounts] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    setPassword("");
    setHistoryAccounts(getStoredAccounts());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!accountWrapRef.current) return;
      if (!accountWrapRef.current.contains(event.target as Node)) {
        setShowHistory(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const visibleHistoryAccounts = useMemo(() => {
    return historyAccounts.slice(0, MAX_HISTORY_COUNT);
  }, [historyAccounts]);

  const handleAccountFocus = () => {
    if (!account.trim() && visibleHistoryAccounts.length > 0) {
      setShowHistory(true);
    }
  };

  const handleAccountChange = (value: string) => {
    setAccount(value);

    if (value.trim()) {
      setShowHistory(false);
    } else {
      setShowHistory(visibleHistoryAccounts.length > 0);
    }
  };

  const handleSelectHistoryAccount = (selectedAccount: string) => {
    setAccount(selectedAccount);
    setShowHistory(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!account.trim()) {
      setErrorMessage("请输入用户名或手机号");
      return;
    }

    if (!password) {
      setErrorMessage("请输入密码");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          account: account.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.detail || "登录失败");
        return;
      }

      saveAccountToHistory(account);
      setHistoryAccounts(getStoredAccounts());

      setStoredUser(data);
      setSuccessMessage("登录成功，正在跳转到主页...");

      setTimeout(() => {
        router.push("/");
      }, 800);
    } catch {
      setErrorMessage("无法连接后端服务，请检查后端是否正在运行");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f6f8] px-6 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <Link href="/" className="text-3xl font-extrabold tracking-tight">
            <span className="text-slate-800">Code</span>
            <span className="text-[rgb(255,152,0)]">Learn</span>
          </Link>

          <h2 className="mt-6 text-2xl font-bold text-slate-800">欢迎登录</h2>
          <p className="mt-2 text-sm text-slate-500">
            使用用户名或手机号登录你的账号
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div ref={accountWrapRef} className="relative">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              用户名或手机号
            </label>
            <input
              type="text"
              placeholder="请输入用户名或手机号"
              value={account}
              onChange={(e) => handleAccountChange(e.target.value)}
              onFocus={handleAccountFocus}
              autoComplete="off"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
            />

            {showHistory && visibleHistoryAccounts.length > 0 ? (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                {visibleHistoryAccounts.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelectHistoryAccount(item)}
                    className="block w-full px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                  >
                    {item}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              密码
            </label>
            <input
              type="password"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
            />
          </div>

          {errorMessage ? (
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {errorMessage}
            </div>
          ) : null}

          {successMessage ? (
            <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-600">
              {successMessage}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[rgb(255,152,0)] py-3 text-base font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "登录中..." : "登录"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          还没有账号？
          <Link
            href="/register"
            className="ml-1 font-medium text-[rgb(255,152,0)] hover:underline"
          >
            立即注册
          </Link>
        </div>
      </div>
    </main>
  );
}