"use client";
import {
  Atom,
  Database,
  Download,
  Layers,
  Server,
  Triangle,
} from "lucide-react";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <div className="my-17.5 flex flex-col items-center justify-center gap-5 max-md:px-10">
      <div className="flex py-2 px-4 border max-md:text-[12px] items-center border-[#00E599]/40 rounded-3xl shadow-[0_0_55px_-14px_#00E599] text-[#00E599] gap-3">
        <span className="relative flex size-3 z-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E599] "></span>
          <span className="relative inline-flex size-3 rounded-full bg-[#00E599]"></span>
        </span>
        <p className="border-l-[#00E599] border-l pl-5">
          متاح للعمل والمشاريع الحرة
        </p>
        <p>Available Now</p>
      </div>
      <p className="text-[56px] max-md:text-4xl font-bold text-center">
        أحمد سيد — نبني المستقبل
      </p>
      <h1 className="text-4xl max-md:text-xl md:text-6xl font-bold text-white">
        <TypeAnimation
          sequence={[
            "Full-Stack Web Developer",
            1500, // اكتب الجملة واستنى 1.5 ثانية
            "Next.js & Node.js Specialist",
            1500,
          ]}
          wrapper="span"
          speed={50} // سرعة الكتابة
          repeat={Infinity} // تكرار لا نهائي
          className="bg-linear-to-r from-[#0070F3] via-[#00E599] to-[#7928CA] bg-size-[200%_auto] bg-clip-text text-transparent animate-gradient-x"
        />
      </h1>
      <p className="text-center text-[32px] max-md:text-2xl text-[#a1a1aa] max-w-250 font-semibold">
        أصمم وأطور تطبيقات ويب متكاملة فائقة السرعة، وأدمج تقنيات{" "}
        <span className="text-white border-b border-b-[#0070F3]">
          الذكاء الاصطناعي (AI)
        </span>{" "}
        مع الأنظمة السحابية الحديثة لبناء منتجات رقمية استثنائية.
      </p>
      <div className="flex gap-6 max-md:flex-col mt-9 max-md:w-full">
        <a
          href="https://github.com/redmi1233445567"
          target="_blank"
          className="flex justify-center gap-4 shadow-[0_0_55px_-20px_white] hover:bg-white/90 transition-all hover:scale-105 bg-white text-black items-center text-[32px] font-semibold px-5 py-2 rounded-md cursor-pointer"
        >
          استكشف اعمالي <Layers />
        </a>
        <div className="p-px rounded-md bg-linear-to-r from-[#0070F3] via-[#00E599] to-[#7928CA]">
          <button className="flex w-full justify-center gap-4 bg-black hover:bg-black/80  transition-all items-center text-[32px] font-semibold px-5 py-2 rounded-md cursor-pointer">
            <Download className="text-[#00E599]" />
            تحميل السيرة الذاتية (CV)
          </button>
        </div>
      </div>
      <div className="mt-16 border-t border-t-[#27272a] w-[70%] p-9 mx-16 flex flex-col items-center gap-8">
        <p className="tracking-widest text-[11px] text-[#a1a1aa] text-center">
          POWERED BY MODERN ARCHITECTURE
        </p>
        <div className="flex gap-10 text-[16px] text-[#A3A3A3] font-semibold flex-wrap justify-center ">
          <div className="flex gap-2 hover:text-[#0070F3] transition-colors">
            <Triangle />
            Next.js
          </div>
          <div className="flex gap-2 hover:text-[#00E599] transition-colors">
            <Atom />
            React
          </div>
          <div className="flex gap-2 hover:text-[#00E599] transition-colors">
            <Server />
            Node.js
          </div>
          <div className="flex gap-2 hover:text-[#00E599] transition-colors">
            <Database />
            MongoDB
          </div>
        </div>
      </div>
    </div>
  );
}
