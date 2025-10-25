import React, { useState, useEffect, useRef } from "react";
import { getSlideContent } from "../api/geminiApi.js";
import { generatePPT } from "../utils/pptHandler.js";
import TemplateSelector from "./TemplateSelector.js";

const ChatUI = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [presentationSlides, setPresentationSlides] = useState([]);
  const [lastSlides, setLastSlides] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null); // No default template
  const [showTemplates, setShowTemplates] = useState(true);
  const messagesEndRef = useRef(null);

  // Load chat history from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('chatHistory');
    const savedSlides = localStorage.getItem('presentationSlides');
    const savedTemplate = localStorage.getItem('selectedTemplate');
    
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error("Failed to load chat history", e);
      }
    }
    
    if (savedSlides) {
      try {
        const slides = JSON.parse(savedSlides);
        setPresentationSlides(slides);
        setLastSlides(slides);
      } catch (e) {
        console.error("Failed to load slides", e);
      }
    }

    if (savedTemplate) {
      try {
        setSelectedTemplate(JSON.parse(savedTemplate));
      } catch (e) {
        console.error("Failed to load template", e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    if (presentationSlides.length > 0) {
      localStorage.setItem('presentationSlides', JSON.stringify(presentationSlides));
    }
  }, [presentationSlides]);

  useEffect(() => {
    if (selectedTemplate) {
      localStorage.setItem('selectedTemplate', JSON.stringify(selectedTemplate));
    }
  }, [selectedTemplate]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setShowTemplates(false); // Hide templates after first prompt

    const userMessage = { text: input, sender: "user", timestamp: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const aiResponse = await getSlideContent(input, presentationSlides);
      setPresentationSlides(aiResponse.slides || []);
      setLastSlides(aiResponse.slides || []);

      const templateInfo = selectedTemplate 
        ? `with ${selectedTemplate.name} template` 
        : "with default style";
        
      const aiMessage = {
        text: `✅ Generated ${aiResponse.slides.length} slides successfully ${templateInfo}!`,
        sender: "ai",
        slides: aiResponse.slides,
        timestamp: Date.now()
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { 
          text: "❌ Error generating AI content. Please try again.", 
          sender: "ai",
          timestamp: Date.now()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Clear all chat history and slides?")) {
      setMessages([]);
      setPresentationSlides([]);
      setLastSlides(null);
      setShowTemplates(true);
      localStorage.removeItem('chatHistory');
      localStorage.removeItem('presentationSlides');
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-8 animate-fadeIn">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 animate-slideDown">
            🎨 AI Slide Generator
          </h1>
          <p className="text-white/80 text-lg animate-slideDown animation-delay-200">
            Powered by Gemini AI - Create stunning presentations in seconds
          </p>
          
          <div className="flex justify-center gap-3 mt-4">
            {messages.length > 0 && (
              <button
                onClick={clearHistory}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-white/90 rounded-lg text-sm transition-all"
              >
                🗑️ Clear History
              </button>
            )}
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-white/90 rounded-lg text-sm transition-all"
            >
              🎨 {showTemplates ? "Hide" : "Show"} Templates
            </button>
          </div>
        </div>

        {/* Template Selector */}
        {showTemplates && (
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelectTemplate={handleTemplateSelect}
          />
        )}

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto mb-6 rounded-2xl p-6 bg-white/5 backdrop-blur-sm border border-white/10 custom-scrollbar">
          {messages.length === 0 && (
            <div className="text-center text-white/70 mt-20 animate-pulse">
              <div className="text-6xl mb-4">💡</div>
              <p className="text-xl font-semibold mb-2">Welcome! Let's create something amazing.</p>
              <p className="text-sm mb-4">
                {selectedTemplate 
                  ? `✅ ${selectedTemplate.name} template selected. Now describe your presentation!`
                  : "💡 Select a template above (optional) or use default style"}
              </p>
              <div className="text-xs text-white/50 mt-4">
                {process.env.REACT_APP_GEMINI_API_KEY ? "✅ Gemini AI Connected" : "⚠️ Using Mock Data (Add API Key)"}
              </div>
            </div>
          )}
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`mb-4 animate-messageSlide ${
                msg.sender === "user" ? "text-right" : "text-left"
              }`}
            >
              <div
                className={`inline-block px-5 py-3 rounded-2xl max-w-xl shadow-lg ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                    : "bg-white/20 backdrop-blur-md text-white border border-white/30"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="text-center">
              <div className="inline-block px-6 py-3 bg-white/20 backdrop-blur-md rounded-full text-white animate-pulse">
                <span className="inline-block animate-bounce mr-1">🤖</span>
                Generating your presentation with Gemini AI...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form className="flex gap-3 mb-6" onSubmit={handleSend}>
          <input
            className="flex-1 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            type="text"
            placeholder="Describe your presentation idea..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg"
            type="submit"
            disabled={loading}
          >
            {loading ? "⏳" : "✨ Generate"}
          </button>
        </form>

        {/* Slides Preview and Download */}
        {lastSlides && lastSlides.length > 0 && (
          <div className="animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white/80 text-sm">
                Style: <span className="font-semibold">
                  {selectedTemplate ? selectedTemplate.name : "Default (Simple)"}
                </span>
              </span>
              <button
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
                onClick={() => generatePPT(lastSlides, "AI_Generated_Presentation", selectedTemplate)}
              >
                <span className="text-xl">📥</span>
                Download PowerPoint
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
              <h4 className="font-bold text-2xl mb-4 text-white flex items-center gap-2">
                <span>📊</span> Slides Preview ({lastSlides.length} slides)
              </h4>
              <ul className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                {lastSlides.map((slide, idx) => (
                  <li
                    key={idx}
                    className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all transform hover:scale-[1.02] cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <span 
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ 
                          background: selectedTemplate ? selectedTemplate.colors.primary : "#1F4788" 
                        }}
                      >
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <h5 className="font-semibold text-lg text-white mb-1">
                          {slide.title}
                        </h5>
                        <p className="text-white/70 text-sm whitespace-pre-line">
                          {slide.content.length > 150
                            ? slide.content.substring(0, 150) + "..."
                            : slide.content}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatUI;
