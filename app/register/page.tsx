"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const [loading, setLoading] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const isValidPhone = (value: string) => /^1\d{10}$/.test(value);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  const handleSendCode = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!isValidPhone(phone)) {
      setErrorMessage("请输入正确的11位手机号");
      return;
    }

    try {
      setSendingCode(true);

      const response = await fetch("http://127.0.0.1:8000/send-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.detail || "验证码发送失败");
        return;
      }

      setSuccessMessage("验证码已发送，测试环境验证码为 123456");
      setCountdown(60);
    } catch (error) {
      setErrorMessage("无法连接后端服务，请检查后端是否正在运行");
    } finally {
      setSendingCode(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!username.trim()) {
      setErrorMessage("请输入用户名");
      return;
    }

    if (!isValidPhone(phone)) {
      setErrorMessage("请输入正确的11位手机号");
      return;
    }

    if (!code.trim()) {
      setErrorMessage("请输入短信验证码");
      return;
    }

    if (!password) {
      setErrorMessage("请输入密码");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("密码长度不能少于 6 位");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("两次输入的密码不一致");
      return;
    }

    if (!agree) {
      setErrorMessage("请先勾选用户协议与隐私政策");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:8000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          phone,
          code,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.detail || "注册失败");
        return;
      }

      setSuccessMessage("注册成功，正在跳转到登录页...");
      setUsername("");
      setPhone("");
      setCode("");
      setPassword("");
      setConfirmPassword("");
      setAgree(false);

      setTimeout(() => {
        router.push("/login");
      }, 1200);
    } catch (error) {
      setErrorMessage("无法连接后端服务，请检查后端是否正在运行");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f6f8] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <Link href="/" className="text-3xl font-extrabold tracking-tight">
            <span className="text-slate-800">Code</span>
            <span className="text-[rgb(255,152,0)]">Learn</span>
          </Link>

          <h2 className="mt-6 text-2xl font-bold text-slate-800">创建账号</h2>
          <p className="mt-2 text-sm text-slate-500">
            使用手机号注册，开启编程学习之旅
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              用户名
            </label>
            <input
              type="text"
              placeholder="请输入用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              手机号
            </label>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={11}
              placeholder="请输入11位手机号"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              短信验证码
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="请输入验证码"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
              />
              <button
                type="button"
                onClick={handleSendCode}
                disabled={sendingCode || countdown > 0}
                className="min-w-[120px] rounded-2xl border border-[rgb(255,152,0)] px-4 py-3 text-sm font-medium text-[rgb(255,152,0)] transition hover:bg-[rgba(255,152,0,0.06)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {countdown > 0
                  ? `${countdown}s后重发`
                  : sendingCode
                  ? "发送中..."
                  : "获取验证码"}
              </button>
            </div>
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
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              确认密码
            </label>
            <input
              type="password"
              placeholder="请再次输入密码"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-[rgb(255,152,0)] focus:ring-2 focus:ring-[rgba(255,152,0,0.15)]"
            />
          </div>

          <label className="flex items-center gap-3 text-sm text-slate-500">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="h-4 w-4 shrink-0 rounded border-slate-300 accent-[rgb(255,152,0)]"
            />
            <span className="leading-6">
              我已阅读并同意
              <a
                href="#"
                className="mx-1 text-[rgb(255,152,0)] hover:underline"
              >
                用户协议
              </a>
              和
              <a
                href="#"
                className="ml-1 text-[rgb(255,152,0)] hover:underline"
              >
                隐私政策
              </a>
            </span>
          </label>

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
            {loading ? "注册中..." : "注册"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          已有账号？
          <Link
            href="/login"
            className="ml-1 font-medium text-[rgb(255,152,0)] hover:underline"
          >
            立即登录
          </Link>
        </div>
      </div>
    </main>
  );
}