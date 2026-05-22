"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const creators = [
  {
    id: 1,
    name: "Jordan Blake",
    handle: "Jordan_Blake",
    avatar: "/assets/avatar-jordan.jpg" as string | null,
    photo: "/assets/creator-photo.png" as string | null,
    avatarGradient: "linear-gradient(135deg, #c4c9cf, #a0a7b0)",
    cardGradient: "linear-gradient(to bottom, #eceff3, #d9dde2)",
    verified: true,
    isNew: true,
    about: "📍seattle 📖 journaling | self study | lifestyle design ✨ hope core for your 20s",
    tags: ["Active Life"],
    followers: "30.6K",
    engagement: "13.4%",
    location: "United States",
    gender: "Female",
    ageRange: "25-35",
    views: "1.2M",
    likes: "133.2K",
    comments: "332",
    aiReason:
      "Strong Active Life fit with 29.4K IG followers at 0.6% engagement and 1.2K TT followers at 13.4% engagement",
  },
  {
    id: 2,
    name: "Ruben Vega",
    handle: "Ruben_Vega",
    avatar: null,
    photo: null,
    avatarGradient: "linear-gradient(135deg, #fbbf24, #f97316)",
    cardGradient: "linear-gradient(to bottom, #fef3c7, #d97706)",
    verified: true,
    isNew: false,
    about: "🌮 food & travel | 📸 content creator | 🌎 exploring one city at a time",
    tags: ["Food & Drink", "Travel"],
    followers: "45.2K",
    engagement: "8.7%",
    location: "Mexico",
    gender: "Male",
    ageRange: "28-38",
    views: "2.1M",
    likes: "245.6K",
    comments: "1.2K",
    aiReason:
      "High engagement food creator with strong 28-38 male audience overlap matching target demographic",
  },
  {
    id: 3,
    name: "Audrey Gray",
    handle: "Audrey_Gray",
    avatar: null,
    photo: null,
    avatarGradient: "linear-gradient(135deg, #fb7185, #ec4899)",
    cardGradient: "linear-gradient(to bottom, #fce7f3, #db2777)",
    verified: true,
    isNew: true,
    about: "✨ fashion | beauty | lifestyle | 💄 your daily dose of glam & elegance",
    tags: ["Fashion", "Beauty"],
    followers: "78.3K",
    engagement: "5.2%",
    location: "United Kingdom",
    gender: "Female",
    ageRange: "22-32",
    views: "3.8M",
    likes: "420.1K",
    comments: "2.8K",
    aiReason:
      "Fashion-forward creator with 78.3K followers and high female 22-32 audience alignment for campaigns",
  },
  {
    id: 4,
    name: "Marcus Chen",
    handle: "Marcus_Chen",
    avatar: null,
    photo: null,
    avatarGradient: "linear-gradient(135deg, #34d399, #0d9488)",
    cardGradient: "linear-gradient(to bottom, #d1fae5, #059669)",
    verified: false,
    isNew: false,
    about: "💪 fitness coach | 🥗 nutrition | 🧘 mindfulness | transform your daily life",
    tags: ["Fitness", "Wellness"],
    followers: "22.1K",
    engagement: "15.8%",
    location: "Canada",
    gender: "Male",
    ageRange: "25-40",
    views: "890K",
    likes: "98.4K",
    comments: "567",
    aiReason:
      "Exceptional 15.8% engagement rate with fitness-focused audience and authentic wellness content style",
  },
  {
    id: 5,
    name: "Sofia Rivera",
    handle: "Sofia_Rivera",
    avatar: null,
    photo: null,
    avatarGradient: "linear-gradient(135deg, #a78bfa, #7c3aed)",
    cardGradient: "linear-gradient(to bottom, #ede9fe, #7c3aed)",
    verified: true,
    isNew: true,
    about: "🏡 home decor | 🎨 DIY projects | 🪴 plant mom | making spaces beautiful",
    tags: ["Home & Garden", "DIY"],
    followers: "56.7K",
    engagement: "9.3%",
    location: "Spain",
    gender: "Female",
    ageRange: "28-42",
    views: "1.6M",
    likes: "178.9K",
    comments: "945",
    aiReason:
      "Home decor specialist with 56.7K engaged followers and strong visual storytelling for lifestyle brands",
  },
  {
    id: 6,
    name: "Liam Parker",
    handle: "Liam_Parker",
    avatar: null,
    photo: null,
    avatarGradient: "linear-gradient(135deg, #60a5fa, #4f46e5)",
    cardGradient: "linear-gradient(to bottom, #dbeafe, #2563eb)",
    verified: true,
    isNew: false,
    about: "🎮 gaming | 💻 tech reviews | 🎥 content creator | leveling up daily",
    tags: ["Technology", "Gaming"],
    followers: "112.5K",
    engagement: "6.1%",
    location: "Australia",
    gender: "Male",
    ageRange: "18-30",
    views: "5.2M",
    likes: "612.3K",
    comments: "4.1K",
    aiReason:
      "Top tech creator with 112.5K followers and massive reach in the 18-30 male gaming demographic",
  },
];

type Creator = (typeof creators)[number];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function AvatarContent({ creator }: { creator: Creator }) {
  if (creator.avatar) {
    return (
      <img
        src={creator.avatar}
        alt={creator.name}
        className="w-full h-full object-cover"
      />
    );
  }
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: creator.avatarGradient }}
    >
      <span className="text-white font-bold">{getInitials(creator.name)}</span>
    </div>
  );
}

export default function InviteCreatorsModal() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shortlist, setShortlist] = useState<number[]>([]);
  const [rejected, setRejected] = useState<number[]>([]);
  const [direction, setDirection] = useState(1);
  const [allReviewed, setAllReviewed] = useState(false);
  const [showRematch, setShowRematch] = useState(false);
  const [rematchStep, setRematchStep] = useState(0);
  const [rematchAnswers, setRematchAnswers] = useState(["", "", ""]);
  const [rematchSuccess, setRematchSuccess] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [rejectFeedback, setRejectFeedback] = useState("");
  const exitTypeRef = useRef("slide");
  const lastActionIndexRef = useRef(-1);

  const safeIndex = Math.min(currentIndex, creators.length - 1);
  const creator = creators[safeIndex];
  const isShortlisted = shortlist.includes(creator.id);
  const canNext = safeIndex < creators.length - 1;
  const canPrev = safeIndex > 0;
  const rejectedCount = rejected.length;

  const rematchQuestions = [
    {
      title: "What type of content style you are looking for?",
      subtitle: "Describe in detail the aesthetic, tone or format",
      placeholder: "e.g., minimalist, documentary, UGC style...",
    },
    {
      title: "What’s most important in a creator match?",
      subtitle: "Tell us what matters most so we can find better fits",
      placeholder: "e.g., high engagement rate, niche audience in fitness...",
    },
    {
      title: "Any specific requirements or deal-breakers?",
      subtitle: "Mention anything creators must have or must avoid",
      placeholder: "e.g., must be based in the US, no competitors...",
    },
  ];

  const shadow = "0px 4px 6px rgba(0,0,0,0.06)";
  const heavyShadow = "0px 20px 40px rgba(0,0,0,0.25)";

  const cardVariants = {
    enter: (dir: number) => {
      if (dir > 0) {
        return {
          x: 0,
          opacity: 0,
          scale: 1,
          rotate: 0,
          y: 0,
          zIndex: 0,
          boxShadow: shadow,
        };
      }
      return {
        x: -900,
        opacity: 1,
        scale: 1,
        rotate: -6,
        y: 0,
        zIndex: 2,
        boxShadow: heavyShadow,
      };
    },
    center: (dir: number) => ({
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      y: 0,
      zIndex: 1,
      boxShadow: shadow,
      transition:
        dir > 0
          ? {
              opacity: { duration: 0.35, ease: "easeOut" },
              x: { duration: 0 },
              rotate: { duration: 0 },
              boxShadow: { duration: 0 },
            }
          : {
              type: "spring" as const,
              stiffness: 300,
              damping: 28,
              boxShadow: { duration: 0.3 },
            },
    }),
    exit: (dir: number) => {
      const t = exitTypeRef.current;
      if (t === "reject") {
        return {
          x: -900,
          rotate: -15,
          opacity: 1,
          scale: 0.7,
          y: 0,
          zIndex: 2,
          boxShadow: heavyShadow,
          transition: { duration: 0.5, ease: [0.6, 0.01, 0.05, 0.95] },
        };
      }
      if (t === "shortlist") {
        return {
          x: 700,
          y: -50,
          opacity: 0,
          rotate: 2,
          scale: 0.08,
          zIndex: 2,
          boxShadow: "0px 0px 0px rgba(0,0,0,0)",
          transition: {
            duration: 0.45,
            ease: [0.4, 0, 0.2, 1],
            opacity: { duration: 0.25, ease: "easeIn" },
          },
        };
      }
      if (dir > 0) {
        return {
          x: -900,
          opacity: 1,
          rotate: -6,
          scale: 1,
          y: 0,
          zIndex: 2,
          boxShadow: heavyShadow,
          transition: {
            duration: 0.4,
            ease: [0.4, 0, 1, 1],
            boxShadow: { duration: 0.15 },
          },
        };
      }
      return {
        x: 0,
        opacity: 0,
        scale: 1,
        rotate: 0,
        y: 0,
        zIndex: 0,
        boxShadow: shadow,
        transition: { duration: 0.35, ease: "easeOut" },
      };
    },
  };

  const goNext = () => {
    if (!canNext) return;
    setIsFlipped(false);
    setRejectFeedback("");
    exitTypeRef.current = "slide";
    setDirection(1);
    setCurrentIndex((i) => Math.min(i + 1, creators.length - 1));
  };

  const goPrev = () => {
    if (!canPrev) return;
    setIsFlipped(false);
    setRejectFeedback("");
    exitTypeRef.current = "slide";
    setDirection(-1);
    setCurrentIndex((i) => Math.max(i - 1, 0));
  };

  const handleShortlist = () => {
    if (isShortlisted) return;
    // Prevent duplicate action on same card
    if (lastActionIndexRef.current === safeIndex) return;
    lastActionIndexRef.current = safeIndex;
    setShortlist((s) => [...s, creator.id]);
    if (canNext) {
      exitTypeRef.current = "shortlist";
      setDirection(1);
      setCurrentIndex((i) => Math.min(i + 1, creators.length - 1));
    } else {
      exitTypeRef.current = "shortlist";
      setDirection(1);
      setAllReviewed(true);
    }
  };

  const handleReject = () => {
    setIsFlipped(true);
  };

  const handleRejectSubmit = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (lastActionIndexRef.current === safeIndex) return;
      lastActionIndexRef.current = safeIndex;
      setRejected((r) => [...r, creator.id]);
      setRejectFeedback("");
      if (canNext) {
        exitTypeRef.current = "reject";
        setDirection(1);
        setCurrentIndex((i) => Math.min(i + 1, creators.length - 1));
      } else {
        exitTypeRef.current = "reject";
        setDirection(1);
        setAllReviewed(true);
      }
    }, 400);
  };

  const handleRejectCancel = () => {
    setIsFlipped(false);
    setRejectFeedback("");
  };

  const removeFromShortlist = (id: number) => {
    setShortlist((s) => s.filter((x) => x !== id));
  };

  const handleReviewRejected = () => {
    const rejectedCreators = rejected;
    if (rejectedCreators.length === 0) return;
    const firstRejectedId = rejectedCreators[0];
    const idx = creators.findIndex((c) => c.id === firstRejectedId);
    setRejected([]);
    setAllReviewed(false);
    setDirection(-1);
    exitTypeRef.current = "slide";
    lastActionIndexRef.current = -1;
    setCurrentIndex(idx);
  };

  const handleOpenRematch = () => {
    setShowRematch(true);
    setRematchStep(0);
    setRematchAnswers(["", "", ""]);
    setRematchSuccess(false);
  };

  const handleRematchNext = () => {
    if (rematchStep < 2) {
      setRematchStep((s) => s + 1);
    }
  };

  const handleRematchSubmit = () => {
    setRematchSuccess(true);
    setTimeout(() => {
      setRematchSuccess(false);
      setShowRematch(false);
      setCurrentIndex(0);
      setShortlist([]);
      setRejected([]);
      setAllReviewed(false);
      setDirection(1);
      exitTypeRef.current = "slide";
      lastActionIndexRef.current = -1;
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-[#121212]/[0.48]" />

      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[86.7%] max-w-[1248px] h-[74.8%] max-h-[673px] bg-[#f8fafb] border border-[#d8d8d8] rounded-3xl shadow-[0px_20px_48px_0px_rgba(0,0,0,0.16)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-[77px] bg-white border-b border-[#eceff3] shrink-0">
          <h2 className="text-base font-bold text-[#1c1c1c] leading-5">
            Invite Creators
          </h2>
          <button className="w-8 h-8 flex items-center justify-center rounded-full">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M1 1L11 11M11 1L1 11"
                stroke="#666"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden px-[47px] pt-6">
          <div className="flex h-[542px]">
            {/* Creator Card Area */}
            <div className="w-[824px] relative">
              {allReviewed ? (
                /* Completion Screen */
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                  className="absolute left-0 top-0 w-[824px] h-[476px] flex flex-col items-center justify-center"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#daf3d9] flex items-center justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M20 6L9 17L4 12"
                          stroke="#22c55e"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <p className="text-xl font-bold text-[#222] tracking-[0.07px]">
                        You&apos;ve reviewed all creators!
                      </p>
                      <p className="mt-3 text-base text-[#6f6f6f]">
                        Nice picks!{" "}
                        <span className="font-semibold text-[#1c1c1c]">
                          {shortlist.length} creator{shortlist.length !== 1 ? "s" : ""}
                        </span>{" "}
                        {shortlist.length === 1 ? "is" : "are"} ready to invite.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 items-center mt-6 w-[312px] px-4">
                    {rejectedCount > 0 && (
                      <button
                        onClick={handleReviewRejected}
                        className="h-11 w-full flex items-center justify-center rounded-xl cursor-pointer"
                      >
                        <span className="text-base font-medium text-[#1a1a1a] underline underline-offset-2">
                          {rejectedCount} Creator{rejectedCount !== 1 ? "s" : ""} are not a good fit
                        </span>
                      </button>
                    )}
                    <button
                      onClick={handleOpenRematch}
                      className="h-11 w-full flex items-center justify-center gap-2 bg-white border border-[#ececec] rounded-xl shadow-[0px_4px_7px_rgba(0,0,0,0.08)] cursor-pointer"
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M1 4V8H5"
                          stroke="#1a1a1a"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          transform="translate(2,2) scale(0.9)"
                        />
                        <path
                          d="M19 16V12H15"
                          stroke="#1a1a1a"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          transform="translate(2,2) scale(0.9)"
                        />
                        <path
                          d="M2.67 9A7 7 0 0113.4 4.36L17 8M3 12l3.6 3.64A7 7 0 0017.33 11"
                          stroke="#1a1a1a"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          transform="translate(1,1) scale(0.9)"
                        />
                      </svg>
                      <span className="text-base font-medium text-[#1a1a1a]">
                        Rematch
                      </span>
                    </button>
                  </div>
                </motion.div>
              ) : (
              <>
              {/* Background tilted card */}
              <div className="absolute left-[10px] top-[8px] w-[804px] h-[468px] flex items-center justify-center pointer-events-none">
                <motion.div
                  key={`bg-${currentIndex}`}
                  initial={{ opacity: 0.5, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="rotate-[-2.39deg] bg-[#eaeef2] w-[807px] h-[469px] rounded-3xl"
                />
              </div>

              {/* Animated Card */}
              <AnimatePresence
                custom={direction}
                onExitComplete={() => {
                  exitTypeRef.current = "slide";
                }}
              >
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute left-[10px] top-[8px] w-[804px] h-[468px]"
                  style={{ perspective: 1200 }}
                >
                  <div
                    className="w-full h-full relative"
                    style={{
                      transformStyle: "preserve-3d",
                      transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                    }}
                  >
                  {/* Front face */}
                  <div
                    className="absolute inset-0 bg-white border border-[#f0f0f0] rounded-3xl"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                  <div className="flex h-full p-[14px] pr-[17px]">
                    {/* Left - Image */}
                    <div className="w-[238px] h-[436px] rounded-xl overflow-hidden relative shrink-0">
                      <div
                        className="absolute inset-0 rounded-xl"
                        style={{ background: creator.cardGradient }}
                      />
                      {creator.photo ? (
                        <img
                          src={creator.photo}
                          alt="Creator"
                          className="relative w-full h-full object-cover"
                        />
                      ) : (
                        <div className="relative w-full h-full flex items-center justify-center">
                          <span className="text-white/20 text-7xl font-black select-none">
                            {getInitials(creator.name)}
                          </span>
                        </div>
                      )}

                      {/* Instagram badge */}
                      <div className="absolute top-3 left-3 w-6 h-6 bg-white border border-white rounded-full shadow-[0px_6px_14px_rgba(16,24,40,0.18)] flex items-center justify-center overflow-hidden">
                        <img
                          src="/assets/icon-instagram-badge.svg"
                          alt="Instagram"
                          className="w-[22px] h-6"
                        />
                      </div>

                      <button className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-black/[0.42] rounded-full flex items-center justify-center">
                        <svg
                          width="6"
                          height="12"
                          viewBox="0 0 6 12"
                          fill="none"
                        >
                          <path
                            d="M5 1L1 6L5 11"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11">
                        <img
                          src="/assets/icon-play.svg"
                          alt="Play"
                          className="w-full h-full"
                        />
                      </div>

                      <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-black/[0.42] rounded-full flex items-center justify-center">
                        <svg
                          width="6"
                          height="12"
                          viewBox="0 0 6 12"
                          fill="none"
                        >
                          <path
                            d="M1 1L5 6L1 11"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      {/* Stats overlay */}
                      <div className="absolute bottom-0 left-0 right-0 h-[72px] bg-gradient-to-b from-transparent to-black/30 flex flex-col items-center pt-[18px] gap-2.5">
                        <div className="flex items-center gap-[18px]">
                          <div className="flex items-center gap-1">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M1.33 8C1.33 8 3.33 3.33 8 3.33C12.67 3.33 14.67 8 14.67 8C14.67 8 12.67 12.67 8 12.67C3.33 12.67 1.33 8 1.33 8Z"
                                stroke="white"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle
                                cx="8"
                                cy="8"
                                r="2"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                            <span className="text-[11px] font-medium text-white leading-[14.3px]">
                              {creator.views}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M8 14S1.33 10 1.33 5.67C1.33 3.33 3.33 2 5.33 2C6.67 2 7.67 2.67 8 3.33C8.33 2.67 9.33 2 10.67 2C12.67 2 14.67 3.33 14.67 5.67C14.67 10 8 14 8 14Z"
                                stroke="white"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="text-[11px] font-medium text-white leading-[14.3px]">
                              {creator.likes}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M14 10.67C14 11.04 13.85 11.39 13.59 11.65C13.33 11.91 12.97 12.07 12.6 12.07H4.8L2 14.67V3.33C2 2.97 2.15 2.61 2.41 2.35C2.67 2.09 3.03 1.93 3.4 1.93H12.6C12.97 1.93 13.33 2.09 13.59 2.35C13.85 2.61 14 2.97 14 3.33V10.67Z"
                                stroke="white"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="text-[11px] font-medium text-white leading-[14.3px]">
                              {creator.comments}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 px-2 h-4 bg-black/50 rounded-2xl">
                          <div className="w-2 h-2 rounded-full bg-white" />
                          <div className="w-2 h-2 rounded-full bg-white/45" />
                          <div className="w-2 h-2 rounded-full bg-white/45" />
                        </div>
                      </div>
                    </div>

                    {/* Right - Creator Info */}
                    <div className="w-[515px] h-[436px] relative ml-[18px]">
                      {/* Profile header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-[60px] h-[60px] shrink-0 rounded-full overflow-hidden border-2 border-white drop-shadow-[0px_4px_7px_rgba(0,0,0,0.08)]">
                            <AvatarContent creator={creator} />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base font-bold text-black leading-[19.5px]">
                                {creator.name}
                              </span>
                              {creator.verified && (
                                <img
                                  src="/assets/icon-verified.svg"
                                  alt="Verified"
                                  className="w-4 h-4"
                                />
                              )}
                              {creator.isNew && (
                                <div className="bg-[#cdff5a] border border-white rounded-[40px] px-2 py-0.5 ml-1">
                                  <span className="text-[11px] font-medium text-[#3d5b2b] leading-[14px]">
                                    New
                                  </span>
                                </div>
                              )}
                            </div>
                            <span className="text-sm text-[#999] leading-[19.5px]">
                              {creator.handle}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <img
                            src="/assets/icon-instagram.svg"
                            alt="Instagram"
                            className="w-6 h-6"
                          />
                          <img
                            src="/assets/icon-tiktok.svg"
                            alt="TikTok"
                            className="w-6 h-6"
                          />
                        </div>
                      </div>

                      {/* About me */}
                      <div className="mt-5">
                        <h4 className="text-xs font-semibold text-[#1c1c1c] leading-[13.2px]">
                          About me
                        </h4>
                        <p className="mt-1 text-sm text-[#717171] leading-[18.9px]">
                          {creator.about}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="mt-4 flex gap-2 flex-wrap">
                        {creator.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-[10.5px] py-[4.5px] bg-[#fafafa] border-[0.5px] border-[#c6c6c6] rounded-full text-xs text-[#1c1c1c] leading-[14.4px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="mt-5 flex gap-3">
                        <div className="w-[175px]">
                          <h4 className="text-xs font-semibold text-[#1c1c1c] leading-[13.2px]">
                            Social Stats
                          </h4>
                          <div className="mt-1 bg-[#fafafa] border-[0.5px] border-[#e3e3e3] rounded-lg p-2 h-[54px]">
                            <div className="flex">
                              <div className="flex flex-col gap-1">
                                <span className="text-[11px] text-[#717171] leading-[13.2px]">
                                  Followers
                                </span>
                                <span className="text-[13px] font-semibold text-[#222] leading-[15.6px]">
                                  {creator.followers}
                                </span>
                              </div>
                              <div className="flex flex-col gap-1 ml-[19px]">
                                <span className="text-[11px] text-[#717171] leading-[13.2px]">
                                  Engagement
                                </span>
                                <span className="text-[13px] font-semibold text-[#222] leading-[15.6px]">
                                  {creator.engagement}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xs font-semibold text-[#1c1c1c] leading-[13.2px]">
                            Audience
                          </h4>
                          <div className="mt-1 bg-[#fafafa] border-[0.5px] border-[#e3e3e3] rounded-lg p-2 h-[54px]">
                            <div className="flex">
                              <div className="flex flex-col gap-1 w-[89px]">
                                <span className="text-[11px] text-[#717171] leading-[13.2px]">
                                  Location
                                </span>
                                <span className="text-[13px] font-semibold text-[#222] leading-[15.6px]">
                                  {creator.location}
                                </span>
                              </div>
                              <div className="flex flex-col gap-1 w-[89px]">
                                <span className="text-[11px] text-[#717171] leading-[13.2px]">
                                  Gender
                                </span>
                                <span className="text-[13px] font-semibold text-[#222] leading-[15.6px]">
                                  {creator.gender}
                                </span>
                              </div>
                              <div className="flex flex-col gap-1 w-[89px]">
                                <span className="text-[11px] text-[#717171] leading-[13.2px]">
                                  Age Range
                                </span>
                                <span className="text-[13px] font-semibold text-[#222] leading-[15.6px]">
                                  {creator.ageRange}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* AI Recommendation */}
                      <div className="mt-5 p-3.5 bg-gradient-to-b from-white to-[#fbfbff] border border-[#cfe5ff] rounded-2xl h-[91px]">
                        <div className="flex items-center gap-2">
                          <img
                            src="/assets/icon-sparkle.svg"
                            alt=""
                            className="w-3.5 h-3.5"
                          />
                          <span
                            className="text-sm font-semibold leading-[18.2px]"
                            style={{
                              background:
                                "linear-gradient(90deg, #f7b24e 0%, #ef86af 35%, #8f7cff 68%, #49a6ff 100%)",
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                            }}
                          >
                            Why they&apos;re perfect for this campaign
                          </span>
                        </div>
                        <div className="mt-3.5 flex gap-2 items-start">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="shrink-0 mt-px"
                          >
                            <path
                              d="M13.33 4L6 11.33L2.67 8"
                              stroke="#22c55e"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <p className="text-xs text-[#545454] leading-[16.2px]">
                            {creator.aiReason}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="absolute left-0 top-[396px] w-[515px] flex items-center justify-end gap-2 h-10">
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={handleReject}
                          className="h-10 px-6 bg-white rounded-xl text-sm font-medium text-[#717171] cursor-pointer"
                        >
                          Not a Fit
                        </motion.button>
                        {isShortlisted ? (
                          <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="h-10 w-[168px] flex items-center justify-center gap-2 bg-[#f0fdf4] border border-[#22c55e] rounded-xl"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M13.33 4L6 11.33L2.67 8"
                                stroke="#22c55e"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="text-sm font-medium text-[#22c55e]">
                              Shortlisted
                            </span>
                          </motion.div>
                        ) : (
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleShortlist}
                            className="h-10 w-[168px] flex items-center justify-center gap-2 bg-white border border-[#1c1c1c] rounded-xl cursor-pointer"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M8 2V14M2 8H14"
                                stroke="#1c1c1c"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="text-sm font-medium text-[#1c1c1c]">
                              Shortlist
                            </span>
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </div>
                  </div>

                  {/* Back face - feedback form */}
                  <div
                    className="absolute inset-0 bg-white backdrop-blur-[22px] rounded-3xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] overflow-hidden"
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <div className="flex flex-col items-center pt-[40px] h-full">
                      {/* Creator info */}
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-[60px] h-[60px] shrink-0 rounded-full overflow-hidden border border-white">
                          <AvatarContent creator={creator} />
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="flex items-center gap-1">
                            <img src="/assets/icon-instagram.svg" alt="" className="w-4 h-4" />
                            <span className="text-base font-bold text-[#1c1c1c]">{creator.name}</span>
                            {creator.verified && (
                              <img src="/assets/icon-verified.svg" alt="" className="w-4 h-4" />
                            )}
                          </div>
                          <span className="text-[13px] font-medium text-[#717171]">@{creator.handle}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <div className="flex flex-col items-center gap-2 mt-6 w-[401px]">
                        <p className="text-lg font-bold text-[#1c1c1c] text-center">
                          Help us improve your matches
                        </p>
                        <p className="text-base text-[#717171] leading-5 text-center">
                          Your feedback trains our recommendations so we surface better creators for you.
                        </p>
                      </div>

                      {/* Textarea */}
                      <textarea
                        value={rejectFeedback}
                        onChange={(e) => setRejectFeedback(e.target.value)}
                        placeholder="Tell us why..."
                        className="mt-6 w-[401px] h-[93px] px-4 py-[14px] bg-[#f9fafb] border border-[#ddd] rounded-xl text-base text-[#1c1c1c] placeholder:text-[#b0b0b0] resize-none outline-none focus:border-[#7a5cfa] transition-colors"
                      />

                      {/* Actions */}
                      <div className="flex items-center gap-10 mt-auto mb-[40px]">
                        <button
                          onClick={handleRejectCancel}
                          className="text-sm font-medium text-[#717171] cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleRejectSubmit}
                          className="w-[178px] h-10 flex items-center justify-center rounded-xl cursor-pointer"
                          style={{
                            backgroundColor: "#1c1c1c",
                            opacity: rejectFeedback.trim() ? 1 : 0.1,
                          }}
                        >
                          <span className="text-sm font-medium text-white">Submit</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <motion.button
                  whileHover={canPrev ? { scale: 1.1 } : {}}
                  whileTap={canPrev ? { scale: 0.9 } : {}}
                  onClick={goPrev}
                  className={`w-10 h-10 rounded-full bg-[#dfe3e6] flex items-center justify-center cursor-pointer ${!canPrev ? "opacity-40" : ""}`}
                >
                  <svg
                    width="7"
                    height="14"
                    viewBox="0 0 7 14"
                    fill="none"
                  >
                    <path
                      d="M6 1L1 7L6 13"
                      stroke="#333"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
                <span className="text-sm text-[#999] tabular-nums select-none">
                  {currentIndex + 1} / {creators.length}
                </span>
                <motion.button
                  whileHover={canNext ? { scale: 1.1 } : {}}
                  whileTap={canNext ? { scale: 0.9 } : {}}
                  onClick={goNext}
                  className={`w-10 h-10 rounded-full bg-[#dfe3e6] flex items-center justify-center cursor-pointer ${!canNext ? "opacity-40" : ""}`}
                >
                  <svg
                    width="7"
                    height="14"
                    viewBox="0 0 7 14"
                    fill="none"
                  >
                    <path
                      d="M1 1L6 7L1 13"
                      stroke="#333"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
              </div>
              </>
              )}
            </div>

            {/* Shortlist Sidebar */}
            <div className="w-[304px] ml-auto h-[468px] bg-white border border-[#f0f0f0] rounded-3xl shadow-[0px_2px_16px_rgba(0,0,0,0.04)] flex flex-col overflow-hidden">
              {shortlist.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 px-[14px]">
                  <div className="w-8 h-8 bg-[#f8f8f8] rounded-full flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M10 6C10 7.10457 9.10457 8 8 8C6.89543 8 6 7.10457 6 6C6 4.89543 6.89543 4 8 4C9.10457 4 10 4.89543 10 6Z"
                        stroke="#999"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M13.33 14V13.33C13.33 11.49 11.84 10 10 10H6C4.16 10 2.67 11.49 2.67 13.33V14"
                        stroke="#999"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-[#1c1c1c] leading-[16.8px]">
                      Add to Shortlist
                    </p>
                    <p className="mt-1 text-xs text-[#717171] leading-[15px] tracking-[-0.15px] max-w-[177px] mx-auto">
                      Shortlist the creators you love then invite them all in one
                      go.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="px-4 pt-5 pb-0">
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-[#717171]">
                        Shortlisted
                      </span>
                      <span className="text-sm text-[#7a5cfa]">
                        ({shortlist.length})
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto px-4 pt-5">
                    <div className="flex flex-col gap-3">
                      <AnimatePresence>
                        {shortlist.map((id) => {
                          const c = creators.find((x) => x.id === id)!;
                          return (
                            <motion.div
                              key={id}
                              layout
                              initial={{ opacity: 0, scale: 0.5, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, x: 100, scale: 0.85 }}
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 25,
                                delay: 0.25,
                              }}
                              className="flex items-center justify-between h-12 px-3 bg-[#f9fafb] border-[0.5px] border-[#e3e4e6] rounded-xl"
                            >
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 shrink-0 rounded-full overflow-hidden border-2 border-white drop-shadow-[0px_4px_7px_rgba(0,0,0,0.08)]">
                                  <AvatarContent creator={c} />
                                </div>
                                <span className="text-sm font-semibold text-black">
                                  {c.name}
                                </span>
                                {c.verified && (
                                  <img
                                    src="/assets/icon-verified-blue.svg"
                                    alt=""
                                    className="w-3 h-3 shrink-0"
                                  />
                                )}
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.8 }}
                                onClick={() => removeFromShortlist(id)}
                                className="shrink-0 w-3 h-3 flex items-center justify-center cursor-pointer"
                              >
                                <svg
                                  width="10"
                                  height="10"
                                  viewBox="0 0 10 10"
                                  fill="none"
                                >
                                  <path
                                    d="M1 1L9 9M9 1L1 9"
                                    stroke="#999"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </motion.button>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              )}

              {/* Invite button */}
              <div className="px-4 pb-4">
                <motion.button
                  animate={{
                    backgroundColor:
                      shortlist.length > 0
                        ? "#7a5cfa"
                        : "rgba(122, 92, 250, 0.2)",
                  }}
                  transition={{ duration: 0.3 }}
                  whileHover={shortlist.length > 0 ? { scale: 1.02 } : {}}
                  whileTap={shortlist.length > 0 ? { scale: 0.98 } : {}}
                  className="w-full h-10 rounded-xl flex items-center justify-center cursor-pointer"
                >
                  <span className="text-sm font-medium text-white leading-5">
                    {shortlist.length > 0
                      ? `Invite (${shortlist.length})`
                      : "Invite"}
                  </span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rematch Modal */}
      <AnimatePresence>
        {showRematch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center"
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowRematch(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-[539px] bg-[#f9fafb] border-[0.5px] border-[#d5d5d5] rounded-[20px] overflow-hidden shadow-[0px_20px_48px_rgba(0,0,0,0.16)]"
            >
              <AnimatePresence mode="wait">
                {rematchSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex flex-col items-center justify-center h-[432px]"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-[#daf3d9] flex items-center justify-center"
                    >
                      <motion.svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                      >
                        <motion.path
                          d="M20 6L9 17L4 12"
                          stroke="#22c55e"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.4, delay: 0.3 }}
                        />
                      </motion.svg>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      className="mt-5 text-lg font-bold text-[#1c1c1c]"
                    >
                      Preferences submitted!
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                      className="mt-2 text-sm text-[#717171]"
                    >
                      Finding better matches for you...
                    </motion.p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Header - 56px */}
                    <div className="flex items-center h-[56px] px-6">
                      <div className="flex items-center gap-3">
                        <span className="text-base font-bold text-[#1c1c1c] leading-5">
                          Rematch Preferences
                        </span>
                        <span className="text-base font-extrabold text-[#7a5cfa]">
                          {rematchStep + 1}/3
                        </span>
                      </div>
                      <button
                        onClick={() => setShowRematch(false)}
                        className="ml-auto w-4 h-4 flex items-center justify-center cursor-pointer"
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M1 1L11 11M11 1L1 11"
                            stroke="#1c1c1c"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Progress bar - 1px line */}
                    <div className="h-px w-full bg-[#ebebeb]">
                      <motion.div
                        className="h-full bg-[#7a5cfa]"
                        initial={{ width: "33.33%" }}
                        animate={{ width: `${((rematchStep + 1) / 3) * 100}%` }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </div>

                    {/* Question content */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={rematchStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col items-center"
                      >
                        {/* Title */}
                        <div className="w-[491px] flex flex-col gap-2 mt-8">
                          <p className="text-base font-semibold text-[#1c1c1c]">
                            {rematchQuestions[rematchStep].title}
                          </p>
                          <p className="text-base text-[#717171] leading-5">
                            {rematchQuestions[rematchStep].subtitle}
                          </p>
                        </div>

                        {/* Text Input */}
                        <textarea
                          value={rematchAnswers[rematchStep]}
                          onChange={(e) => {
                            const next = [...rematchAnswers];
                            next[rematchStep] = e.target.value;
                            setRematchAnswers(next);
                          }}
                          placeholder={rematchQuestions[rematchStep].placeholder}
                          className="mt-4 w-[491px] h-[141px] px-4 py-[14px] bg-white border border-[#ddd] rounded-xl text-base text-[#1c1c1c] placeholder:text-[#b0b0b0] resize-none outline-none focus:border-[#7a5cfa] transition-colors"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Footer actions */}
                    <div className="flex items-center justify-end gap-6 h-[94px] pl-8 pr-6">
                      <button
                        onClick={() => {
                          if (rematchStep > 0) {
                            setRematchStep((s) => s - 1);
                          } else {
                            setShowRematch(false);
                          }
                        }}
                        className="text-sm font-medium text-[#717171] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={rematchStep < 2 ? handleRematchNext : handleRematchSubmit}
                        className="w-[197px] h-[44px] flex items-center justify-center bg-[#7a5cfa] rounded-[12px] cursor-pointer"
                      >
                        <span className="text-sm font-medium text-white">
                          {rematchStep < 2 ? "Next" : "Submit"}
                        </span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
