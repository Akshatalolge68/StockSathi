import { Send, Sparkles, Package, TrendingUp, DollarSign, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

const suggestedPrompts = [
  "Which items need reorder?",
  "Predict phone demand next month",
  "Show low stock products",
  "Why sales dropped in west region?",
];

const initialMessages = [
  {
    role: "assistant",
    content: "Hello! I'm your AI inventory assistant. I can help you with demand forecasting, inventory optimization, sales analysis, and more. How can I assist you today?",
  },
];

const liveInsights = [
  { icon: DollarSign, label: "Today Revenue", value: "₹45,230", color: "#34D399" },
  { icon: Package, label: "Low Stock Alerts", value: "24", color: "#FF9B54" },
  { icon: TrendingUp, label: "Top Product", value: "Headphones", color: "#5B8CFF" },
];

export default function AIChatbot() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [liveData, setLiveData] = useState<any>(null);

  useEffect(() => {
    // Fetch real stats for the sidebars
    fetch("http://127.0.0.1:8000/api/dashboard")
      .then(res => res.json())
      .then(json => setLiveData(json))
      .catch(err => console.error(err));
  }, []);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: messageText }]);
    setInput("");
    
    // Add a temporary "Thinking..." bubble
    setMessages((prev) => [...prev, { role: "assistant", content: "AI is thinking..." }]);

    // Call the actual FastAPI LangGraph Agent endpoint
    fetch("http://127.0.0.1:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: messageText }),
    })
      .then((res) => res.json())
      .then((data) => {
        // Remove the "Thinking..." bubble and add the real response
        setMessages((prev) => {
          const newMessages = prev.filter(m => m.content !== "AI is thinking...");
          return [
            ...newMessages,
            {
              role: "assistant",
              content: data.response || "No response received from AI.",
            },
          ];
        });
      })
      .catch((err) => {
        setMessages((prev) => [
          ...prev.filter(m => m.content !== "AI is thinking..."),
          {
            role: "assistant",
            content: "Error: Connection to backend failed. Make sure your Python server is running.",
          },
        ]);
      });
  };

  // Map the live metrics to the sidebar UI
  const dynamicInsights = [
    { 
      icon: DollarSign, 
      label: "Live Revenue", 
      value: liveData?.metrics.find((m: any) => m.label.includes("Revenue"))?.value || "₹45,230", 
      color: "#34D399" 
    },
    { 
      icon: Package, 
      label: "Stock Alerts", 
      value: liveData?.metrics.find((m: any) => m.label.includes("Stock"))?.value || "24", 
      color: "#FF9B54" 
    },
    { 
      icon: TrendingUp, 
      label: "Sample Size", 
      value: liveData?.metrics.find((m: any) => m.label.includes("Size"))?.value || "1,000", 
      color: "#5B8CFF" 
    },
  ];

  return (
    <div className="h-[calc(100vh-4rem)] p-6 flex gap-6">
      <div className="w-64 space-y-6 flex-shrink-0">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <h3 className="mb-4">Suggested Prompts</h3>
          <div className="space-y-2">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handleSend(prompt)}
                className="w-full text-left px-4 py-3 bg-[#1A1A22] hover:bg-white/5 rounded-xl text-sm text-gray-300 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-[#141418] border border-white/10 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] rounded-2xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h3>AI Assistant</h3>
              <p className="text-sm text-gray-400">Powered by Smart Inventory AI</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] text-white"
                    : "bg-[#1A1A22] border border-white/10"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] rounded-lg flex items-center justify-center">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    <span className="text-sm text-gray-400">AI Assistant</span>
                  </div>
                )}
                <div className="text-sm whitespace-pre-wrap">
                  {message.content.split('\n').map((line, i) => {
                    // Simple Regex to handle **bold** and * bullet points
                    let processedLine = line;
                    
                    // Handle Bullets
                    const isBullet = processedLine.trim().startsWith('* ') || processedLine.trim().startsWith('- ');
                    if (isBullet) {
                      processedLine = processedLine.trim().substring(2);
                    }

                    // Handle Bold (Recursive find and replace)
                    const parts = processedLine.split(/(\*\*.*?\*\*)/g);
                    const rendered = (
                      <span key={i} className={isBullet ? "block pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[#5B8CFF]" : ""}>
                        {parts.map((part, j) => {
                          if (part.startsWith('**') && part.endsWith('**')) {
                            return <strong key={j} className="font-bold text-white">{part.slice(2, -2)}</strong>;
                          }
                          return part;
                        })}
                        <br />
                      </span>
                    );
                    return rendered;
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-white/10">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything about your inventory..."
              className="flex-1 bg-[#1A1A22] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
            />
            <button
              onClick={() => handleSend()}
              className="px-6 py-3 bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] rounded-xl hover:shadow-[0_0_30px_rgba(91,140,255,0.5)] transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="w-80 space-y-6 flex-shrink-0">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6 h-full">
          <h3 className="mb-6">Live Insights</h3>
          <div className="space-y-4">
            {dynamicInsights.map((insight, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-[#1A1A22] rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${insight.color}20` }}>
                    <insight.icon className="w-5 h-5" style={{ color: insight.color }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{insight.label}</p>
                    <p className="text-lg">{insight.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-[#5B8CFF]/5 border border-[#5B8CFF]/10 rounded-2xl">
              <p className="text-xs text-[#5B8CFF] font-medium uppercase tracking-wider mb-2">Pro Tip</p>
              <p className="text-sm text-gray-400">Ask StockSathi to predict your demand for next month to see the agents in action!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
