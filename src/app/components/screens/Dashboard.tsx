import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package, Activity, AlertTriangle } from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const metrics = [
  { label: "Total Products", value: "73,102", change: "+12.5%", trend: "up", icon: Package, color: "#5B8CFF" },
  { label: "Revenue", value: "₹2,459,320", change: "+8.2%", trend: "up", icon: DollarSign, color: "#34D399" },
  { label: "Low Stock Items", value: "24", change: "-3.1%", trend: "down", icon: AlertTriangle, color: "#FF9B54" },
  { label: "Predicted Demand", value: "23,890", change: "+15.3%", trend: "up", icon: TrendingUp, color: "#8B5CF6" },
  { label: "Monthly Sales", value: "5,672", change: "+12.5%", trend: "up", icon: Activity, color: "#5B8CFF" },
];

const revenueData = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 48000 },
  { month: "Apr", revenue: 61000 },
  { month: "May", revenue: 55000 },
  { month: "Jun", revenue: 67000 },
];

const salesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4500 },
  { month: "May", sales: 6000 },
  { month: "Jun", sales: 5500 },
];

const categoryData = [
  { name: "Electronics", value: 35 },
  { name: "Clothing", value: 25 },
  { name: "Food", value: 20 },
  { name: "Home", value: 15 },
  { name: "Other", value: 5 },
];

const COLORS = ["#5B8CFF", "#8B5CF6", "#FF9B54", "#34D399", "#F87171"];

const insights = [
  {
    title: "Top Selling Product",
    value: "Wireless Headphones",
    subtitle: "1,243 units sold this month",
    icon: Package,
    color: "#5B8CFF"
  },
  {
    title: "Low Stock Alert",
    value: "24 Products",
    subtitle: "Need reordering soon",
    icon: AlertTriangle,
    color: "#FF9B54"
  },
  {
    title: "Electronics",
    value: "East Region",
    subtitle: "₹842K revenue",
    icon: TrendingUp,
    color: "#34D399"
  },
];

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    // 1. Fetch live data
    const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
    fetch(`${API_URL}/api/dashboard`)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    // 2. Fetch User Session for Name
    import("../../../supabaseClient").then(({ supabase }) => {
      supabase.auth.getUser().then(({ data: { user } }) => {
        if (user) {
          const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "User";
          setUserName(name.charAt(0).toUpperCase() + name.slice(1));
        }
      });
    });
  }, []);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4 animate-pulse">
        <div className="w-12 h-12 border-4 border-[#5B8CFF] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium tracking-wide">Fetching live database records...</p>
      </div>
    );
  }

  const displayMetrics = data?.metrics || metrics;
  const displayCategory = data?.categoryData || categoryData;
  const displayRevenue = data?.revenueData || revenueData;
  const displaySales = data?.salesData || salesData;

  const configuredMetrics = displayMetrics.map((m: any, idx: number) => ({
    ...m,
    icon: idx === 0 ? Package : idx === 1 ? DollarSign : idx === 2 ? AlertTriangle : idx === 3 ? Activity : TrendingUp
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="capitalize">Hello, {userName} 👋</h1>
        <p className="text-gray-400">Welcome to your StockSathi AI Dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {configuredMetrics.map((metric: any, index: number) => (
          <div key={index} className="bg-[#141418] border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center`} style={{ backgroundColor: `${metric.color}20` }}>
                <metric.icon className="w-6 h-6" style={{ color: metric.color }} />
              </div>
              <div className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 ${
                metric.trend === "up" ? "bg-[#34D399]/20 text-[#34D399]" : "bg-[#F87171]/20 text-[#F87171]"
              }`}>
                {metric.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {metric.change}
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">{metric.label}</p>
            <p className="text-3xl">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <h3 className="mb-6">Revenue Analytics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={displayRevenue}>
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
              <Bar dataKey="revenue" fill="#5B8CFF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <h3 className="mb-6">Monthly Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={displaySales}>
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
              <Line type="monotone" dataKey="sales" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: "#8B5CF6", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <h3 className="mb-6">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={displayCategory} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {displayCategory.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1A1A22",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {displayCategory.map((item: any, index: number) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-gray-400">{item.name}</span>
                </div>
                <span>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {insights.map((insight, index) => (
            <div key={index} className="bg-[#141418] border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-1">{insight.title}</p>
                  <p className="text-2xl mb-1">{insight.value}</p>
                  <p className="text-xs text-gray-500">{insight.subtitle}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${insight.color}20` }}>
                  <insight.icon className="w-6 h-6" style={{ color: insight.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
