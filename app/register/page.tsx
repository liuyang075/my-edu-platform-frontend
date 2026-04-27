"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type RegisterStep = "phone" | "code" | "password";

const backgrounds = [
  "/register/register_bg1.jpg",
  "/register/register_bg2.jpg",
  "/register/register_bg3.jpg",
];

const CODE_LENGTH = 6;
const SLIDER_WIDTH = 56;

export default function RegisterPage() {
  const [step, setStep] = useState<RegisterStep>("phone");
  const [bgIndex, setBgIndex] = useState(0);

  const [phone, setPhone] = useState("");
  const [slideVerified, setSlideVerified] = useState(false);

  const [code, setCode] = useState<string[]>(new Array(CODE_LENGTH).fill(""));
  const codeRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [countdown, setCountdown] = useState(56);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const sliderTrackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startLeftRef = useRef(0);
  const [sliderLeft, setSliderLeft] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (step !== "code" || countdown <= 0) return;

    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [step, countdown]);

  useEffect(() => {
    if (step === "code") {
      const timer = window.setTimeout(() => {
        codeRefs.current[0]?.focus();
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [step]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!draggingRef.current || slideVerified) return;

      const track = sliderTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const maxLeft = rect.width - SLIDER_WIDTH;
      const delta = e.clientX - startXRef.current;
      const nextLeft = Math.max(0, Math.min(startLeftRef.current + delta, maxLeft));
      setSliderLeft(nextLeft);
    };

    const handlePointerUp = () => {
      if (!draggingRef.current || slideVerified) return;
      draggingRef.current = false;

      const track = sliderTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const maxLeft = rect.width - SLIDER_WIDTH;

      if (sliderLeft >= maxLeft * 0.92) {
        setSliderLeft(maxLeft);
        setSlideVerified(true);
      } else {
        setSliderLeft(0);
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [sliderLeft, slideVerified]);

  useEffect(() => {
    if (!slideVerified) return;
    const timer = window.setTimeout(() => {
      setCountdown(56);
      setStep("code");
    }, 350);

    return () => window.clearTimeout(timer);
  }, [slideVerified]);

  const isPhoneValid = /^1\d{10}$/.test(phone);

  const maskedPhone = useMemo(() => {
    if (phone.length !== 11) return phone;
    return `${phone.slice(0, 3)}****${phone.slice(7)}`;
  }, [phone]);

  const codeValue = code.join("");
  const isCodeComplete = codeValue.length === CODE_LENGTH;

  const passwordValid = password.length >= 6;
  const confirmValid = confirmPassword.length >= 6 && confirmPassword === password;
  const canSubmit = passwordValid && confirmValid && agreed;

  const handleSliderStart = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isPhoneValid) {
      alert("请输入正确的 11 位手机号");
      return;
    }
    if (slideVerified) return;

    draggingRef.current = true;
    startXRef.current = e.clientX;
    startLeftRef.current = sliderLeft;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleNextFromPhone = () => {
    if (!isPhoneValid) {
      alert("请输入正确的 11 位手机号");
      return;
    }
    if (!slideVerified) {
      alert("请先完成滑动验证");
      return;
    }
    setCountdown(56);
    setStep("code");
  };

  const handleCodeChange = (index: number, value: string) => {
    const nextChar = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[index] = nextChar;
    setCode(next);

    if (nextChar && index < CODE_LENGTH - 1) {
      codeRefs.current[index + 1]?.focus();
    }
  };

  const handleCodeKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      if (code[index]) {
        const next = [...code];
        next[index] = "";
        setCode(next);
      } else if (index > 0) {
        codeRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      codeRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < CODE_LENGTH - 1) {
      codeRefs.current[index + 1]?.focus();
    }
  };

  const handleCodePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LENGTH);
    if (!pasted) return;

    const next = new Array(CODE_LENGTH).fill("");
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setCode(next);

    const focusIndex = Math.min(pasted.length, CODE_LENGTH - 1);
    codeRefs.current[focusIndex]?.focus();
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCode(new Array(CODE_LENGTH).fill(""));
    setCountdown(56);
    setTimeout(() => codeRefs.current[0]?.focus(), 80);
    alert("验证码已重新发送");
  };

  const handleNextFromCode = () => {
    if (!isCodeComplete) {
      alert("请输入 6 位验证码");
      return;
    }
    setStep("password");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!passwordValid) {
      alert("密码至少 6 位");
      return;
    }

    if (!confirmValid) {
      alert("两次输入的密码不一致");
      return;
    }

    if (!agreed) {
      alert("请先同意隐私政策和使用条款");
      return;
    }

    alert("注册逻辑待接入后端");
  };

  const renderPhoneStep = () => (
    <>
      <h1 className="mb-9 text-[18px] font-semibold text-[#202020] md:text-[20px]">
        注册平台账号
      </h1>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-[13px] font-medium text-[#333]">
            请输入手机号
          </label>

          <div className="flex h-[46px] overflow-hidden rounded-[2px] border border-[#d9d9d9] bg-white">
            <div className="flex w-[68px] items-center justify-center border-r border-[#ececec] text-[14px] text-[#666]">
              +86
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                const next = e.target.value.replace(/\D/g, "").slice(0, 11);
                setPhone(next);
                if (slideVerified) {
                  setSlideVerified(false);
                  setSliderLeft(0);
                }
              }}
              placeholder="请输入手机号"
              className="h-full flex-1 px-4 text-[14px] text-[#222] outline-none placeholder:text-[#b9b9b9]"
            />
          </div>
        </div>

        <div>
          <div
            ref={sliderTrackRef}
            className={`relative h-[46px] overflow-hidden rounded-[2px] border ${
              slideVerified ? "border-[#cfe8cf] bg-[#f2faf2]" : "border-[#dddddd] bg-[#f5f5f5]"
            }`}
          >
            {!slideVerified && (
              <div
                className="absolute inset-y-0 left-0 bg-[#e9f2ff] transition-all duration-150"
                style={{ width: sliderLeft + SLIDER_WIDTH }}
              />
            )}

            <div className="absolute inset-0 flex items-center justify-center text-[14px] text-[#8e8e8e]">
              {slideVerified ? "验证通过" : "向右滑动验证"}
            </div>

            <button
              type="button"
              onPointerDown={handleSliderStart}
              className={`absolute top-0 flex h-full w-14 items-center justify-center border-r text-[26px] shadow-sm transition ${
                slideVerified
                  ? "cursor-default border-[#d7ead7] bg-white text-[#52a35d]"
                  : isPhoneValid
                  ? "cursor-grab border-[#dddddd] bg-white text-[#8c8c8c] active:cursor-grabbing"
                  : "cursor-not-allowed border-[#e5e5e5] bg-[#fafafa] text-[#c2c2c2]"
              }`}
              style={{ left: sliderLeft }}
              aria-label="滑动验证"
            >
              {slideVerified ? "✓" : "›"}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNextFromPhone}
          className={`h-[46px] w-full rounded-[2px] border text-[15px] transition ${
            isPhoneValid && slideVerified
              ? "border-[#1677ff] bg-[#1677ff] text-white hover:bg-[#0f67e6]"
              : "border-[#e8e8e8] bg-[#f5f5f5] text-[#bdbdbd]"
          }`}
        >
          下一步
        </button>
      </div>
    </>
  );

  const renderCodeStep = () => (
    <>
      <h1 className="mb-9 text-[18px] font-semibold text-[#202020] md:text-[20px]">
        注册平台账号
      </h1>

      <div className="rounded-[2px] bg-[#f6f6f6] px-6 py-7">
        <div className="mb-5 text-center text-[14px] text-[#666]">
          验证码已经发送至 {maskedPhone}
        </div>

        <div className="mb-6 flex justify-center gap-2">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                codeRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleCodeKeyDown(index, e)}
              onPaste={handleCodePaste}
              className="h-12 w-12 rounded-[3px] border border-[#cfcfcf] bg-white text-center text-[22px] text-[#222] outline-none focus:border-[#1677ff] focus:ring-1 focus:ring-[#1677ff]"
            />
          ))}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleResend}
            disabled={countdown > 0}
            className={`h-10 min-w-[128px] rounded-[2px] border px-4 text-[14px] transition ${
              countdown > 0
                ? "border-[#dadada] bg-[#f2f2f2] text-[#b5b5b5]"
                : "border-[#cfcfcf] bg-white text-[#555] hover:bg-[#fafafa]"
            }`}
          >
            {countdown > 0 ? `重新发送(${countdown}s)` : "重新发送"}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleNextFromCode}
        className={`mt-8 h-[46px] w-full rounded-[2px] border text-[15px] transition ${
          isCodeComplete
            ? "border-[#1677ff] bg-[#1677ff] text-white hover:bg-[#0f67e6]"
            : "border-[#e8e8e8] bg-[#f5f5f5] text-[#bdbdbd]"
        }`}
      >
        下一步
      </button>
    </>
  );

  const renderPasswordStep = () => (
    <>
      <h1 className="mb-9 text-[18px] font-semibold text-[#202020] md:text-[20px]">
        注册平台账号
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-[14px] font-medium text-[#222]">
              密码
            </label>
            <div className="flex h-[46px] items-center overflow-hidden rounded-[2px] border border-[#d9d9d9] bg-white focus-within:border-[#1677ff] focus-within:ring-1 focus-within:ring-[#1677ff]">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入至少 6 位密码"
                className="h-full flex-1 px-4 text-[14px] text-[#222] outline-none placeholder:text-[#b9b9b9]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="flex h-full w-12 items-center justify-center text-[#999]"
                aria-label="切换密码显示"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[14px] font-medium text-[#222]">
              再次输入密码
            </label>
            <div className="flex h-[46px] items-center overflow-hidden rounded-[2px] border border-[#d9d9d9] bg-white focus-within:border-[#1677ff] focus-within:ring-1 focus-within:ring-[#1677ff]">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="请再次输入密码"
                className="h-full flex-1 px-4 text-[14px] text-[#222] outline-none placeholder:text-[#b9b9b9]"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="flex h-full w-12 items-center justify-center text-[#999]"
                aria-label="切换确认密码显示"
              >
                {showConfirmPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-2 pt-1">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-[2px] h-4 w-4 accent-[#1677ff]"
            />
            <span className="text-[13px] leading-6 text-[#666]">
              同意并愿意遵守本平台
              <a href="/privacy" className="mx-1 text-[#1677ff] hover:underline">
                隐私政策
              </a>
              和
              <a href="/agreement" className="ml-1 text-[#1677ff] hover:underline">
                使用条款
              </a>
              。
            </span>
          </label>

          <button
            type="submit"
            className={`h-[46px] w-full rounded-[2px] border text-[15px] transition ${
              canSubmit
                ? "border-[#1677ff] bg-[#1677ff] text-white hover:bg-[#0f67e6]"
                : "border-[#e8e8e8] bg-[#f5f5f5] text-[#bdbdbd]"
            }`}
          >
            提交
          </button>
        </div>
      </form>
    </>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0">
        {backgrounds.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-[1600ms] ${
              index === bgIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="absolute inset-0 bg-black/8" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-[420px] bg-white/95 px-10 py-11 shadow-[0_24px_80px_rgba(0,0,0,0.16)] backdrop-blur-sm md:px-10 md:py-12">
          <div className="mb-10">
            <Image
              src="/logo14.png"
              alt="平台 Logo"
              width={148}
              height={44}
              className="h-auto w-[126px] object-contain md:w-[142px]"
              priority
            />
          </div>

          {step === "phone" && renderPhoneStep()}
          {step === "code" && renderCodeStep()}
          {step === "password" && renderPasswordStep()}

          <div className="mt-5 text-center text-[13px] text-[#666]">
            已有账号？
            <a href="/login" className="ml-1 text-[#1677ff] hover:underline">
              立即登录
            </a>
          </div>

          <div className="my-7 h-px bg-[#ebebeb]" />

          <div className="text-center text-[13px] text-[#8a8a8a]">
            注册遇到问题？
            <a href="/help" className="mx-1 text-[#1677ff] hover:underline">
              常见问题
            </a>
            <a href="/contact" className="text-[#1677ff] hover:underline">
              联系客服
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}