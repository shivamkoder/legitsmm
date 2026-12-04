"use client";

import React, { useState } from "react";
import {
  Coins,
  Gift,
  Sparkles,
  Wallet,
  Award,
  PlayCircle,
  ThumbsUp,
  Clock,
  CheckCircle2,
  ExternalLink,
  Layers,
  Info,
  Link2,
  Unlink,
} from "lucide-react";

const card = "rounded-2xl border border-[#7FFF00]/15 bg-[#050a02]";

type EarnMode = "ads" | "engage";

type AdSlot = {
  id: string;
  title: string;
  description: string;
  durationSec: number;
  reward: string;
  dailyLimit: number;
  tag: string;
};

type EngageTask = {
  id: string;
  platform: string;
  action: string;
  title: string;
  description: string;
  reward: string;
  estTime: string;
};

const AD_SLOTS: AdSlot[] = [
  {
    id: "quick-video",
    title: "Quick Video Ad",
    description: "Watch a short sponsored clip from start to finish without skipping.",
    durationSec: 15,
    reward: "+$0.005",
    dailyLimit: 20,
    tag: "Fastest",
  },
  {
    id: "featured-sponsor",
    title: "Featured Sponsor Ad",
    description: "View a partner promotion and confirm completion after the timer ends.",
    durationSec: 30,
    reward: "+$0.012",
    dailyLimit: 10,
    tag: "Popular",
  },
  {
    id: "partner-spotlight",
    title: "Partner Spotlight",
    description: "Explore a featured advertiser showcase for maximum ad credit.",
    durationSec: 45,
    reward: "+$0.025",
    dailyLimit: 5,
    tag: "Highest Pay",
  },
];

const PLATFORMS = ["Instagram", "YouTube"] as const;
type EngagePlatform = (typeof PLATFORMS)[number];

const ENGAGE_TASKS: EngageTask[] = [
  {
    id: "ig-like",
    platform: "Instagram",
    action: "Like",
    title: "Like featured Instagram Reel",
    description: "Open the creator post, leave a genuine like, and return to verify.",
    reward: "+$0.010",
    estTime: "~15s",
  },
  {
    id: "ig-follow",
    platform: "Instagram",
    action: "Follow",
    title: "Follow partner Instagram page",
    description: "Follow the featured creator account and keep following for at least 7 days.",
    reward: "+$0.020",
    estTime: "~20s",
  },
  {
    id: "ig-comment",
    platform: "Instagram",
    action: "Comment",
    title: "Comment on Instagram post",
    description: "Leave a relevant comment on the featured Instagram post to earn credit.",
    reward: "+$0.025",
    estTime: "~30s",
  },
  {
    id: "yt-watch",
    platform: "YouTube",
    action: "Watch & Like",
    title: "Watch YouTube video (60s) & Like",
    description: "Watch at least 60 seconds of the video and tap the thumbs-up button.",
    reward: "+$0.030",
    estTime: "~1m",
  },
  {
    id: "yt-sub",
    platform: "YouTube",
    action: "Subscribe",
    title: "Subscribe to YouTube channel",
    description: "Subscribe to the featured creator channel and verify your handle.",
    reward: "+$0.025",
    estTime: "~20s",
  },
  {
    id: "yt-comment",
    platform: "YouTube",
    action: "Comment",
    title: "Comment on YouTube video",
    description: "Watch the clip and post a genuine comment to receive engagement credit.",
    reward: "+$0.030",
    estTime: "~45s",
  },
];

export function Earn({
  points = 0,
  balance = 0,
  status = "New",
}: {
  points?: number;
  balance?: number;
  status?: string;
  onNavigate?: (id: string) => void;
}) {
  const [mode, setMode] = useState<EarnMode>("ads");
  const [selectedPlatform, setSelectedPlatform] = useState<EngagePlatform>("Instagram");
  const [notice, setNotice] = useState<string | null>(null);
  const [connectedAccounts, setConnectedAccounts] = useState<Record<EngagePlatform, string | null>>({
    Instagram: null,
    YouTube: null,
  });
  const [connectingPlatform, setConnectingPlatform] = useState<EngagePlatform | null>(null);
  const [accountInput, setAccountInput] = useState("");

  const filteredTasks = ENGAGE_TASKS.filter((t) => t.platform === selectedPlatform);

  const handleConnectSubmit = (platform: EngagePlatform) => {
    const cleaned = accountInput.trim();
    if (!cleaned) return;
    const formatted = cleaned.startsWith("@") || cleaned.startsWith("http") ? cleaned : `@${cleaned}`;
    setConnectedAccounts((prev) => ({ ...prev, [platform]: formatted }));
    setConnectingPlatform(null);
    setAccountInput("");
    setNotice(`${platform} account (${formatted}) connected for engagement verification.`);
  };

  const handleDisconnect = (platform: EngagePlatform) => {
    setConnectedAccounts((prev) => ({ ...prev, [platform]: null }));
    setNotice(`${platform} account disconnected.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`${card} p-5 md:p-6`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7FFF00]/25 bg-[#7FFF00]/10 text-[#7FFF00]">
              <Coins className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-[#7FFF00]">Earn</h1>
              <p className="mt-0.5 text-sm text-[#7FFF00]/65">
                Choose how you want to earn free panel balance — watch sponsored ads or engage with content across platforms.
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#7FFF00]/25 bg-[#7FFF00]/10 px-3 py-1 text-xs font-medium text-[#7FFF00]">
            <Sparkles className="h-3.5 w-3.5" />
            Tier: {status}
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#7FFF00]/60">
              Reward Points
            </span>
            <Gift className="h-4 w-4 text-[#7FFF00]/70" strokeWidth={1.5} />
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#7FFF00]">
            {Number(points).toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[#7FFF00]/50">
            Accumulated points from earning tasks
          </p>
        </div>

        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#7FFF00]/60">
              Available Balance
            </span>
            <Wallet className="h-4 w-4 text-[#7FFF00]/70" strokeWidth={1.5} />
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#7FFF00]">
            ${Number(balance).toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-[#7FFF00]/50">
            Ready to spend on any service
          </p>
        </div>

        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#7FFF00]/60">
              Account Status
            </span>
            <Award className="h-4 w-4 text-[#7FFF00]/70" strokeWidth={1.5} />
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#7FFF00]">{status}</p>
          <p className="mt-1 text-xs text-[#7FFF00]/50">
            Higher tiers unlock bonus multipliers
          </p>
        </div>
      </div>

      {/* Two Earning Options Selector */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setMode("ads");
            setNotice(null);
          }}
          className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#7FFF00]/60 ${
            mode === "ads"
              ? "border-[#7FFF00] bg-[#7FFF00]/10 shadow-[0_0_24px_rgba(127,255,0,0.08)]"
              : "border-[#7FFF00]/15 bg-[#050a02] hover:border-[#7FFF00]/40 hover:bg-[#7FFF00]/5"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                  mode === "ads"
                    ? "border-[#7FFF00]/50 bg-[#7FFF00]/20 text-[#7FFF00]"
                    : "border-[#7FFF00]/20 bg-black/60 text-[#7FFF00]/70 group-hover:text-[#7FFF00]"
                }`}
              >
                <PlayCircle className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#7FFF00]/60">
                  Option 1
                </span>
                <h2 className="text-base font-semibold text-[#7FFF00]">
                  Earn by Viewing Ads
                </h2>
              </div>
            </div>
            {mode === "ads" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#7FFF00]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#7FFF00]">
                <CheckCircle2 className="h-3 w-3" />
                Selected
              </span>
            )}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#7FFF00]/70">
            Watch short sponsored video and banner ads for 15–45 seconds and collect instant credits directly toward your panel balance.
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode("engage");
            setNotice(null);
          }}
          className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#7FFF00]/60 ${
            mode === "engage"
              ? "border-[#7FFF00] bg-[#7FFF00]/10 shadow-[0_0_24px_rgba(127,255,0,0.08)]"
              : "border-[#7FFF00]/15 bg-[#050a02] hover:border-[#7FFF00]/40 hover:bg-[#7FFF00]/5"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                  mode === "engage"
                    ? "border-[#7FFF00]/50 bg-[#7FFF00]/20 text-[#7FFF00]"
                    : "border-[#7FFF00]/20 bg-black/60 text-[#7FFF00]/70 group-hover:text-[#7FFF00]"
                }`}
              >
                <ThumbsUp className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#7FFF00]/60">
                  Option 2
                </span>
                <h2 className="text-base font-semibold text-[#7FFF00]">
                  Engage with Platform Content
                </h2>
              </div>
            </div>
            {mode === "engage" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#7FFF00]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#7FFF00]">
                <CheckCircle2 className="h-3 w-3" />
                Selected
              </span>
            )}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#7FFF00]/70">
            Earn rewards by liking, following, subscribing, watching, and commenting on content across Instagram and YouTube.
          </p>
        </button>
      </div>

      {/* Inline Status Notice */}
      {notice && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#7FFF00]/30 bg-[#7FFF00]/10 px-4 py-3 text-xs text-[#7FFF00]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="flex-1">{notice}</div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[#7FFF00]/70 hover:text-[#7FFF00] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Active Option Content */}
      {mode === "ads" ? (
        <div className={`${card} p-5 md:p-6`}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#7FFF00]/90">
                Sponsored Ad Campaigns
              </h3>
              <p className="mt-0.5 text-xs text-[#7FFF00]/60">
                Keep the ad tab active until the countdown finishes to qualify for credit.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#7FFF00]/20 bg-black/60 px-3 py-1 text-xs text-[#7FFF00]/75">
              <PlayCircle className="h-3.5 w-3.5 text-[#7FFF00]" />
              {AD_SLOTS.length} ad tiers available
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {AD_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-xl border border-[#7FFF00]/15 bg-black/60 p-4 transition-colors hover:border-[#7FFF00]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#7FFF00]/25 bg-[#7FFF00]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#7FFF00]">
                      {slot.tag}
                    </span>
                    <span className="text-sm font-semibold text-[#7FFF00]">
                      {slot.reward}
                    </span>
                  </div>

                  <h4 className="mt-3 text-sm font-semibold text-[#7FFF00]">
                    {slot.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7FFF00]/65">
                    {slot.description}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-[11px] text-[#7FFF00]/60">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {slot.durationSec}s view
                    </span>
                    <span>Up to {slot.dailyLimit}/day</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      `"${slot.title}" (${slot.durationSec}s for ${slot.reward}) is ready — connect your rewarded ad network provider to activate live ad delivery and automatic balance payouts.`
                    )
                  }
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#7FFF00]/35 bg-[#7FFF00]/15 px-3 py-2 text-xs font-medium text-[#7FFF00] transition-colors hover:bg-[#7FFF00]/25 cursor-pointer"
                >
                  <PlayCircle className="h-4 w-4" />
                  Watch Ad
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={`${card} p-5 md:p-6`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#7FFF00]/90">
                Platform Engagement Tasks
              </h3>
              <p className="mt-0.5 text-xs text-[#7FFF00]/60">
                Filter by social platform and complete engagement actions to earn credits.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#7FFF00]/20 bg-black/60 px-3 py-1 text-xs text-[#7FFF00]/75">
              <Layers className="h-3.5 w-3.5 text-[#7FFF00]" />
              {filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}
            </span>
          </div>

          {/* Connect Instagram & YouTube Accounts */}
          <div className="mt-4 rounded-xl border border-[#7FFF00]/15 bg-black/50 p-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7FFF00]/90">
                  Connect Your Accounts
                </h4>
                <p className="mt-0.5 text-xs text-[#7FFF00]/60">
                  Link your Instagram and YouTube accounts so we can verify your likes, follows, and subscriptions.
                </p>
              </div>
              <span className="text-[11px] text-[#7FFF00]/60">
                {Object.values(connectedAccounts).filter(Boolean).length}/2 connected
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {PLATFORMS.map((platform) => {
                const connectedHandle = connectedAccounts[platform];
                const isEditing = connectingPlatform === platform;

                return (
                  <div
                    key={platform}
                    className="rounded-xl border border-[#7FFF00]/15 bg-[#050a02] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#7FFF00]">
                            {platform}
                          </span>
                          {connectedHandle ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#7FFF00]/30 bg-[#7FFF00]/15 px-2 py-0.5 text-[10px] font-medium text-[#7FFF00]">
                              <CheckCircle2 className="h-3 w-3" />
                              Connected
                            </span>
                          ) : (
                            <span className="rounded-full border border-[#7FFF00]/15 bg-black/60 px-2 py-0.5 text-[10px] text-[#7FFF00]/55">
                              Not connected
                            </span>
                          )}
                        </div>
                        <p className="mt-1 truncate text-xs text-[#7FFF00]/65">
                          {connectedHandle
                            ? connectedHandle
                            : platform === "Instagram"
                            ? "Link your Instagram username"
                            : "Link your YouTube handle or channel"}
                        </p>
                      </div>

                      {connectedHandle ? (
                        <button
                          type="button"
                          onClick={() => handleDisconnect(platform)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#7FFF00]/20 bg-black/60 px-2.5 py-1.5 text-xs text-[#7FFF00]/75 transition-colors hover:border-[#7FFF00]/40 hover:text-[#7FFF00] cursor-pointer"
                        >
                          <Unlink className="h-3.5 w-3.5" />
                          Disconnect
                        </button>
                      ) : !isEditing ? (
                        <button
                          type="button"
                          onClick={() => {
                            setConnectingPlatform(platform);
                            setAccountInput("");
                            setNotice(null);
                          }}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#7FFF00]/35 bg-[#7FFF00]/15 px-3 py-1.5 text-xs font-medium text-[#7FFF00] transition-colors hover:bg-[#7FFF00]/25 cursor-pointer"
                        >
                          <Link2 className="h-3.5 w-3.5" />
                          Connect
                        </button>
                      ) : null}
                    </div>

                    {isEditing && !connectedHandle && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleConnectSubmit(platform);
                        }}
                        className="mt-3 flex flex-col gap-2 sm:flex-row"
                      >
                        <input
                          type="text"
                          value={accountInput}
                          onChange={(e) => setAccountInput(e.target.value)}
                          placeholder={
                            platform === "Instagram"
                              ? "@your_instagram"
                              : "@your_youtube_channel"
                          }
                          className="flex-1 rounded-lg border border-[#7FFF00]/25 bg-black px-3 py-1.5 text-xs text-[#7FFF00] placeholder:text-[#7FFF00]/35 outline-none focus:border-[#7FFF00]"
                          autoFocus
                        />
                        <div className="flex items-center gap-1.5">
                          <button
                            type="submit"
                            className="rounded-lg border border-[#7FFF00]/40 bg-[#7FFF00]/20 px-3 py-1.5 text-xs font-medium text-[#7FFF00] transition-colors hover:bg-[#7FFF00]/30 cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setConnectingPlatform(null);
                              setAccountInput("");
                            }}
                            className="rounded-lg border border-[#7FFF00]/15 bg-black/60 px-2.5 py-1.5 text-xs text-[#7FFF00]/65 hover:text-[#7FFF00] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two Platform Options: Instagram or YouTube */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {PLATFORMS.map((platform) => {
              const active = selectedPlatform === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => {
                    setSelectedPlatform(platform);
                    setNotice(null);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "border-[#7FFF00] bg-[#7FFF00]/15 text-[#7FFF00]"
                      : "border-[#7FFF00]/15 bg-black/60 text-[#7FFF00]/65 hover:border-[#7FFF00]/35 hover:text-[#7FFF00]"
                  }`}
                >
                  <span>{platform}</span>
                  {active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#7FFF00]/20 px-2 py-0.5 text-[10px] font-medium text-[#7FFF00]">
                      <CheckCircle2 className="h-3 w-3" />
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tasks Grid */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between rounded-xl border border-[#7FFF00]/15 bg-black/60 p-4 transition-colors hover:border-[#7FFF00]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-[#7FFF00]/25 bg-[#7FFF00]/10 px-2 py-0.5 text-[11px] font-medium text-[#7FFF00]">
                        {task.platform}
                      </span>
                      <span className="text-[11px] text-[#7FFF00]/55">
                        {task.action}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-[#7FFF00]">
                      {task.reward}
                    </span>
                  </div>

                  <h4 className="mt-3 text-sm font-semibold text-[#7FFF00]">
                    {task.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#7FFF00]/65">
                    {task.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#7FFF00]/10 pt-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#7FFF00]/55">
                    <Clock className="h-3.5 w-3.5" />
                    Est. {task.estTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const handle = connectedAccounts[selectedPlatform];
                      if (!handle) {
                        setConnectingPlatform(selectedPlatform);
                        setAccountInput("");
                        setNotice(
                          `Please connect your ${selectedPlatform} account above before starting "${task.title}".`
                        );
                        return;
                      }
                      setNotice(
                        `Task "${task.title}" (${task.platform} · ${task.reward}) started for ${handle} — verification backend can now validate and credit your balance.`
                      );
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#7FFF00]/35 bg-[#7FFF00]/15 px-3 py-1.5 text-xs font-medium text-[#7FFF00] transition-colors hover:bg-[#7FFF00]/25 cursor-pointer"
                  >
                    Start Task
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
