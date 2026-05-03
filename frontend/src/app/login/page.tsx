"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { GoogleOAuthProvider, GoogleLogin as GoogleLoginButton } from '@react-oauth/google';

export default function Login() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister ? { name, email, password } : { email, password };
      
      const res = await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (res.token) {
        localStorage.setItem("token", res.token);
        router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      setLoading(true);
      const res = await apiFetch("/auth/google", {
        method: "POST",
        body: JSON.stringify({ token: credentialResponse.credential }),
      });
      if (res.token) {
        localStorage.setItem("token", res.token);
        router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "Google Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError("Google Login was unsuccessful");
  };

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <main className="relative z-10 w-full min-h-screen flex items-center justify-center px-gutter pt-16 lg:pt-0 lg:ml-64 bg-background">
      <div className="absolute inset-0 z-0 opacity-10 bg-cover bg-center grayscale mix-blend-overlay" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDALU6zeHKPr8jiUpBmCCmeFOp3apsqBJxXYx5VEPi5ChYEbHirCQKsvKMpRCye4m_NwguQwgllPqxQ3I8egLJSkPgt9AedRqwvhTaKXMb-bK0mfmyimUkiDOAhxjPAWOzrabycM1MEf9Nq01T5W5nRY6S0TgRM2VG7moPfnRTGezxmD63fu8cZFrU6BSsEuX_UFPwmB8bThq_MFVirEv00nQ5jxwFuigYvpcsEIl6D4ghcz-Ou42Drrr-JMDyY_kRVTU7pUVogF9E5')" }}></div>

      <div className="bg-surface-container border border-outline-variant p-xl flex flex-col gap-lg shadow-[0_20px_40px_rgba(0,0,0,0.5)] w-full max-w-[480px] z-10">
        <div className="flex flex-col items-center justify-center gap-sm mb-sm text-center">
          <div className="w-12 h-12 flex items-center justify-center border border-outline-variant bg-surface mb-md">
            <span className="material-symbols-outlined text-primary-container text-headline-md icon-fill">language</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">KANJI_WORDLE</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">System Authentication</p>
        </div>

        <div className="w-full flex items-center justify-center">
          <GoogleLoginButton
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            theme="filled_black"
            size="large"
            width="100%"
          />
        </div>

        <div className="flex items-center gap-md my-xs">
          <div className="flex-1 h-px bg-outline-variant"></div>
          <span className="font-label-caps text-label-caps text-outline">OR</span>
          <div className="flex-1 h-px bg-outline-variant"></div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 text-sm text-center rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          {isRegister && (
            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="name">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} required className="w-full bg-surface-container-highest border border-outline-variant text-on-surface py-sm px-md focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all duration-200 font-body-md text-body-md placeholder:text-outline" id="name" placeholder="Enter your name" type="text" />
            </div>
          )}
          <div className="flex flex-col gap-xs">
            <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="email">Email Address</label>
            <input value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-surface-container-highest border border-outline-variant text-on-surface py-sm px-md focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all duration-200 font-body-md text-body-md placeholder:text-outline" id="email" placeholder="Enter your email" type="email" />
          </div>
          <div className="flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="password">Password</label>
              {!isRegister && <Link className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-container transition-colors" href="#">Recover</Link>}
            </div>
            <input value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-surface-container-highest border border-outline-variant text-on-surface py-sm px-md focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all duration-200 font-body-md text-body-md placeholder:text-outline tracking-[0.2em]" id="password" placeholder="••••••••" type="password" />
          </div>
          <button disabled={loading} className="w-full mt-sm py-md px-md border border-outline-variant bg-transparent text-on-surface font-label-caps text-label-caps hover:border-primary-container hover:text-primary-container hover:shadow-[0_0_12px_rgba(0,67,255,0.2)] transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-primary-container disabled:opacity-50" type="submit">
            {loading ? "Processing..." : (isRegister ? "Create Account" : "Initiate Session")}
          </button>
        </form>

        <div className="mt-xs text-center border-t border-outline-variant pt-lg">
          <p className="font-body-md text-body-md text-on-surface-variant">
            {isRegister ? "Already have clearance?" : "No clearance?"} 
            <button type="button" onClick={() => setIsRegister(!isRegister)} className="ml-2 text-on-surface hover:text-primary-container transition-colors underline decoration-outline-variant hover:decoration-primary-container underline-offset-4">
              {isRegister ? "Sign In" : "Request Access"}
            </button>
          </p>
        </div>
      </div>
      </main>
    </GoogleOAuthProvider>
  );
}
