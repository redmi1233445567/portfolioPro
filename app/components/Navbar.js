"use client";

import { MoveLeft, MoveUpLeft, X } from "lucide-react";
import { useEffect, useState } from "react";
import BackgroundAudio from "./BackgroundAudio";

const NAV_ITEMS = [
  { label: "نبذة عني", id: "about" },
  { label: "المهارات التقنية", id: "skill" },
  { label: "أبرز المشاريع", id: "proj" },
  { label: "المسار والتطور", id: "road" },
];

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  const phone = "201223690246";
  const message = encodeURIComponent(
    "مرحباً، أود التواصل معك بخصوص الأعمال والمشاريع."
  );
  const whatsappUrl = `https://wa.me/${phone}?text=${message}`;

  // إغلاق قائمة الموبايل بزر Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // تمييز الرابط الخاص بالسكشن الظاهر حالياً
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setNavOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 md:px-10 lg:px-16">
        {/* الشعار والاسم */}
        <a
          href="#"
          className="group flex items-center gap-3.5 text-2xl font-semibold sm:text-3xl"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-white text-base font-bold text-black shadow-[0_0_25px_-4px_#0070F3] transition-transform duration-300 group-hover:scale-105">
            AS
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-black bg-[#00E599]" />
          </span>
          <span className="tracking-tight text-white">أحمد سيد</span>
        </a>

        {/* روابط الديسكتوب */}
        <nav className="hidden items-center gap-7 font-mono text-sm md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 transition-colors duration-200 ${
                  isActive
                    ? "text-white font-medium"
                    : "text-[#a1a1aa] hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 right-0 h-0.5 rounded-full bg-[#0070F3] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* زر التواصل في الديسكتوب */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 font-mono text-sm font-bold text-black shadow-[0_0_25px_rgba(0,112,243,0.25)] transition-all hover:bg-neutral-200 md:inline-flex"
        >
          تواصل معي
          <MoveUpLeft className="h-4 w-4" />
        </a>
        {/* زر فتح/إغلاق قائمة الموبايل */}
        <button
          type="button"
          onClick={() => setNavOpen((prev) => !prev)}
          aria-expanded={navOpen}
          aria-label={navOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-[#0a0a0a] text-white transition-colors hover:border-white/25 hover:bg-white/5 md:hidden cursor-pointer"
        >
          {navOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 bg-white" />
              <span className="h-0.5 w-5 bg-white" />
              <span className="h-0.5 w-3.5 bg-neutral-400" />
            </span>
          )}
        </button>
      </div>

      {/* قائمة الموبايل المنسدلة */}
      {navOpen && (
        <div className="border-t border-white/10 bg-[#0a0a0a]/95 px-6 py-5 font-mono text-sm backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`rounded-lg px-3 py-2 transition-colors ${
                    isActive
                      ? "bg-white/10 font-semibold text-white"
                      : "text-[#a1a1aa] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 flex items-center justify-between rounded-xl border border-[#00E599]/30 bg-[#00E599]/10 px-4 py-3 font-semibold text-[#00E599] transition-colors hover:bg-[#00E599]/15"
            >
              <span>تواصل معي</span>
              <MoveLeft className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
