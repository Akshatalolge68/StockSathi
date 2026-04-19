import { TrendingUp, Package, AlertCircle, Target, Calendar, MapPin, Tag, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { useState } from "react";

const forecastData = [
  { month: "Jan", actual: 4500, predicted: 4200 },
  { month: "Feb", actual: 5200, predicted: 5100 },
  { month: "Mar", actual: 4800, predicted: 5000 },
  { month: "Apr", actual: 6100, predicted: 5800 },
  { month: "May", actual: 5500, predicted: 5600 },
  { month: "Jun", actual: 6700, predicted: 6500 },
  { month: "Jul", predicted: 7200 },
  { month: "Aug", predicted: 7800 },
  { month: "Sep", predicted: 8100 },
];

const insights = [
  { icon: TrendingUp, color: "#34D399", text: "Demand rising by 23%" },
  { icon: Package, color: "#5B8CFF", text: "Increase stock by 40 units" },
  { icon: Sparkles, color: "#8B5CF6", text: "Summer seasonal trend detected" },
];

export default function Forecasting() {
  const [region, setRegion] = useState("North");
  const [season, setSeason] = useState("Spring");
  const [discountStatus, setDiscountStatus] = useState("No Discount");
  const [weather, setWeather] = useState("Sunny");
  const [category, setCategory] = useState("Electronics");

  const [predictedData, setPredictedData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    let discountFloat = 0;
    if (discountStatus === "10% Off") discountFloat = 10.0;
    if (discountStatus === "20% Off") discountFloat = 20.0;
    if (discountStatus === "30% Off") discountFloat = 30.0;
    
    const requestBody = {
      category: category,
      region: region,
      price: 150.0,
      discount: discountFloat,
      seasonality: season,
      weather: weather,
      holiday: 0,
      competitor_pricing: 145.0
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      });
      const data = await res.json();
      setPredictedData(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1>Demand Forecasting</h1>
        <p className="text-gray-400">AI-powered demand prediction and insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <select 
          className="bg-[#141418] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
          value={category} onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Electronics">Select Category</option>
          <option value="Groceries">Groceries</option>
          <option value="Toys">Toys</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Clothing">Clothing</option>
        </select>
        <select 
          className="bg-[#141418] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
          value={region} onChange={(e) => setRegion(e.target.value)}
        >
          <option>Select Region</option>
          <option>North</option>
          <option>South</option>
          <option>East</option>
          <option>West</option>
        </select>
        <select 
          className="bg-[#141418] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
          value={season} onChange={(e) => setSeason(e.target.value)}
        >
          <option>Select Season</option>
          <option>Spring</option>
          <option>Summer</option>
          <option>Fall</option>
          <option>Winter</option>
        </select>
        <select 
          className="bg-[#141418] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
          value={discountStatus} onChange={(e) => setDiscountStatus(e.target.value)}
        >
          <option>Discount</option>
          <option>No Discount</option>
          <option>10% Off</option>
          <option>20% Off</option>
          <option>30% Off</option>
        </select>
        <select 
          className="bg-[#141418] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
          value={weather} onChange={(e) => setWeather(e.target.value)}
        >
          <option>Weather</option>
          <option>Sunny</option>
          <option>Rainy</option>
          <option>Cloudy</option>
          <option>Snowy</option>
        </select>
        <button 
          onClick={handlePredict}
          className="bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] rounded-xl px-6 py-3 hover:shadow-[0_0_30px_rgba(91,140,255,0.5)] transition-all disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#141418] border border-white/10 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3>Demand Forecast Curve</h3>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#5B8CFF]"></div>
                <span className="text-gray-400">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
                <span className="text-gray-400">Predicted</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            {predictedData ? (
              <AreaChart data={predictedData.forecast_curve}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5B8CFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#5B8CFF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1A1A22",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                  }}
                />
                <Area type="monotone" dataKey="actual" stroke="#5B8CFF" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                <Area type="monotone" dataKey="predicted" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorPredicted)" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            ) : (
              <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-2xl">
                <Target className="w-12 h-12 text-gray-700 mb-2 animate-pulse" />
                <p className="text-gray-500 text-center max-w-xs">Select product parameters above and click "Predict" to generate the AI demand curve.</p>
              </div>
            )}
          </ResponsiveContainer>
        </div>

        <div className="space-y-6">
          <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] rounded-2xl flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3>AI Insights</h3>
            </div>
            <div className="space-y-4">
              {(predictedData?.insights || insights).map((insight: any, index: number) => {
                const IconComponent = insight.icon || Sparkles;
                return (
                  <div key={index} className="flex gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${insight.color}20` }}>
                      <IconComponent className="w-4 h-4" style={{ color: insight.color }} />
                    </div>
                    <p className="text-sm text-gray-300">{insight.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-[#5B8CFF]/50 transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-[#5B8CFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#5B8CFF]/20 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#5B8CFF]" />
              </div>
              <span className="text-sm text-gray-400">Next Month Demand</span>
            </div>
            <p className="text-3xl mb-2">{predictedData ? predictedData.predicted_demand : "23,890"}</p>
            <p className="text-sm text-[#34D399]">{predictedData ? "AI Generated Prediction" : "+15.3% from current"}</p>
          </div>
        </div>

        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-[#8B5CF6]/50 transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#8B5CF6]/20 rounded-2xl flex items-center justify-center">
                <Package className="w-5 h-5 text-[#8B5CF6]" />
              </div>
              <span className="text-sm text-gray-400">Suggested Reorder</span>
            </div>
            <p className="text-3xl mb-2">{predictedData ? predictedData.suggested_reorder : "340"} units</p>
            <p className="text-sm text-gray-400">Based on AI safety logic</p>
          </div>
        </div>

        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#34D399]/20 rounded-2xl flex items-center justify-center">
              <Target className="w-5 h-5 text-[#34D399]" />
            </div>
            <span className="text-sm text-gray-400">Confidence Score</span>
          </div>
          <p className="text-3xl mb-2">{predictedData ? predictedData.confidence_score : "94.2"}%</p>
          <div className="w-full h-2 bg-[#1A1A22] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#34D399] to-[#5B8CFF]" style={{ width: `${predictedData ? predictedData.confidence_score : 94.2}%` }}></div>
          </div>
        </div>

        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#FF9B54]/20 rounded-2xl flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#FF9B54]" />
            </div>
            <span className="text-sm text-gray-400">Risk Level</span>
          </div>
          <p className="text-3xl mb-2">{predictedData ? predictedData.risk_level : "Low"}</p>
          <p className="text-sm text-gray-400">Inventory fluctuation risk</p>
        </div>
      </div>
    </div>
  );
}
