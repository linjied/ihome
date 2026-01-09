
import { GoogleGenAI, GenerateContentResponse, FunctionDeclaration, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// 定义设备控制函数声明
export const controlDevicesFunctionDeclaration: FunctionDeclaration = {
  name: 'controlDevices',
  parameters: {
    type: Type.OBJECT,
    description: '同时控制一个或多个智能家居设备的状态，用于执行特定场景（如观影模式、睡眠模式等）。',
    properties: {
      actions: {
        type: Type.ARRAY,
        description: '需要执行的设备操作列表',
        items: {
          type: Type.OBJECT,
          properties: {
            deviceId: {
              type: Type.STRING,
              description: '设备的唯一ID'
            },
            status: {
              type: Type.STRING,
              description: '目标状态: "on" 或 "off"'
            },
            value: {
              type: Type.NUMBER,
              description: '亮度或温度等数值（可选）'
            }
          },
          required: ['deviceId', 'status']
        }
      },
      sceneName: {
        type: Type.STRING,
        description: '正在执行的场景名称（如：观影模式）'
      }
    },
    required: ['actions']
  },
};

export const getAIHomeAdvice = async (prompt: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `你是一位智能家居助手。你可以访问以下房屋状态：${context}。请帮助用户管理家庭。如果用户的需求涉及多个设备操作（如“观影模式”、“我要睡觉了”），请使用 controlDevices 函数。回复请简洁、专业且使用中文。`,
        tools: [{ functionDeclarations: [controlDevicesFunctionDeclaration] }],
        temperature: 0.7,
      },
    });
    return response;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const streamAIHomeAdvice = async function* (prompt: string, context: string) {
  try {
    const response = await ai.models.generateContentStream({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `你是一位智能家居助手。当前状态：${context}。回复请简短、专业且使用中文。`,
      },
    });

    for await (const chunk of response) {
      const c = chunk as GenerateContentResponse;
      yield c.text;
    }
  } catch (error) {
    console.error("Gemini Stream Error:", error);
    yield "连接 AI 服务时出错。";
  }
};
