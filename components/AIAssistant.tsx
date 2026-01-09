
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { ChatMessage, Device } from '../types';
import { getAIHomeAdvice } from '../services/geminiService';

interface AIAssistantProps {
  devices: Device[];
  onExecuteActions: (actions: any[]) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ devices, onExecuteActions }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "你好！我是你的智能家居助手。今天我能如何帮你优化你的居家生活？你可以试试说“开启观影模式”。" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    const context = JSON.stringify(devices.map(d => ({ id: d.id, name: d.name, room: d.room, status: d.status })));
    
    try {
      const response = await getAIHomeAdvice(userMessage, context);
      
      // 检查是否有函数调用
      if (response.functionCalls && response.functionCalls.length > 0) {
        for (const fc of response.functionCalls) {
          if (fc.name === 'controlDevices') {
            const args = fc.args as any;
            onExecuteActions(args.actions);
            
            // 添加一个执行成功的提示消息
            const sceneInfo = args.sceneName ? ` [${args.sceneName}]` : "";
            setMessages(prev => [...prev, { 
              role: 'assistant', 
              content: `好的，已为您自动执行相关操作${sceneInfo}。当前设备状态已更新。` 
            }]);
          }
        }
      } else {
        const text = response.text || "执行完成。";
        setMessages(prev => [...prev, { role: 'assistant', content: text }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "抱歉，处理您的请求时出错了。" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-xl">
            <Bot className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">智家 AI 助手</h2>
            <p className="text-xs text-green-500 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              场景引擎已就绪
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors">
            <Sparkles className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-600'
            }`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={`max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-50 text-slate-700 rounded-tl-none border border-slate-100'
            }`}>
              {msg.content ? (
                <div className="flex flex-col gap-2">
                  <span>{msg.content}</span>
                  {msg.content.includes("已为您自动执行") && (
                    <div className="flex items-center gap-2 text-xs text-green-600 font-medium bg-green-50 p-2 rounded-lg mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      设备状态已同步
                    </div>
                  )}
                </div>
              ) : (
                <Loader2 className="w-4 h-4 animate-spin" />
              )}
            </div>
          </div>
        ))}
        {isTyping && messages[messages.length-1].role === 'user' && (
           <div className="flex gap-4">
             <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-slate-100 text-slate-600">
               <Bot className="w-5 h-5" />
             </div>
             <div className="bg-slate-50 p-4 rounded-3xl rounded-tl-none border border-slate-100">
               <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
             </div>
           </div>
        )}
      </div>

      <div className="p-6 border-t border-slate-100">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="尝试输入：开启观影模式 / 我要出门了..."
            className="w-full pl-6 pr-16 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 placeholder:text-slate-400 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isTyping}
            className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
