"use client";
import { Cpu, Folder, X } from "lucide-react";
import sal from "sal.js";
import front1 from "../../public/front1.png";
import front2 from "../../public/front2.png";
import front3 from "../../public/front3.png";
import front4 from "../../public/front4.png";
import full1 from "../../public/full1.png";
import full2 from "../../public/full2.png";
import full3 from "../../public/full3.png";
import full4 from "../../public/full4.png";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function Project() {
  const [data, setData] = useState([
    {
      id: 1,
      url: "https://e-commers-jade.vercel.app/",
      img: front1,
      color: "#00E599",
      pop: false,
      type: "MODERN FRONTEND UI",
      ele: "React + Tailwind",
      title: "موقع لعرض منتجات اثاث وطلبها من الموقع ",
      det: "منصة تقوم علي عرض الاثاث ويقوم العميل باختيار ما يشاء من الاثاث ويقوم بطلبه تم بناء المنصة بأحدث العناصر",
      items: ["JavaScript ES6", "Tailwind CSS", "React", "HTML5"],
      skill: [
        "أداء فائق وسرعة تحميل قياسية على جميع الأجهزة.",
        "تصميم متجاوب بالكامل علي جميع مقاسات الاجهزة",
        "مكونات قابلة لإعادة الاستخدام (Reusable UI Components).",
      ],
    },
    {
      id: 2,
      url: "https://port-theta-eight.vercel.app/",
      img: front2,
      color: "#0070F3",
      pop: false,
      type: "MODERN FRONTEND UI",
      ele: "React + Tailwind",
      title: "منصة لعرض بيانات والاعمال السابة ورأي العملاء",
      det: "منصة تقوم علي عرض احدث البيانات تعمل كسيرة ذاتية يقوم بعرض بياناته الشخصية واعماله بينيت بأحدث الادوات",
      items: ["JavaScript ES6", "Tailwind CSS", "React", "HTML5"],
      skill: [
        "أداء فائق وسرعة تحميل قياسية على جميع الأجهزة.",
        "تصميم متجاوب بالكامل علي جميع مقاسات الاجهزة",
        "مكونات قابلة لإعادة الاستخدام (Reusable UI Components).",
      ],
    },
    {
      id: 3,
      url: "https://to-do-next-seven.vercel.app/",
      img: front3,
      color: "#0070F3",
      pop: false,
      type: "MODERN FRONTEND UI",
      ele: "React + Tailwind",
      title: "منصة لاضافة المهمات اليومية",
      det: "منصة تقوم بأنشاء المهام اليومية مع فلترة كل المهام من منجزة لغير منجزة بنيت بأحدث الادوات",
      items: ["JavaScript ES6", "Tailwind CSS", "React", "HTML5"],
      skill: [
        "أداء فائق وسرعة تحميل قياسية على جميع الأجهزة.",
        "تصميم متجاوب بالكامل علي جميع مقاسات الاجهزة",
        "مكونات قابلة لإعادة الاستخدام (Reusable UI Components).",
      ],
    },
    {
      id: 4,
      url: "https://meddical-two.vercel.app/",
      img: front4,
      color: "#00E599",
      pop: false,
      type: "MODERN FRONTEND UI",
      ele: "React + Tailwind",
      title: "منصة لعيادات",
      det: "منصة عيادات تقوم بعرض مختلف الاطباء ويقوم العميل بحجز موعد مع الطبيب الذي يريده تصميم متجاوب وسريع",
      items: ["JavaScript ES6", "Tailwind CSS", "React", "HTML5"],
      skill: [
        "أداء فائق وسرعة تحميل قياسية على جميع الأجهزة.",
        "تصميم متجاوب بالكامل علي جميع مقاسات الاجهزة",
        "مكونات قابلة لإعادة الاستخدام (Reusable UI Components).",
      ],
    },
    {
      id: 5,
      url: "https://store-henna-one.vercel.app/",
      img: full1,
      color: "#7928CA",
      pop: false,
      type: "FULL-STACK SYSTEM",
      ele: "Next.js + Node.js",
      title: "منصة لحفظ عمليات الشراء وتخزين البضائع",
      det: "نظام متجر إلكتروني متكامل مع واجهة برمجة تطبيقات آمنة لإدارة المنتجات، سلة المشتريات، صلاحيات المستخدمين والمشرفين (RBAC)، وتصفية المنتجات الفورية.",
      items: ["MongoDB", "Express", "Node.js", "Next.js", "Tailwind CSS"],
      skill: [
        "حماية كاملة للمسارات عبر JWT و تشفير البيانات الحساسة.",
        "محرك بحث وفلترة متقدم حسب السعر والتصنيف والتقييم.",
        "هيكلة كود نظيفة قابلة للتوسع والصيانة المستمرة.",
      ],
    },
    {
      id: 6,
      url: "https://build-teal-seven.vercel.app/",
      img: full2,
      color: "#7928CA",
      pop: false,
      type: "FULL-STACK SYSTEM",
      ele: "Next.js + Node.js",
      title: "منصة تعيين عمال",
      det: "نظام متجر اللكتروني لعيين عمال للقيام باعمال بناء متنوعة",
      items: ["MongoDB", "Express", "Node.js", "Next.js", "Tailwind CSS"],
      skill: [
        "حماية كاملة للمسارات عبر JWT و تشفير البيانات الحساسة.",
        "محرك بحث وفلترة متقدم حسب السعر والتصنيف والتقييم.",
        "هيكلة كود نظيفة قابلة للتوسع والصيانة المستمرة.",
      ],
    },
    {
      id: 7,
      url: "https://electronics-wheat.vercel.app/",
      img: full3,
      color: "#0070F3",
      pop: false,
      type: "FULL-STACK SYSTEM",
      ele: "Next.js + Node.js",
      title: "منصة لتخزين قطع الغيار",
      det: "منصة متكاملة لإدارة مراكز صيانة الهواتف والحواسيب؛ تتضمن تتبع حالة الأجهزة لحظياً، إدارة قطع الغيار والمخزون، وإصدار فواتير العملاء مع لوحة تحكم متقدمة.",
      items: ["MongoDB", "Express", "Node.js", "Next.js", "Tailwind CSS"],
      skill: [
        "تحديث لحظي لحالة الصيانة وإشعارات تلقائية للعملاء.",
        "إدارة ذكية لقطع الغيار والمخزون مع تنبيهات الحد الأدنى.",
        "نظام صلاحيات متدرج (Admin, Technician, Receptionist).",
      ],
    },
    {
      id: 8,
      url: "https://estabrk-front.vercel.app/",
      img: full4,
      color: "#00E599",
      pop: false,
      type: "FULL-STACK SYSTEM",
      ele: "Next.js + Node.js",
      title: "منصة لتسجيل استلام الاجهزة",
      det: "نظام الكتروني لتسجيل استلامات الاجهزة مع متابعة العميل لاحدث تفاصيل الصيانة من خلال رقم الهاتف",
      items: ["MongoDB", "Express", "Node.js", "Next.js", "Tailwind CSS"],
      skill: [
        "حماية كاملة للمسارات عبر JWT و تشفير البيانات الحساسة.",
        "محرك بحث وفلترة متقدم حسب السعر والتصنيف والتقييم.",
        "هيكلة كود نظيفة قابلة للتوسع والصيانة المستمرة.",
      ],
    },
  ]);

  const isAnyPopOpen = data.some((item) => item.pop);
  const [fData, setFData] = useState(data);
  const [activeAll, setActiveAll] = useState(true);
  const [activeFull, setActiveFull] = useState(false);
  const [activeFront, setActiveFront] = useState(false);

  useEffect(() => {
    if (isAnyPopOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isAnyPopOpen]);

  useEffect(() => {
    const instance = sal({
      threshold: 0.01,
      once: true,
    });

    if (instance && typeof instance.refresh === "function") {
      instance.refresh();
    }

    return () => {
      if (instance && typeof instance.reset === "function") {
        instance.reset();
      }
    };
  }, [fData]);

  const openPop = (id) => {
    setFData((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, pop: true } : item))
    );
  };

  const closPop = (id) => {
    setFData((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, pop: false } : item))
    );
  };

  const filterData = (name) => {
    if (name == "all") {
      setFData(data);
      setActiveAll(true);
      setActiveFront(false);
      setActiveFull(false);
    } else if (name == "full") {
      setFData(data.filter((item) => item.type == "FULL-STACK SYSTEM"));
      setActiveAll(false);
      setActiveFront(false);
      setActiveFull(true);
    } else {
      setFData(data.filter((item) => item.type == "MODERN FRONTEND UI"));
      setActiveAll(false);
      setActiveFront(true);
      setActiveFull(false);
    }
  };

  return (
    <div id="proj" className="py-20 sm:py-28">
      <div className="max-w-6xl flex flex-col justify-center items-center mx-auto px-10 sm:px-6">
        <div className="flex justify-between w-full items-center mb-12 max-md:flex-col max-md:items-start max-md:gap-5">
          <div className="flex flex-col items-start gap-4">
            <p className="bg-[#7928CA]/10 flex text-s border border-[#7928CA]/30 text-[#7928CA] rounded-md font-semibold items-center py-1 px-3 gap-2">
              <Folder className="w-3" />
              معرض الأعمال
            </p>
            <p className="text-5xl font-bold max-md:text-4xl">
              أبرز المشاريع التطبيقية
            </p>
          </div>
          <div className="rounded-2xl bg-[#0a0a0a] border py-1 px-1 text-[#a1a1aa] border-neutral-800/80 items-center font-mono text-sm max-md:text-xs sm:text-base flex gap-7 max-md:gap-0">
            <p
              onClick={() => filterData("all")}
              className={`cursor-pointer hover:text-white transition-all py-3 px-6 ${
                activeAll ? "active" : ""
              } `}
            >
              الكل
            </p>
            <p
              onClick={() => filterData("full")}
              className={`cursor-pointer hover:text-white transition-all py-3 px-6 ${
                activeFull ? "active" : ""
              } `}
            >
              Full-Stack
            </p>
            <p
              onClick={() => filterData("front")}
              className={`cursor-pointer hover:text-white transition-all py-3 px-6 ${
                activeFront ? "active" : ""
              } `}
            >
              Frontend
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-y-9 w-full">
          {fData.map((pro, ind) => {
            return (
              <div
                key={pro.id}
                data-sal="slide-up"
                data-sal-duration="500"
                data-sal-delay={String((ind % 2) * 80)}
                data-sal-easing="ease-out"
                className="rounded-2xl relative z-0 bg-[#0a0a0a] flex flex-col overflow-hidden hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all font-mono text-sm sm:text-base w-[49%] max-lg:w-full"
              >
                <div
                  style={{ "--glow-color": pro.color }}
                  className="bg-linear-to-r from-[#0a0a0a] via-[color-mix(in_srgb,var(--glow-color)_10%,transparent)] to-[#0a0a0a] w-full flex justify-center items-center py-6"
                >
                  <Image
                    className="w-95 h-42.5 max-md:w-50 max-md:h-30 transition-all hover:scale-[103%]"
                    src={pro.img}
                    alt="Picture of the author"
                  />
                </div>
                <div className="flex justify-between px-7 max-md:px-2 mt-5 text-s font-mono max-md:text-[10px]">
                  <p
                    style={{ "--glow-color": pro.color }}
                    className="text-[color-mix(in_srgb,var(--glow-color),transparent)]"
                  >
                    {pro.type}
                  </p>
                  <p className="text-[#a1a1aa]">{pro.ele}</p>
                </div>
                <p className="text-3xl font-bold px-7 my-6 max-md:text-lg">
                  {pro.title}
                </p>
                <p className="text-sm text-[#a1a1aa] px-7 mb-5">{pro.det}</p>
                <div className="flex flex-wrap gap-2 px-7 mb-24">
                  {pro.items.map((item, ind) => (
                    <span
                      key={ind}
                      className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 transition-all"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => openPop(pro.id)}
                  className="flex gap-3 items-center absolute bottom-0 left-[50%] translate-x-[-50%] transition-all hover:bg-white/90 mb-7 mt-10 bg-white w-[90%] mx-auto text-black py-2 rounded-lg justify-center cursor-pointer"
                >
                  <Cpu />
                  المعمارية والتفاصيل
                </button>

                {/* pop */}
                {pro.pop &&
                  typeof document !== "undefined" &&
                  createPortal(
                    <div
                      onClick={() => closPop(pro.id)}
                      dir="rtl"
                      className="fixed w-full inset-0 z-9999 overflow-y-auto flex justify-center items-center h-full bg-black/60 backdrop-blur-xs p-4"
                    >
                      <div
                        onClick={(e) => e.stopPropagation()}
                        style={{ "--glow-color": pro.color }}
                        className="rounded-2xl flex-col shadow-[0_0_55px_-30px_color-mix(in_srgb,var(--glow-color),transparent)] bg-[#0a0a0a] border border-neutral-800/80 hover:border-white/20 transition-all py-6 px-14 max-md:px-6 font-mono text-sm sm:text-base max-lg:w-full"
                      >
                        <div className="flex justify-between mb-6 items-center">
                          <p
                            style={{ "--glow-color": pro.color }}
                            className="inline-block text-xs font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 mb-3 text-[color-mix(in_srgb,var(--glow-color),transparent)]"
                          >
                            {pro.type}
                          </p>
                          <p
                            onClick={() => closPop(pro.id)}
                            className="p-2 cursor-pointer transition-all rounded-lg bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
                          >
                            <X />
                          </p>
                        </div>
                        <p className="text-2xl font-bold my-3">{pro.title}</p>
                        <p className="text-sm text-[#a1a1aa] mb-5">{pro.det}</p>
                        <p className="text-[14px] font-bold mb-3">
                          أبرز المميزات التقنية:
                        </p>
                        {pro.skill.map((sk, ind) => {
                          return (
                            <div
                              key={ind}
                              className="flex items-center gap-2 pr-2 "
                            >
                              <div
                                style={{ "--glow-color": pro.color }}
                                className="bg-[color-mix(in_srgb,var(--glow-color),transparent)] translate-y-[-1.5px] w-2 h-2 rounded-full"
                              ></div>
                              <p>{sk}</p>
                            </div>
                          );
                        })}
                        <div className="flex gap-3 flex-wrap mt-20 border-t border-white/20 pt-4">
                          {pro.items.map((item, ind) => (
                            <span
                              key={ind}
                              className="py-1 px-3 bg-neutral-900/90 rounded-lg border border-neutral-800 "
                            >
                              {item}
                            </span>
                          ))}
                          <a
                            href={pro.url}
                            target="_blank"
                            className="px-4 cursor-pointer py-2 rounded-xl bg-white text-black font-bold text-xs hover:bg-neutral-200 transition-colors"
                          >
                            معاينة
                          </a>
                        </div>
                      </div>
                    </div>,
                    document.body
                  )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
