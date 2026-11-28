"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, ContactFormData } from "@/lib/schema";
import { Profile } from "@/content/portfolio";
import { Button } from "./ui/Button";
import { SectionHeading } from "./ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website_hp: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        setSubmitStatus({
          type: "success",
          message:
            result.message ||
            "Thank you! Your message has been sent successfully.",
        });
        reset(); // Clear form only on success
      } else {
        setSubmitStatus({
          type: "error",
          message:
            result.error ||
            "Failed to send your message. Please try contacting directly via email.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network connection error. Please try sending via your email client.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#0a0a0a]"
      data-purpose="contact-compose"
    >
      <SectionHeading
        icon={<Mail className="w-3.5 h-3.5 text-[#1D9BF0]" />}
        title="Direct Inquiry &amp; Collaboration"
      />

      {/* Compose Box */}
      <div className="p-4 border-b border-[#2F3336]">
        <div className="flex gap-3">
          {/* Mini Avatar */}
          <div className="w-10 h-10 rounded-full bg-[#15181C] border border-[#2F3336] overflow-hidden shrink-0 relative select-none">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Form Area */}
          <div className="flex-1 min-w-0">
            <div className="text-xs text-[#8B98A5] mb-2.5 flex items-center gap-1 font-medium">
              <span>Send direct inquiry to</span>
              <span className="text-[#1D9BF0]">@{profile.handle || "developer"}</span>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-3"
              noValidate
            >
              {/* Honeypot field (hidden from genuine users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_hp">Do not fill this field</label>
                <input
                  id="website_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website_hp")}
                />
              </div>

              {/* Name & Email Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    disabled={isSubmitting}
                    className="w-full bg-transparent border border-[#2F3336] rounded-xl px-3 py-2 text-sm text-[#E7E9EA] placeholder-[#71767B] focus:outline-none focus:border-[#1D9BF0] focus:ring-1 focus:ring-[#1D9BF0] transition-colors disabled:opacity-50"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-rose-400 text-xs mt-1" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Your Email Address"
                    disabled={isSubmitting}
                    className="w-full bg-transparent border border-[#2F3336] rounded-xl px-3 py-2 text-sm text-[#E7E9EA] placeholder-[#71767B] focus:outline-none focus:border-[#1D9BF0] focus:ring-1 focus:ring-[#1D9BF0] transition-colors disabled:opacity-50"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-rose-400 text-xs mt-1" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <textarea
                  rows={3}
                  placeholder="What's your project about? Drop a message..."
                  disabled={isSubmitting}
                  className="w-full bg-transparent border border-[#2F3336] rounded-xl p-3 text-sm text-[#E7E9EA] placeholder-[#71767B] focus:outline-none focus:border-[#1D9BF0] focus:ring-1 focus:ring-[#1D9BF0] resize-none transition-colors disabled:opacity-50"
                  {...register("message")}
                />
                {errors.message && (
                  <p className="text-rose-400 text-xs mt-1" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {submitStatus && (
                <div
                  aria-live="polite"
                  className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                    submitStatus.type === "success"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                      : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              {/* Compose Action Bottom Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-[#2F3336]/60">
                <span className="text-xs text-[#8B98A5]">
                  Or email directly via mail client
                </span>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 mr-1.5" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Quick Social Contact Strip */}
      <div className="p-4 bg-[#050505] border-b border-[#2F3336] flex flex-wrap items-center justify-between gap-3 text-xs text-[#8B98A5]">
        <div className="flex items-center gap-4">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D9BF0] flex items-center gap-1.5 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D9BF0] flex items-center gap-1.5 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-[#1D9BF0] flex items-center gap-1.5 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{profile.email}</span>
          </a>
        </div>

        <div className="text-[11px] text-[#71767B]">
          Direct Reply: {profile.email}
        </div>
      </div>
    </section>
  );
}
