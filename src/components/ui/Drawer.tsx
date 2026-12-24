"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

type Side = "left" | "right" | "top";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: Side;
  children: ReactNode;
}

const place: Record<Side, string> = {
  left: "inset-y-0 left-0 w-[min(85vw,22rem)]",
  right: "inset-y-0 right-0 w-[min(92vw,26rem)]",
  top: "inset-x-0 top-0 max-h-[85dvh]",
};

const hidden: Record<Side, { x?: string; y?: string }> ={ left: { x: "-100%" }, right: { x: "100%" }, top: { y: "-100%" } };

/** A native modal dialog gives focus trapping and an inert page behind it. */
function Sheet({ onClose, title, side = "right", children }: Omit<Props, "open">) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog?.close();
      opener?.focus();
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      aria-label={title}
      initial="closed"
      animate="open"
      exit="closed"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-cocoa backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        onClick={onClose}
        className="absolute inset-0 bg-cocoa/40"
      />
      <motion.div
        variants={{ closed: hidden[side], open: { x: 0, y: 0 } }}
        transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
        className={`absolute flex flex-col bg-cream shadow-2xl ${place[side]}`}
      >
        <div className="flex items-center justify-between border-b border-blush px-5 py-3">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
      </motion.div>
    </motion.dialog>
  );
}

export function Drawer({ open, ...props }: Props) {
  return <AnimatePresence>{open && <Sheet {...props} />}</AnimatePresence>;
}
