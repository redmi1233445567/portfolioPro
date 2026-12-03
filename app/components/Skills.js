import { Cpu, Layout, Server, Sparkle } from "lucide-react";

export default function Skills() {
  return (
    <div
      id="skill"
      className="py-20 sm:py-28 border-t border-b border-neutral-900 bg-[#030303]"
    >
      <div className="max-w-6xl flex flex-col justify-center items-center mx-auto px-4 sm:px-6">
        <p className="bg-[#00E599]/10 flex text-s border border-[#00E599]/30 text-[#00E599] rounded-md font-semibold items-center py-1 px-3 gap-2">
          <Cpu className="w-3" />
          الترسانة التقنية
        </p>
        <p className="text-5xl font-bold my-5 max-md:text-4xl">
          المهارات والأدوات التي أتقنها
        </p>
        <p className="text-[18px] text-[#a1a1aa] font-semibold">
          تقنيات حديثة ومختارة بعناية لبناء منتجات رقمية موثوقة وسريعة.
        </p>
        <div className="my-20 flex justify-between flex-wrap max-lg:gap-4">
          <div className="rounded-2xl bg-[#0a0a0a] group/icon hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all py-6 px-14 font-mono text-sm sm:text-base w-[32%] max-lg:w-full">
            <div className="bg-[#0070F3]/10 p-2 group-hover/icon:shadow-[0_0_55px_-10px_#0070F3] w-fit rounded-md border border-[#0070F3]/30 mb-7 text-[#0070F3]">
              <Layout className="w-9 h-9" />
            </div>
            <p className="text-[22px] font-bold my-3">
              تطوير الواجهات (Frontend)
            </p>
            <p className="text-[16px] font-semibold text-[#a1a1aa] mb-5">
              تصميم واجهات تفاعلية حديثة تدعم تجربة مستخدم سلسة وسريعة.
            </p>
            <div className="flex flex-wrap my-4 text-[#e5e5e5] gap-3 items-center">
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#0070F3]">
                HTML5
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#0070F3]">
                CSS3
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#0070F3]">
                JavaScript (ES6+)
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#0070F3]">
                Next.js
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#0070F3]">
                Tailwind CSS
              </span>
            </div>
          </div>
          <div className="rounded-2xl bg-[#0a0a0a] group/icon hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all py-6 px-14 font-mono text-sm sm:text-base w-[32%] max-lg:w-full">
            <div className="bg-[#00E599]/10 p-2 group-hover/icon:shadow-[0_0_55px_-10px_#00E599] w-fit rounded-md border border-[#00E599]/30 mb-7 text-[#00E599]">
              <Server className="w-9 h-9" />
            </div>
            <p className="text-[22px] font-bold my-3">
              الأنظمة الخلفية (Backend)
            </p>
            <p className="text-[16px] font-semibold text-[#a1a1aa] mb-5">
              بناء الخوادم، قواعد البيانات، وواجهات البرمجة الآمنة عالية الأداء.
            </p>
            <div className="flex flex-wrap my-4 text-[#e5e5e5] gap-3 items-center">
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#00E599]">
                Node.js
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#00E599]">
                Express.js
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#00E599]">
                MongoDB
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#00E599]">
                JWT Auth
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#00E599]">
                REST APIs
              </span>
            </div>
          </div>
          <div className="rounded-2xl bg-[#0a0a0a] group/icon hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all py-6 px-14 font-mono text-sm sm:text-base w-[32%] max-lg:w-full">
            <div className="bg-[#7928CA]/10 p-2 group-hover/icon:shadow-[0_0_55px_-10px_#7928CA] w-fit rounded-md border border-[#7928CA]/30 mb-7 text-[#7928CA]">
              <Sparkle className="w-9 h-9" />
            </div>
            <p className="text-[22px] font-bold my-3">
              الذكاء الاصطناعي والأدوات
            </p>
            <p className="text-[16px] font-semibold text-[#a1a1aa] mb-5">
              تطوير تطبيقات الذكاء الاصطناعي وإدارة بيئات العمل والنسخ البرمجية.
            </p>
            <div className="flex flex-wrap my-4 text-[#e5e5e5] gap-3 items-center">
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#7928CA]">
                Git & GitHub
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#7928CA]">
                Ubuntu Linux
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#7928CA]">
                OpenAI API
              </span>
              <span className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all hover:border-[#7928CA]">
                Cloude AI
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
