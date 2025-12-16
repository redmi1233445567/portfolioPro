"use client";

import { useEffect, useRef, useState } from "react";
import { Atom, DatabaseArrowDown, LucideZap, UserCheck } from "lucide-react";

const TRACKS = ["/audio/song1 (1).mp3", "/audio/song1 (2).mp3"];

// إنشاء نبضة صدى صناعية ناعمة للـ ConvolverNode
function createReverbImpulse(audioCtx, duration = 1.6, decay = 2.6) {
  const sampleRate = audioCtx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const impulse = audioCtx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const progress = i / length;
      channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - progress, decay);
    }
  }
  return impulse;
}

export default function Hint() {
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const setupAmbientReverb = () => {
    const audio = audioRef.current;
    if (!audio || audioCtxRef.current) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const source = ctx.createMediaElementSource(audio);

    // فلتر خفض الترددات العالية لإعطاء إحساس البعد في الخلفية
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 1450;
    lowpass.Q.value = 0.7;

    // مستوى الصوت الأساسي المنخفض
    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.22;

    // الصدى (Reverb)
    const convolver = ctx.createConvolver();
    convolver.buffer = createReverbImpulse(ctx, 1.7, 2.8);

    // مستوى الصدى الخلفي
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.28;

    source.connect(lowpass);

    lowpass.connect(dryGain);
    dryGain.connect(ctx.destination);

    lowpass.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(ctx.destination);

    audioCtxRef.current = ctx;
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // لما trackIndex يتغير أثناء التشغيل، حمّل وشغّل التراك الجديد
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();

    if (isPlaying) {
      audio.play().catch((err) => {
        console.error("تعذر تشغيل المقطع التالي:", err);
      });
    }
  }, [trackIndex]);

  const handleToggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setupAmbientReverb();

    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      await audioCtxRef.current.resume();
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("تعذر تشغيل الصوت:", err);
      }
    }
  };

  const handleTrackEnded = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  return (
    <div
      id="about"
      className="flex justify-center w-full gap-20 items-center max-lg:flex-col max-lg:px-10 my-40 max-md:my-20"
    >
      {/* شلنا loop عشان ينتقل من الأغنية الأولى للثانية، وبعدها يرجع للأولى تلقائياً */}
      <audio
        ref={audioRef}
        src={TRACKS[trackIndex]}
        preload="none"
        crossOrigin="anonymous"
        onEnded={handleTrackEnded}
      />

      <div
        dir="ltr"
        className="rounded-2xl bg-[#0a0a0a] max-lg:w-full hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all py-6 px-14 max-md:px-4 font-mono text-sm sm:text-base hover:shadow-[0_0_55px_-35px_#0070F3]"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-800/80">
          <span className="text-neutral-500 text-xs sm:text-sm">
            ahmed.profile.js
          </span>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
            <span
              role="button"
              tabIndex={0}
              onClick={handleToggleAudio}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleToggleAudio();
                }
              }}
              title={
                isPlaying
                  ? `إيقاف الصوت (مقطع ${trackIndex + 1}/${TRACKS.length})`
                  : `تشغيل الصوت (مقطع ${trackIndex + 1}/${TRACKS.length})`
              }
              aria-label={isPlaying ? "إيقاف الصوت" : "تشغيل الصوت"}
              className={`w-3 h-3 rounded-full bg-[#ffbd2e] cursor-pointer transition-transform hover:scale-125 ${
                isPlaying ? "ring-2 ring-[#ffbd2e]/60 scale-110" : ""
              }`}
            ></span>
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
          </div>
        </div>

        {/* Code Body */}
        <pre className="leading-relaxed text-neutral-300 overflow-x-auto max-md:text-[12px]">
          <code>
            <span className="text-[#7928CA]">export const</span>{" "}
            <span className="text-[#00E599]">developer</span> = {"{\n"}
            {"  "}
            <span className="text-neutral-300">name</span>:{" "}
            <span className="text-white">&quot;Ahmed Sayed&quot;</span>,{"\n"}
            {"  "}
            <span className="text-neutral-300">role</span>:{" "}
            <span className="text-[#0070F3]">
              &quot;Front End & Back End&quot;
            </span>
            ,{"\n"}
            {"  "}
            <span className="text-neutral-300">location</span>:{" "}
            <span className="text-white">&quot;Alexandria, Egypt&quot;</span>,
            {"\n"}
            {"  "}
            <span className="text-neutral-300">focus</span>: [{"\n"}
            {"    "}
            <span className="text-white">&quot;Scalable Web Apps&quot;</span>,
            {"\n"}
            {"    "}
            <span className="text-white">
              &quot;RESTful APIs & Databases&quot;
            </span>
            ,{"\n"}
            {"    "}
            <span className="text-white">&quot;Front & Back&quot;</span>
            {"\n"}
            {"  "}],{"\n"}
            {"  "}
            <span className="text-neutral-300">availableForWork</span>:{" "}
            <span className="text-[#00E599] font-semibold">true</span>
            {"\n"}
            {"};"}
          </code>
        </pre>
      </div>
      <div className="w-150 max-lg:w-full">
        <div className="bg-[#0070F3]/10 w-fit px-2 py-0.5 text-[#0070F3] text-[16px] flex gap-2 font-semibold items-center rounded-md border border-[#0070F3]/40">
          <UserCheck />
          نبذة عني
        </div>
        <p className="text-5xl font-bold my-7 max-md:text-4xl">
          بناء مواقع متجاوبة وسريعة، وتعامل ذكي مع تقنيات الذكاء الاصطناعي.
        </p>
        <p className="text-lg text-[#a1a1aa] font-semibold">
          أنا <span className="text-white">أحمد سيد</span>، مطور ويب شامل
          (Full-Stack Developer) . أجمع بين بناء واجهات مستخدم عصرية وسريعة
          الاستجابة، وتطوير أنظمة خلفية آمنة وقابلة للتوسع، مع توظيف نماذج
          الذكاء الاصطناعي لأتمتة المهام وتعزيز تجربة المستخدم.
        </p>
        <div className="flex justify-between mt-7 flex-wrap max-md:gap-4">
          <div className="bg-[#0a0a0a] px-5 py-3 w-[32%] max-md:w-full rounded-md text-xs border border-neutral-800/80 hover:border-[#0070F3]/80 transition-all">
            <div className="flex gap-3 items-center text-[#0070F3]">
              <Atom className="w-5" />
              Front-End
            </div>
            <p className="font-bold text-[28px] my-1">واجه مثالية</p>
            <p className="text-[#a1a1aa]">تصلح لجميع الشاشات</p>
          </div>
          <div className="bg-[#0a0a0a] px-5 py-3 w-[32%] max-md:w-full rounded-md text-xs border border-neutral-800/80 hover:border-[#7928CA]/80 transition-all">
            <div className="flex gap-3 items-center text-[#7928CA]">
              <DatabaseArrowDown className="w-5" />
              Back-End
            </div>
            <p className="font-bold text-[28px] my-1">ادارة جيد</p>
            <p className="text-[#a1a1aa]">حلول ذكية ومرنة</p>
          </div>
          <div className="bg-[#0a0a0a] px-5 py-3 w-[32%] max-md:w-full rounded-md text-xs border border-neutral-800/80 hover:border-[#00E599]/80 transition-all">
            <div className="flex gap-3 items-center text-[#00E599]">
              <LucideZap className="w-5" />
              MODERN UI
            </div>
            <p className="font-bold text-[28px] my-1">أداء فائق</p>
            <p className="text-[#a1a1aa]">تصميم متجاوب وسريع</p>
          </div>
        </div>
      </div>
    </div>
  );
}
