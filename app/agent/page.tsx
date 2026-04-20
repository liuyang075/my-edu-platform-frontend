"use client";

import { Bot, Camera, Cpu, Map, Radar, Shield } from "lucide-react";

type CardData = {
  title: string;
  status?: "online" | "idle" | "warning";
  items: Array<{ label: string; value: string }>;
};

const summaryCards: CardData[] = [
  {
    title: "连接状态",
    status: "online",
    items: [
      { label: "当前设备", value: "Rover-A01" },
      { label: "连接方式", value: "Wi-Fi / ROS" },
      { label: "链路延迟", value: "42 ms" },
      { label: "最近心跳", value: "1.2 s 前" },
    ],
  },
  {
    title: "基础控制",
    status: "online",
    items: [
      { label: "控制模式", value: "Manual" },
      { label: "当前速度", value: "0.42 m/s" },
      { label: "角速度", value: "0.18 rad/s" },
      { label: "急停状态", value: "正常" },
    ],
  },
  {
    title: "感知状态",
    status: "online",
    items: [
      { label: "前视摄像头", value: "在线" },
      { label: "辅助摄像头", value: "在线" },
      { label: "激光雷达", value: "正常" },
      { label: "识别服务", value: "可用" },
    ],
  },
  {
    title: "智能体状态",
    status: "idle",
    items: [
      { label: "模型服务", value: "已加载" },
      { label: "指令解析", value: "待命" },
      { label: "Skills", value: "6 个" },
      { label: "任务队列", value: "1 条" },
    ],
  },
  {
    title: "地图与定位",
    status: "warning",
    items: [
      { label: "定位状态", value: "可用" },
      { label: "建图状态", value: "中断 1 次" },
      { label: "当前位置", value: "2.41 / 5.86" },
      { label: "置信度", value: "0.93" },
    ],
  },
  {
    title: "系统与安全",
    status: "online",
    items: [
      { label: "电量", value: "82%" },
      { label: "存储状态", value: "正常" },
      { label: "告警数量", value: "1 条" },
      { label: "平台状态", value: "稳定运行" },
    ],
  },
];

function statusDot(status?: CardData["status"]) {
  if (status === "online") return "bg-[#28d764]";
  if (status === "warning") return "bg-[#f0b44c]";
  return "bg-[#58a8ff]";
}

export default function AgentPage() {
  return (
    <div className="space-y-3">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {summaryCards.map((card) => (
          <div key={card.title} className="border border-white/10 bg-[#24262d]">
            <div className="flex items-center justify-between bg-[#717286]/35 px-4 py-2">
              <div className="text-[13px] font-medium text-[#eef1f6]">
                {card.title}
              </div>
              <span className={`h-3 w-3 rounded-full ${statusDot(card.status)}`} />
            </div>

            <div className="space-y-2 px-4 py-3 text-[13px]">
              {card.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-[#c8ced8]">{item.label}</span>
                  <span className="text-right text-[#f3f5f8]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-3 xl:grid-cols-3">
        {/* 视频监看 */}
        <div className="border border-white/10 bg-[#24262d]">
          <div className="flex items-center justify-between bg-[#717286]/35 px-4 py-2">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#eef1f6]">
              <Camera className="h-4 w-4 text-[#c9d0db]" />
              视频监看
            </div>
            <div className="text-[12px] text-[#d2d7df]">主摄像头</div>
          </div>

          <div className="p-3">
            <div className="flex h-[180px] items-center justify-center border border-dashed border-white/10 bg-[#14171c]">
              <div className="text-center">
                <Camera className="mx-auto h-7 w-7 text-[#667182]" />
                <div className="mt-2 text-[12px] text-[#a1a9b7]">视频流区域</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
              <div className="border border-white/10 bg-[#1a1d23] px-3 py-2">
                <div className="text-[#8f98a8]">分辨率</div>
                <div className="mt-1 text-[#eef1f6]">1920×1080</div>
              </div>
              <div className="border border-white/10 bg-[#1a1d23] px-3 py-2">
                <div className="text-[#8f98a8]">帧率</div>
                <div className="mt-1 text-[#eef1f6]">30 FPS</div>
              </div>
            </div>
          </div>
        </div>

        {/* 雷达与地图 */}
        <div className="border border-white/10 bg-[#24262d]">
          <div className="flex items-center justify-between bg-[#717286]/35 px-4 py-2">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#eef1f6]">
              <Radar className="h-4 w-4 text-[#c9d0db]" />
              雷达与地图
            </div>
            <div className="text-[12px] text-[#d2d7df]">SLAM</div>
          </div>

          <div className="p-3">
            <div className="flex h-[92px] items-center justify-center border border-dashed border-white/10 bg-[#14171c]">
              <div className="text-center">
                <Radar className="mx-auto h-6 w-6 text-[#667182]" />
                <div className="mt-2 text-[12px] text-[#a1a9b7]">扫描区域</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
              <div className="border border-white/10 bg-[#1a1d23] px-3 py-2">
                <div className="text-[#8f98a8]">坐标</div>
                <div className="mt-1 text-[#eef1f6]">2.41 / 5.86</div>
              </div>
              <div className="border border-white/10 bg-[#1a1d23] px-3 py-2">
                <div className="text-[#8f98a8]">朝向</div>
                <div className="mt-1 text-[#eef1f6]">126°</div>
              </div>
              <div className="border border-white/10 bg-[#1a1d23] px-3 py-2">
                <div className="text-[#8f98a8]">导航</div>
                <div className="mt-1 text-[#eef1f6]">可用</div>
              </div>
              <div className="border border-white/10 bg-[#1a1d23] px-3 py-2">
                <div className="text-[#8f98a8]">置信度</div>
                <div className="mt-1 text-[#eef1f6]">0.93</div>
              </div>
            </div>
          </div>
        </div>

        {/* 运行与传感器 */}
        <div className="border border-white/10 bg-[#24262d]">
          <div className="flex items-center justify-between bg-[#717286]/35 px-4 py-2">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#eef1f6]">
              <Shield className="h-4 w-4 text-[#c9d0db]" />
              运行与传感器
            </div>
            <div className="text-[12px] text-[#d2d7df]">Summary</div>
          </div>

          <div className="p-3">
            <div className="space-y-2">
              {[
                { text: "连接链路正常" },
                { text: "智能体服务待命" },
                { text: "地图更新中断 1 次" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="border border-white/10 bg-[#1a1d23] px-4 py-3 text-[13px] text-[#eef1f6]"
                >
                  {item.text}
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              {[
                { icon: Camera, name: "前视摄像头", state: "在线" },
                { icon: Camera, name: "辅助摄像头", state: "在线" },
                { icon: Radar, name: "激光雷达", state: "正常" },
                { icon: Bot, name: "识别服务", state: "可用" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 border border-white/10 bg-[#1a1d23] px-4 py-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#14171c] text-[#c9d0db]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                      <span className="text-[13px] text-[#eef1f6]">{item.name}</span>
                      <span className="text-[12px] text-[#28d764]">{item.state}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}