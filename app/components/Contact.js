"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  X,
} from "lucide-react";

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name")?.toString().trim() || "",
      email: formData.get("email")?.toString().trim() || "",
      projectType: formData.get("projectType")?.toString().trim() || "",
      details: formData.get("details")?.toString().trim() || "",
    };

    try {
      const res = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        form.reset();
        showToast("success", "تم إرسال رسالتك بنجاح! هتواصل معاك في أقرب وقت.");
      } else {
        showToast("error", data.error || "تعذر إرسال الرسالة، حاول مرة أخرى.");
      }
    } catch {
      showToast("error", "حدث خطأ في الاتصال بالخادم.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      id="contact"
      className="flex w-full justify-center items-center relative my-28 px-10 max-sm:px-4"
    >
      {toast.show && (
        <div
          className={`fixed bottom-6 left-6 z-[9999] flex items-center gap-3 rounded-2xl bg-[#0a0a0a] border px-5 py-4 font-mono text-sm shadow-2xl transition-all duration-300 ${
            toast.type === "success"
              ? "border-[#00E599]/40 text-white shadow-[0_0_30px_rgba(0,229,153,0.15)]"
              : "border-red-500/40 text-white shadow-[0_0_30px_rgba(239,68,68,0.15)]"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#00E599] shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          )}
          <p className="text-xs sm:text-sm">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToast((prev) => ({ ...prev, show: false }))}
            className="text-neutral-500 hover:text-white transition-colors mr-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex gap-24 rounded-2xl bg-[#0a0a0a] hover:bg-[#0a0a0a]/20 border border-neutral-800/80 hover:border-white/20 transition-all py-12 max-lg:flex-col px-14 max-sm:px-6 font-mono text-sm sm:text-base">
        <div className="w-[38%] max-lg:w-full">
          <div className="flex w-fit py-2 px-4 border bg-[#00E599]/10 text-sx font-semibold items-center border-[#00E599]/40 rounded-3xl text-[#00E599] gap-3">
            <span className="relative flex size-3 z-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E599]"></span>
              <span className="relative inline-flex size-3 rounded-full bg-[#00E599]"></span>
            </span>
            <p>متاح لاستقبال المشاريع</p>
          </div>
          <p className="text-3xl font-bold my-7">
            جاهز لتحويل فكرتك إلى واقع برمجي؟
          </p>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            تواصل معي لمناقشة مشروعك القادم في تطوير الويب الشامل .
          </p>
          <div className="flex gap-5 mb-3 mt-10 items-center text-[14px]">
            <div className="w-11 h-11 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#0070F3]">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs text-neutral-500">البريد الإلكتروني</p>
              <p className="mb-0 pb-0">hmadaredmi7@gmail.com</p>
            </div>
          </div>
          <div className="flex gap-5 items-center text-[14px]">
            <div className="w-11 h-11 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#00E599]">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs text-neutral-500">الموقع</p>
              <p>الاسكندرية، مصر(متاح عن بعد)</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-xs font-semibold text-neutral-400 mb-2"
                htmlFor="name"
              >
                الاسم بالكامل
              </label>
              <input
                type="text"
                id="name"
                name="name"
                disabled={isLoading}
                className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#0070F3] transition-colors disabled:opacity-50"
                required
                placeholder="أدخل اسمك"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold text-neutral-400 mb-2"
                htmlFor="mail"
              >
                البريد الإلكتروني
              </label>
              <input
                type="email"
                id="mail"
                name="email"
                disabled={isLoading}
                className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#0070F3] transition-colors disabled:opacity-50"
                required
                placeholder="name@company.com"
              />
            </div>
          </div>
          <div>
            <label
              className="block text-xs font-semibold text-neutral-400 mb-2"
              htmlFor="proj"
            >
              نوع المشروع
            </label>
            <input
              type="text"
              id="proj"
              name="projectType"
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#0070F3] transition-colors disabled:opacity-50"
              required
              placeholder="تطبيق Full-Stack / Backend / Frontend"
            />
          </div>
          <div>
            <label
              className="block text-xs font-semibold text-neutral-400 mb-2"
              htmlFor="mass"
            >
              تفاصيل الرسالة
            </label>
            <textarea
              rows={4}
              required
              name="details"
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#0070F3] transition-colors disabled:opacity-50"
              id="mass"
              placeholder="اشرح فكرتك أو متطلبات مشروعك باختصار..."
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 rounded-xl bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,112,243,0.25)] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-[#0070F3]" />
                جاري إرسال الرسالة...
              </>
            ) : (
              <>
                إرسال الرسالة الآن <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
