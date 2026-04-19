import { Outlet, NavLink, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Package,
  TrendingUp,
  MessageSquare,
  LogOut,
  Search,
  User,
  ChevronDown,
  Bell,
  Settings as SettingsIcon,
  Palette,
} from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/inventory", label: "Inventory", icon: Package },
  { path: "/forecasting", label: "Forecasting", icon: TrendingUp },
  { path: "/chatbot", label: "AI Chatbot", icon: MessageSquare },
];

export default function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-[#09090B] text-white">
      <aside
        className={`${
          isCollapsed ? "w-20" : "w-64"
        } transition-all duration-300 bg-[#111111] border-r border-white/10 flex flex-col`}
      >
        <div className="p-6">
          <h1 className={`font-bold ${isCollapsed ? "text-center" : ""}`}>
            {isCollapsed ? "SS" : "StockSathi"}
          </h1>
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-2xl transition-all hover:bg-white/5 ${
                  isActive
                    ? "bg-[#5B8CFF]/20 text-[#5B8CFF] shadow-[0_0_20px_rgba(91,140,255,0.3)]"
                    : "text-gray-400"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {!isCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-3 rounded-2xl transition-all hover:bg-white/5 text-gray-400 w-full"
          >
            <LogOut className="w-5 h-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-white/10 bg-[#111111] flex items-center justify-between px-6">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-2 outline-none focus:border-[#5B8CFF] transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] rounded-full flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-[#1A1A22] border border-white/10 rounded-2xl shadow-xl overflow-hidden z-50">
                  <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 text-left transition-colors">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Profile</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 text-left transition-colors">
                    <Palette className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Theme</span>
                  </button>
                  <div className="border-t border-white/10"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F87171]/20 text-left transition-colors text-[#F87171]"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto bg-[#09090B]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
