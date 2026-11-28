"use client";

import React, { useEffect } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export function Toast({
  message,
  type = "success",
  isOpen,
  onClose,
  duration = 3000,
}: ToastProps) {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1D9BF0] text-white shadow-lg text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-200"
    >
      {type === "success" && <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />}
      {type === "error" && <AlertCircle className="w-4 h-4 shrink-0 text-white" />}
      <span>{message}</span>
      <button
        onClick={onClose}
        aria-label="Close notification"
        className="p-0.5 rounded-full hover:bg-white/20 transition-colors ml-1 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
