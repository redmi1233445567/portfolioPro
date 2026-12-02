import { IceCream } from "lucide-react"; // تأكد من تثبيت مكتبة lucide-react إن لم تكن مثبتة

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-black/80 py-6 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-right">
        <p className="text-xs text-neutral-400">
          جميع الحقوق محفوظة © 2026{" "}
          <span className="font-bold text-white">HmadaRedmi</span>
        </p>

        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-neutral-900/50 px-3 py-1.5 shadow-inner">
          <IceCream className="h-4 w-4 text-white animate-pulse" />
          <span className="text-xs font-medium tracking-wide text-neutral-300">
            I Scream{" "}
          </span>
        </div>
      </div>
    </footer>
  );
}
