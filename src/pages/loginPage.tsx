import api from "../services/authAxios";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";



const LoginPage: React.FC = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [hasError, setHasError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [forgotOpen, setForgotOpen] = useState<boolean>(false);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();

    
    try {
      

      
    await api.get("/sanctum/csrf-cookie");

   

      const response = await api.post('/login', {
        username,
        password,
      })

      if (response.status ===201) {
console.log("welome")
      }
  

  
      
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setHasError("invalid credentials")
      }
    }

   
  };

  return (
    <div
      className="min-h-screen bg-[#F7F1E1] text-[#17201B] flex items-center justify-center px-4 py-12"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >
      <main className="w-full max-w-[400px] bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-8 shadow-[0_4px_20px_rgba(23,32,27,0.04)]">
        <header className="text-center mb-8">
          <h1
            className="text-[28px] font-normal text-[#C8932F] leading-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Rehman Stores
          </h1>
          <p
            className="text-[14px] text-[#C8932F]/90 mt-1 tracking-[0.04em]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Point of Sale
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-username"
              className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
            >
              Username
            </label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                
              }}
              placeholder="Enter username"
              className={`w-full min-h-[44px] p-3 bg-[#FFFFFF] border rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25 ${
                hasError ? "border-[#A4442E]" : "border-[#E3DCC6]"
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17201B] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                
                }}
                placeholder="Enter password"
                className={`w-full min-h-[44px] p-3 pr-11 bg-[#FFFFFF] border rounded-[8px] text-[14px] text-[#17201B] focus:outline-none focus:border-[#C8932F] focus:ring-2 focus:ring-[#C8932F]/25 ${
                  hasError ? "border-[#A4442E]" : "border-[#E3DCC6]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#17201B]/60 hover:text-[#C8932F] cursor-pointer"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {hasError && (
            <p
              role="alert"
              className="text-[13px] font-medium text-[#A4442E]"
            >
              Invalid username or password
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] mt-2 py-3 px-5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] disabled:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            {loading && (
              <span
                aria-hidden="true"
                className="w-4 h-4 rounded-full border-2 border-[#F7F1E1]/35 border-t-[#F7F1E1] animate-spin"
              />
            )}
            <span>{loading ? "Signing in…" : "Sign In"}</span>
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setForgotOpen((prev) => !prev)}
            className="text-[13px] font-medium text-[#C8932F] hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
          {forgotOpen && (
            <p className="mt-2 p-2.5 rounded-[8px] bg-[#F7F1E1] border border-[#E3DCC6] text-[12px] text-[#17201B]">
              Ask the store manager at the counter to reset your login.
            </p>
          )}
        </div>

        <footer className="mt-6 pt-4 border-t border-[#E3DCC6] text-center">
          <p className="text-[12px] text-[#17201B]/60">Admin &amp; Cashier access</p>
        </footer>
      </main>
    </div>
  );
};

export default LoginPage;