import { useNavigate } from "react-router";
import { Mail, Lock, User, Sparkles } from "lucide-react";
import { useState } from "react";
import { supabase } from "../../../supabaseClient";

export default function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
    } else {
      console.log("Success! Account created:", data);
      navigate("/"); // Redirect to the dashboard
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] flex">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="relative w-full max-w-md">
          <div className="absolute inset-0 bg-gradient-to-br from-[#5B8CFF]/20 to-[#8B5CF6]/20 rounded-3xl blur-3xl"></div>

          <div className="relative bg-[#141418] border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
            <div className="flex items-center justify-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] rounded-2xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>

            <h1 className="text-center mb-2">Create Account</h1>
            <p className="text-center text-gray-400 mb-8">
              Sign up to start managing your inventory with AI
            </p>

            <form onSubmit={handleSignUp} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded-xl mb-4 text-center">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#5B8CFF] transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] text-white py-3 rounded-xl hover:shadow-[0_0_30px_rgba(91,140,255,0.5)] transition-all disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-[#141418] text-gray-400">Or continue with</span>
                </div>
              </div>

              <button
                type="button"
                className="w-full bg-white text-black py-3 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </button>
            </form>

            <p className="text-center text-sm text-gray-400 mt-6">
              Already have an account?{" "}
              <button onClick={() => navigate("/login")} className="text-[#5B8CFF] hover:underline">
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 items-center justify-center p-8 bg-gradient-to-br from-[#5B8CFF]/10 to-[#8B5CF6]/10">
        <div className="max-w-lg text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="mb-4">Smart Inventory Management System</h2>
          <p className="text-gray-400 leading-relaxed">
            AI-powered inventory, demand forecasting, analytics & chatbot platform.
            Manage your inventory smarter with real-time insights and predictive analytics.
          </p>
        </div>
      </div>
    </div>
  );
}
