"use client";

import React, { useState, useEffect, useRef } from "react";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp?: Date;
  isLeadForm?: boolean;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Lead capture states
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadFormLoading, setLeadFormLoading] = useState(false);
  const [leadFormError, setLeadFormError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const hasActiveForm = messages.some((msg) => msg.isLeadForm);

  // Initialize welcome message on client side
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "assistant",
        text: "Hi there! 👋 I am your XCoachKart Assistant. Ask me anything about our doorstep coaching, personal trainers, pricing, or programs!",
        timestamp: new Date(),
      },
    ]);
  }, []);

  // Scroll to bottom smoothly
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const query = inputValue.trim();
    if (!query) return;

    // Add user message
    const userMsgId = Math.random().toString(36).substring(7);
    const userMsg: Message = {
      id: userMsgId,
      sender: "user",
      text: query,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();

      setIsTyping(false);
      const assistantMsgId = Math.random().toString(36).substring(7);

      if (data.fallback) {
        // Clear previous lead form fields
        setLeadName("");
        setLeadPhone("");
        setLeadFormError(null);

        setMessages((prev) => [
          ...prev,
          {
            id: assistantMsgId,
            sender: "assistant",
            text: data.answer,
            timestamp: new Date(),
          },
          {
            id: assistantMsgId + "-form",
            sender: "assistant",
            text: "",
            timestamp: new Date(),
            isLeadForm: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: assistantMsgId,
            sender: "assistant",
            text: data.answer || "I'm sorry, I didn't get that. Could you please rephrase?",
            timestamp: new Date(),
          },
        ]);
      }
    } catch (err) {
      setIsTyping(false);
      console.error("Chatbot API error:", err);
      
      const errorMsgId = Math.random().toString(36).substring(7);
      setMessages((prev) => [
        ...prev,
        {
          id: errorMsgId,
          sender: "assistant",
          text: "Main is baare me abhi nahi bta paunga. Please apna Name aur Phone Number share karein taaki hamari customer service team aapse direct connect kar sake.",
          timestamp: new Date(),
        },
        {
          id: errorMsgId + "-form",
          sender: "assistant",
          text: "",
          timestamp: new Date(),
          isLeadForm: true,
        },
      ]);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent, formId: string) => {
    e.preventDefault();
    setLeadFormError(null);

    const trimmedName = leadName.trim();
    const trimmedPhone = leadPhone.trim().replace(/\s+/g, "");

    if (!trimmedName) {
      setLeadFormError("Name is required.");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(trimmedPhone)) {
      setLeadFormError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLeadFormLoading(true);

    try {
      const webhookUrl = process.env.NEXT_PUBLIC_CRM_WEBHOOK_URL;
      
      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            phone: trimmedPhone,
            source: "Chatbot Fallback Form",
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error(`CRM webhook responded with status: ${response.status}`);
        }
      } else {
        // Local fallback simulation
        console.log("[Chatbot Lead Captured (Placeholder)]:", {
          name: trimmedName,
          phone: trimmedPhone,
          submittedAt: new Date().toISOString(),
        });
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      // Replace form message item with success message
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.id === formId) {
            return {
              ...msg,
              isLeadForm: false,
              text: "Thank you! Your request has been received. Hamari customer service team aapse jald hi is number par sampark karegi! 🙏✨",
            };
          }
          return msg;
        })
      );
    } catch (err: any) {
      console.error("Lead submission failed:", err);
      setLeadFormError("Details send karne me dikkat hui. Kripya dobara prayas karein.");
    } finally {
      setLeadFormLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button (FAB) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed z-50 bottom-6 right-[92px] max-md:bottom-[96px] w-[54px] h-[54px] rounded-full bg-gradient-to-tr from-slate-950 to-slate-800 hover:from-teal-600 hover:to-teal-700 text-white flex items-center justify-center shadow-[0_8px_24px_rgba(15,23,42,0.3)] hover:shadow-[0_8px_30px_rgba(13,148,136,0.4)] border border-slate-800 hover:border-teal-500 duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        id="chatbotFloatingWidget"
      >
        {/* Glow effect on hover */}
        <span className="absolute inset-0 rounded-full bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></span>
        
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5 relative z-10"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5.5 h-5.5 relative z-10 transform group-hover:rotate-6 duration-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
            />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed z-[100] bottom-[92px] right-6 max-md:bottom-[164px] w-[365px] max-w-[calc(100vw-32px)] h-[510px] max-h-[calc(100vh-190px)] bg-slate-900 border border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300 ease-out"
          id="chatbotWindow"
        >
          {/* Header */}
          <div className="bg-black text-white px-4 py-4 flex items-center justify-between border-b border-slate-800 shadow-sm relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-teal-400 flex items-center justify-center border border-teal-300/20 font-bold text-white text-xs tracking-wider shadow-[0_2px_8px_rgba(13,148,136,0.3)]">
                XC
              </div>
              <div>
                <h4 className="font-extrabold text-[13.5px] font-sans tracking-wide leading-tight text-white" style={{ color: "#ffffff" }}>
                  XCoachKart Assistant
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"></span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Online</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white hover:bg-slate-800/80 p-1.5 rounded-lg transition-all duration-200 cursor-pointer"
              aria-label="Close chat window"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.2}
                stroke="currentColor"
                className="w-4.5 h-4.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950 scrollbar-thin scrollbar-thumb-slate-850 scrollbar-track-transparent">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                {/* Text Message Bubble */}
                {msg.text && (
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-[13.5px] leading-relaxed shadow-sm font-sans font-medium transition-all ${
                      msg.sender === "user"
                        ? "bg-slate-800 text-white border border-slate-700 rounded-br-none shadow-sm"
                        : "bg-slate-900 text-slate-100 border border-slate-800 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                )}

                {/* Inline Lead Capture Form */}
                {msg.isLeadForm && (
                  <div className="w-full max-w-[90%] mt-2 bg-slate-900 border border-slate-800 shadow-md rounded-2xl rounded-bl-none p-4.5 animate-in slide-in-from-left-3 duration-250">
                    <form
                      onSubmit={(e) => handleLeadSubmit(e, msg.id)}
                      className="space-y-3.5"
                      noValidate
                    >
                      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
                        <svg className="w-4 h-4 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider" style={{ color: "#e2e8f0" }}>
                          Request a Call Back
                        </h5>
                      </div>
                      
                      <div>
                        <label htmlFor="leadName" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="leadName"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="Your Name"
                          disabled={leadFormLoading}
                          className="w-full text-[12.5px] px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:bg-slate-900 focus:ring-4 focus:ring-teal-500/10 transition-all outline-none font-sans"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="leadPhone" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="leadPhone"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="10-digit Mobile Number"
                          disabled={leadFormLoading}
                          className="w-full text-[12.5px] px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:bg-slate-900 focus:ring-4 focus:ring-teal-500/10 transition-all outline-none font-sans"
                          required
                        />
                      </div>

                      {leadFormError && (
                        <p className="text-[11px] font-semibold text-rose-400 bg-rose-950/40 p-2.5 rounded-lg border border-rose-900/50 flex items-center gap-1">
                          <span>⚠️</span> {leadFormError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={leadFormLoading}
                        className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-bold text-[12.5px] shadow-[0_4px_12px_rgba(249,115,22,0.25)] hover:shadow-[0_4px_16px_rgba(249,115,22,0.35)] transition-all active:scale-[0.98] duration-250 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        {leadFormLoading ? (
                          <>
                            <svg
                              className="animate-spin -ml-1 mr-1.5 h-3.5 w-3.5 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Connecting...
                          </>
                        ) : (
                          "Call Me Back"
                        )}
                      </button>
                    </form>
                  </div>
                )}

                {/* Message Timestamp */}
                {msg.timestamp && !msg.isLeadForm && (
                  <span className="text-[9px] font-semibold text-slate-500 mt-1 px-1.5 uppercase">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-850 px-4 py-3 rounded-2xl rounded-bl-none w-[70px] shadow-sm">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 border-t border-slate-800 bg-slate-950 flex items-center gap-2"
          >
            <div className="flex-1 relative flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={hasActiveForm ? "Please complete the form above..." : "Ask a question..."}
                disabled={isTyping || hasActiveForm}
                className="w-full text-[13px] pl-4 pr-11 py-2.5 rounded-xl border border-slate-800 bg-slate-900 text-white focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all placeholder:text-slate-500 outline-none disabled:opacity-60"
              />
              
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim() || hasActiveForm}
                className="absolute right-1.5 w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:bg-slate-900 disabled:text-slate-700 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm border border-slate-750"
                aria-label="Send message"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-4 h-4 transform rotate-90 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
