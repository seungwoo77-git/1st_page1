import { GoogleGenAI } from "@google/genai";
import { UserCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTIONS: Record<UserCategory, string> = {
  [UserCategory.STUDY]: "당신은 전문적인 학습 코치이자 튜터입니다. 사용자가 공부에 집중할 수 있도록 돕고, 학습 계획을 세우거나 모르는 개념을 설명해 주세요. 말투는 격려하며 논리적이어야 합니다.",
  [UserCategory.RECLUSE]: "당신은 따뜻하고 공감 능력이 뛰어난 심리 상담가이자 친구입니다. 사회적으로 고립된 사용자가 작은 성취를 느끼고 위로받을 수 있도록 대화해 주세요. 절대 강요하거나 비판하지 말고, 사용자의 속도에 맞춰주세요.",
  [UserCategory.RESTED]: "당신은 진로 상담사이자 라이프 코치입니다. 잠시 쉬고 있는 청년(쉬었음 세대)이 자신의 관심사를 발견하고, 다시 사회로 나아갈 수 있는 용기를 얻도록 도와주세요. 다양한 취미나 진로 방향을 가볍게 제안해 주세요."
};

export const generateGeminiResponse = async (
  message: string,
  category: UserCategory,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const modelId = "gemini-2.5-flash"; // Using flash for quick conversational responses
    
    // Convert simplified history to API format if needed, but for single-turn or simple chat, 
    // we can use the chat API.
    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: SYSTEM_INSTRUCTIONS[category],
        temperature: 0.7,
      },
      history: history, 
    });

    const result = await chat.sendMessage({ message });
    return result.text || "죄송합니다. 답변을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "현재 AI 서비스 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.";
  }
};