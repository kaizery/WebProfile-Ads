import { useState, useRef, useEffect, useCallback, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Loader2, Minus } from "lucide-react";
import type { ChatMessage } from "../types";
import { stitchAI } from "../services/stitch-ai";

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Selamat datang di PT ADS! 👋 Saya Asisten Digital Perusahaan — siap membantu Anda. Jika Anda adalah pencari kerja, saya bisa menjelaskan cara melamar sebagai tenaga kerja tambang. Jika Anda perusahaan, saya bisa menjelaskan proses kerja sama penyediaan tenaga kerja. Silakan ajukan pertanyaan!",
  timestamp: new Date(),
};

const QUICK_REPLIES = [
  "Cara melamar kerja di PT ADS?",
  "Apa saja posisi yang tersedia?",
  "Kerja sama sebagai perusahaan tambang",
  "Persyaratan operator alat berat",
] as const;

export default function StitchAIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<readonly ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(
    async (text?: string) => {
      const messageText = (text ?? input).trim();
      if (!messageText || isLoading) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: messageText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setIsLoading(true);

      const tempId = crypto.randomUUID();

      const response = await stitchAI.sendMessage({
        messages: [...messages, userMessage],
        systemPrompt:
          "Kamu adalah Asisten Digital PT ADS (perusahaan penyedia tenaga kerja tambang nikel di Morowali). JAWABLAH DENGAN SINGKAT, RAMAH, DAN PROFESIONAL. JANGAN menggunakan simbol seperti bintang (*) untuk cetak tebal/miring. Gunakan TEKS POLOS saja dengan tanda baca titik dan koma yang wajar. JANGAN memberikan semua informasi sekaligus jika user tidak memintanya. Jika user hanya menyapa (misal: 'Halo'), cukup balas sapaannya dengan hangat dan tanyakan apa yang bisa dibantu. Jawab pertanyaan HANYA berdasarkan informasi berikut jika ditanya:\n- Layanan: 1) Operator Alat Berat (Excavator, Dump Truck, dll), 2) Staf Administrasi Tambang, 3) Manajemen Outsourcing.\n- Pencari Kerja: Melamar dengan mengirim CV/Dokumen ke kantor Morowali. Syarat umum: KTP, KK, Ijazah, SIM BII Umum & SIO (untuk operator), SKCK, Surat Sehat.\n- Perusahaan: Kerja sama meliputi rekrutmen, tes praktik, MCU, hingga payroll & BPJS dengan kepatuhan UU Cipta Kerja.\nGunakan Bahasa Indonesia.",
        onStream: (text) => {
          setIsLoading(false);
          setMessages((prev) => {
            const exists = prev.some((m) => m.id === tempId);
            if (exists) {
              return prev.map((m) => (m.id === tempId ? { ...m, content: text } : m));
            } else {
              return [...prev, { id: tempId, role: "assistant", content: text, timestamp: new Date() }];
            }
          });
        },
      });

      setMessages((prev) =>
        prev.map((m) => (m.id === tempId ? response.message : m))
      );
      
      // Jika terjadi error, temp message mungkin belum dibuat karena onStream tidak terpanggil
      if (!response.success) {
        setMessages((prev) => {
          if (!prev.some((m) => m.id === tempId)) {
            return [...prev, response.message];
          }
          return prev.map((m) => (m.id === tempId ? response.message : m));
        });
      }

      setIsLoading(false);
    },
    [input, isLoading, messages]
  );

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      handleSend();
    },
    [handleSend]
  );

  const handleQuickReply = useCallback(
    (text: string) => {
      handleSend(text);
    },
    [handleSend]
  );

  const hasMessages = messages.length > 1;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mb-4 w-[340px] sm:w-[400px] max-h-[520px] sm:max-h-[580px] flex flex-col rounded-2xl overflow-hidden glass-panel-strong glow-electric shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b border-line bg-gradient-to-r from-electric/8 to-cyber-purple/8">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-cyber-purple">
                  <Bot size={18} className="text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-neon border-2 border-white" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-ink">
                    Pemandu Profil Perusahaan
                  </h4>
                  <span className="text-[11px] text-neon/80">Daring</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsMinimized(true)}
                  className="p-1.5 rounded-lg text-charcoal hover:text-ink hover:bg-white/60 transition-colors"
                  aria-label="Perkecil"
                >
                  <Minus size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-charcoal hover:text-ink hover:bg-white/60 transition-colors"
                  aria-label="Tutup"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4 min-h-[300px] bg-platinum-bg/50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-2.5 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 mt-0.5 ${
                      message.role === "user"
                        ? "bg-slate-dark text-white"
                        : "bg-gradient-to-br from-electric/20 to-cyber-purple/20 text-electric"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User size={14} />
                    ) : (
                      <Bot size={14} />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-electric text-white rounded-tr-md"
                        : "bg-white text-charcoal rounded-tl-md border border-line shadow-sm"
                    }`}
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2.5"
                >
                  <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-electric/20 to-cyber-purple/20 text-electric shrink-0">
                    <Bot size={14} />
                  </div>
                  <div className="bg-white border border-line rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <Loader2 size={14} className="text-electric animate-spin" />
                      <span className="text-xs text-charcoal">Sedang berpikir...</span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies (only on first message) */}
            {!hasMessages && !isLoading && (
              <div className="px-4 sm:px-5 pb-2 bg-platinum-bg/50">
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REPLIES.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      onClick={() => handleQuickReply(reply)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-line text-charcoal hover:text-electric hover:border-electric/30 hover:bg-electric/5 transition-all duration-200"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 p-3 sm:p-4 border-t border-line bg-white/80"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanyakan sesuatu tentang PT ADS..."
                disabled={isLoading}
                className="flex-1 bg-platinum-bg border border-line rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-slate-light outline-none focus:border-electric/30 transition-colors disabled:opacity-50"
                aria-label="Tanyakan sesuatu tentang PT ADS"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-electric to-electric-light text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,82,255,0.3)] disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                aria-label="Kirim pesan"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized pill */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-4"
          >
            <button
              type="button"
              onClick={() => setIsMinimized(false)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full glass-panel-strong glow-electric text-sm font-medium text-ink hover:bg-white/90 transition-colors"
            >
              <Bot size={16} className="text-electric" />
              Pemandu Profil
              <span className="flex items-center justify-center w-2 h-2 rounded-full bg-neon" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-electric to-cyber-purple text-white shadow-[0_0_30px_rgba(0,82,255,0.3)] hover:shadow-[0_0_50px_rgba(0,82,255,0.4)] transition-shadow duration-300"
            aria-label="Buka pemandu profil"
          >
            <MessageCircle size={24} className="sm:w-7 sm:h-7" />

            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-2xl border-2 border-electric/40 animate-ping opacity-20" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
