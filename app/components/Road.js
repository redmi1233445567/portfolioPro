import { GitCommit } from "lucide-react";

export default function Road() {
  return (
    <div
      id="road"
      className="py-20 sm:py-28 border-t border-b border-neutral-900 bg-[#030303]"
    >
      <div className="max-w-6xl flex flex-col justify-center items-center mx-auto px-4 sm:px-6">
        <p className="bg-[#0070F3]/10 flex text-s border border-[#0070F3]/30 text-[#0070F3] rounded-md font-semibold items-center py-1 px-3 gap-2">
          <GitCommit className="w-3" />
          معرض الأعمال
        </p>
        <p className="text-5xl font-bold mt-7 mb-20 max-md:text-4xl">
          المسار المهني والتعليمي
        </p>
        <div className=" relative translate-x-[10%] max-lg:translate-x-0 flex w-full justify-end">
          <div className=" absolute right-[18%] max-lg:right-[10%] ">
            <div className="translate-x-[50%] top-1.5 w-4 h-4 rounded-full bg-[#00E599] ring-4 ring-black shadow-[0_0_15px_#00E599]"></div>
            <div className="h-50 w-0.5 bg-neutral-900 max-sm:h-60"></div>
            <div className="translate-x-[50%] top-1.5 w-4 h-4 rounded-full bg-[#0070F3] ring-4 ring-black shadow-[0_0_15px_#0070F3]"></div>
            <div className="h-50 max-sm:h-60 w-0.5 bg-neutral-900"></div>
            <div className="translate-x-[50%] top-1.5 w-4 h-4 rounded-full bg-[#7928CA] ring-4 ring-black shadow-[0_0_15px_#7928CA]"></div>
            <div className="h-44 w-0.5 bg-neutral-900"></div>
          </div>
          <div className="flex flex-col items-center  gap-10">
            <div className="rounded-2xl bg-[#0a0a0a]  hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all  font-mono text-sm sm:text-base w-[90%] max-xl:w-[70%] p-7 max-sm:p-3 hover:shadow-[0_0_55px_-35px_#00E599]">
              <div className="flex justify-between items-center text-s max-sm:text-[10px] text-neutral-400 mb-5">
                <p className="bg-[#00E599]/10 flex text-xs border border-[#00E599]/30 text-[#00E599] rounded-md font-semibold items-center py-1 px-3 gap-2">
                  2026 - الآن
                </p>
                <p>Full-Stack & AI</p>
              </div>
              <p className="text-xl font-bold mb-4">
                التوسع في استخدام الذكاء الاصطناعي
              </p>
              <p className="text-neutral-400 text-xs">
                بناء تطبيقات ويب متكاملة باستخدام Node.js و Express و MongoDB،
                بالتوازي مع إتقان ايتخدام الذكاء الاصطناعي مثل Cloude OpenAI
              </p>
            </div>
            <div className="rounded-2xl bg-[#0a0a0a] hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all  font-mono text-sm sm:text-base w-[90%] max-xl:w-[70%] p-7 max-sm:p-3 hover:shadow-[0_0_55px_-35px_#0070F3]">
              <div className="flex justify-between items-center text-s max-sm:text-[8px] text-neutral-400 mb-5">
                <p className="bg-[#0070F3]/10 flex text-xs max-sm:text-[8px] border border-[#0070F3]/30 text-[#0070F3] rounded-md font-semibold items-center py-1 px-3 gap-2">
                  2025 - 2026
                </p>
                <p>Web Systems & Backend</p>
              </div>
              <p className="text-xl font-bold mb-4">
                تطوير الأنظمة الإدارية وواجهات البرمجة (APIs)
              </p>
              <p className="text-neutral-400 text-xs">
                صميم وتطوير حلول برمجية حقيقية لإدارة الأعمال ومراكز الصيانة، مع
                التركيز على أمان البيانات (JWT) وسرعة استجابة الخوادم.
              </p>
            </div>
            <div className="rounded-2xl bg-[#0a0a0a] hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all  font-mono text-sm sm:text-base w-[90%] max-xl:w-[70%] p-7 max-sm:p-3 hover:shadow-[0_0_55px_-35px_#7928CA]">
              <div className="flex justify-between items-center text-s max-sm:text-[8px] text-neutral-400 mb-5 max-sm:text-xs">
                <p className="bg-[#7928CA]/10 flex text-xs max-sm:text-[8px] border border-[#7928CA]/30 text-[#7928CA] rounded-md font-semibold items-center py-1 px-3 gap-2">
                  الأساسيات والانطلاقة
                </p>
                <p>Frontend Engineering</p>
              </div>
              <p className="text-xl font-bold mb-4">
                إتقان تطوير الواجهات الأمامية الحديثة
              </p>
              <p className="text-neutral-400 text-xs">
                لتأسيس القوي في HTML5 و CSS3 و JavaScript المتقدمة (ES6+) وبناء
                واجهات تفاعلية متجاوبة باستخدام React و Next.js و Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
