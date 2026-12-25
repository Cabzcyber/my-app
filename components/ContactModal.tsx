"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Send,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { contactMessageSchema } from "@/lib/contactSchema";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [showGmailWebFallback, setShowGmailWebFallback] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback(`Email: ${PROFILE.email}`);
    }
  };

  const buildGmailComposeUrl = () => {
    const subject = encodeURIComponent(
      name.trim()
        ? `Portfolio Inquiry from ${name.trim()}`
        : "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      [
        message.trim(),
        "",
        name.trim() || email.trim()
          ? `— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ""}`
          : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowGmailWebFallback(false);

    const parsed = contactMessageSchema.safeParse({ name, email, message });
    if (!parsed.success) {
      setStatus("error");
      setFeedback(parsed.error.issues[0]?.message ?? "Please check your inputs.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        code?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Failed to send message.");
        if (
          data.code === "MISSING_SMTP_CONFIG" ||
          data.code === "SEND_FAILED"
        ) {
          setShowGmailWebFallback(true);
        }
        return;
      }

      setStatus("sent");
      setFeedback("Message sent directly to Luke's Gmail!");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. You can send via Gmail Web below.");
      setShowGmailWebFallback(true);
    }
  };

  return (
    <>
      {/* Transparent click-outside catcher (keeps entire page crisp & unblurred) */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-transparent ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      />

      {/* Floating Popover anchored near top-right of Contact button */}
      <div
        role="dialog"
        aria-modal="false"
        aria-hidden={!isOpen}
        aria-labelledby="contact-popover-title"
        className={`fixed inset-x-3 bottom-3 max-h-[calc(100vh-1.5rem)] overflow-y-auto lg:inset-x-auto lg:absolute lg:bottom-[calc(100%+0.5rem)] lg:left-full lg:ml-3 z-50 lg:w-[410px] origin-bottom lg:origin-bottom-left rounded-2xl border border-[#A78B71]/45 bg-[#FAF3DF] shadow-[0_18px_46px_rgba(59,45,36,0.18)] transition-all duration-200 ease-out ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-2 pointer-events-none"
        }`}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#A78B71]/25">
          <div className="min-w-0">
            <h2
              id="contact-popover-title"
              className="font-serif text-[1.25rem] text-[#3B2D24] leading-tight"
            >
              Contact
            </h2>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-0.5 inline-flex items-center gap-1.5 text-[11.5px] font-mono text-[#8C735B] hover:text-[#3B2D24] transition-colors cursor-pointer"
              title="Copy email address"
            >
              <span className="truncate">{PROFILE.email}</span>
              {copied ? (
                <Check className="w-3 h-3 text-[#6F5849] shrink-0" />
              ) : (
                <Copy className="w-3 h-3 shrink-0" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="p-1.5 rounded-lg border border-[#A78B71]/30 text-[#6F5849] hover:text-[#3B2D24] hover:bg-[#EFE2C1] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="p-1.5 rounded-lg border border-[#A78B71]/30 text-[#6F5849] hover:text-[#3B2D24] hover:bg-[#EFE2C1] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              title="Resume"
              className="p-1.5 rounded-lg border border-[#A78B71]/30 text-[#6F5849] hover:text-[#3B2D24] hover:bg-[#EFE2C1] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact popover"
              className="p-1.5 rounded-lg border border-[#A78B71]/35 text-[#6F5849] hover:text-[#3B2D24] hover:bg-[#EFE2C1] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Editorial NEW MESSAGE Composer Card */}
        <form onSubmit={handleSubmit} className="p-4">
          <div className="rounded-xl border border-[#A78B71]/35 bg-[#F6EBCE]/55 overflow-hidden">
            {/* Card Header Strip */}
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#A78B71]/25 bg-[#EFE2C1]/45">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#6F5849]">
                <Mail className="w-3 h-3" />
                NEW MESSAGE
              </span>
              <a
                href={buildGmailComposeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-[#8C735B] hover:text-[#3B2D24] transition-colors"
                title="Compose in Gmail Web"
              >
                <span>Gmail Web</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>

            {/* To Row */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 border-b border-[#A78B71]/25 text-[12.5px]">
              <span className="w-16 text-[#8C735B] shrink-0">To</span>
              <span className="px-2 py-0.5 rounded bg-[#E5BF89]/55 text-[#3B2D24] font-medium text-[12px]">
                {PROFILE.firstName} {PROFILE.lastName.replace(".", "")}
              </span>
            </div>

            {/* Your Name Row */}
            <label className="flex items-center gap-3 px-3.5 py-2.5 border-b border-[#A78B71]/25 text-[12.5px] cursor-text">
              <span className="w-16 text-[#8C735B] shrink-0">Your Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What should I call you?"
                required
                className="w-full bg-transparent text-[#3B2D24] placeholder:text-[#8C735B]/80 focus:outline-none text-[12.5px]"
              />
            </label>

            {/* Your Email Row */}
            <label className="flex items-center gap-3 px-3.5 py-2.5 border-b border-[#A78B71]/25 text-[12.5px] cursor-text">
              <span className="w-16 text-[#8C735B] shrink-0">Your Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Where can I reply?"
                required
                className="w-full bg-transparent text-[#3B2D24] placeholder:text-[#8C735B]/80 focus:outline-none text-[12.5px]"
              />
            </label>

            {/* Message Field */}
            <div className="px-3.5 pt-3 pb-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your software product, website idea, or how I can help your business..."
                rows={4}
                required
                className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#3B2D24] placeholder:text-[#8C735B]/80 focus:outline-none"
              />
            </div>

            {/* Feedback Banner */}
            {status !== "idle" && feedback && (
              <div
                className={`mx-3.5 mb-2.5 px-3 py-2 rounded-lg text-[12px] flex items-start gap-2 ${
                  status === "sent"
                    ? "bg-[#E5BF89]/45 text-[#3B2D24] border border-[#A78B71]/40"
                    : "bg-[#6F5849]/10 text-[#6F5849] border border-[#6F5849]/30"
                }`}
              >
                {status === "sent" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#6F5849] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#6F5849] shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p>{feedback}</p>
                  {showGmailWebFallback && (
                    <a
                      href={buildGmailComposeUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#3B2D24] underline underline-offset-2"
                    >
                      <span>Send pre-filled via Gmail Web</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="px-3.5 pb-3.5 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full h-10 rounded-xl bg-[#6F5849] text-[#F6EBCE] text-[13px] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#5E493C] disabled:opacity-65 transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_8px_rgba(59,45,36,0.2)]"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
