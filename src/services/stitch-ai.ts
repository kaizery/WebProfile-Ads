import { GoogleGenerativeAI } from "@google/generative-ai";
import type { ChatMessage } from "../types";

export interface StitchAIRequest {
  readonly messages: readonly ChatMessage[];
  readonly systemPrompt?: string;
  readonly onStream?: (text: string) => void;
}

export interface StitchAIResponse {
  readonly message: ChatMessage;
  readonly success: boolean;
  readonly error?: string;
}

class StitchAIService {
  private genAI: GoogleGenerativeAI;

  constructor() {
    this.genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
  }

  async sendMessage(request: StitchAIRequest): Promise<StitchAIResponse> {
    try {
      if (!import.meta.env.VITE_GEMINI_API_KEY) {
        throw new Error("API Key tidak ditemukan. Pastikan Anda telah memasukkan API Key Gemini.");
      }

      let attempt = 0;
      const MAX_RETRIES = 3;

      while (attempt < MAX_RETRIES) {
        try {
          const model = this.genAI.getGenerativeModel({
            model: "gemini-flash-latest",
            systemInstruction: request.systemPrompt ?? "You are a helpful AI assistant for PT ADS.",
          });

          // Prepare conversation history
          let chatHistory = request.messages.slice(0, -1).map((msg) => ({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
          }));

          // Aturan Gemini: Pesan pertama dalam riwayat HARUS dari 'user'.
          while (chatHistory.length > 0 && chatHistory[0].role === "model") {
            chatHistory.shift();
          }

          // The last message is the new user prompt
          const lastMessage = request.messages[request.messages.length - 1];

          const chat = model.startChat({
            history: chatHistory,
          });

          // Menggunakan sendMessageStream untuk mendapatkan respon real-time
          const result = await chat.sendMessageStream([{ text: lastMessage.content }]);
          
          let fullText = "";
          for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            fullText += chunkText;
            if (request.onStream) {
              request.onStream(fullText);
            }
          }

          return {
            success: true,
            message: {
              id: crypto.randomUUID(),
              role: "assistant",
              content: fullText,
              timestamp: new Date(),
            },
          };
        } catch (error: any) {
          // Jika terjadi error 503 (High Demand) dan masih ada sisa percobaan, kita coba lagi
          if (error.message && error.message.includes("503") && attempt < MAX_RETRIES - 1) {
            attempt++;
            console.log(`[StitchAI] Server Google sibuk (503). Mencoba ulang ${attempt}/${MAX_RETRIES}...`);
            await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
            continue; // Ulangi while loop
          }
          throw error; // Jika bukan 503 atau sudah melebihi batas retry, lempar error ke luar
        }
      }
      
      throw new Error("Gagal terhubung ke server setelah beberapa kali percobaan.");

    } catch (error) {
      console.error("Gemini Error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";

      return {
        success: false,
        error: errorMessage,
        message: {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `Kendala Teknis: ${errorMessage}`,
          timestamp: new Date(),
        },
      };
    }
  }
}

export const stitchAI = new StitchAIService();
