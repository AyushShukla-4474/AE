import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Phone,
  User as LucideUser,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Loader2,
  ChevronDown,
  Globe,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuth } from "@/contexts/AuthContext";

type Tab = "email" | "phone" | "username";

const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const PHONE_REGEX = /^\d{10,15}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [activeTab, setActiveTab] = useState<Tab>("email");

  // common states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);

  // email form
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const emailRef = useRef<HTMLInputElement | null>(null);

  // username form
  const [username, setUsername] = useState("");
  const [usernameTouched, setUsernameTouched] = useState(false);

  // password (shared)
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // phone form
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [showCountryList, setShowCountryList] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const otpInputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [resendTimer, setResendTimer] = useState(0);
  const otpCodeRef = useRef<string | null>(null);

  // captcha (after 3 failed attempts)
  const [captchaChecked, setCaptchaChecked] = useState(false);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => setResendTimer((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  useEffect(() => {
    // focus input depending on active tab
    if (activeTab === "email") {
      emailRef.current?.focus();
    }
  }, [activeTab]);

  useEffect(() => {
    // simple cleanup on mount
    otpInputsRef.current = otpInputsRef.current.slice(0, 6);
  }, []);

  const isEmailValid = () => EMAIL_REGEX.test(email);
  const isPhoneValid = () => PHONE_REGEX.test(phone.replace(/[^0-9]/g, ""));
  const isUsernameValid = () => USERNAME_REGEX.test(username) || EMAIL_REGEX.test(username);
  const isPasswordValid = () => password.length >= 8;

  const disabledForEmail = () => !(isEmailValid() && isPasswordValid() && (failedAttempts < 3 ? true : captchaChecked));

  const handleSignIn = async (method: Tab) => {
    setErrorMessage(null);
    setIsLoading(true);
    try {
      if (method === "phone") {
        if (!otpSent) {
          // send OTP
          otpCodeRef.current = String(Math.floor(100000 + Math.random() * 900000));
          setOtpSent(true);
          setResendTimer(60);
          return;
        }
        // verify OTP
        if (otp.join("") !== otpCodeRef.current) {
          setErrorMessage("Invalid code. Please try again.");
          setOtp(["", "", "", "", "", ""]);
          otpInputsRef.current[0]?.focus();
          setFailedAttempts((s) => s + 1);
          return;
        }
        // phone verified: proceed to login simulation
        await login(`${countryCode}${phone}`, "");
        navigate("/dashboard");
        return;
      }

      // email / username flow
      const identifier = method === "email" ? email : username;
      if (!isPasswordValid()) {
        setErrorMessage("Password must be at least 8 characters.");
        setFailedAttempts((s) => s + 1);
        return;
      }

      await login(identifier, password);
      // success
      navigate("/dashboard");
    } catch (err) {
      setErrorMessage("Invalid credentials. Please try again.");
      setFailedAttempts((s) => s + 1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOTP = () => {
    if (!isPhoneValid()) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }
    // generate and "send" OTP
    otpCodeRef.current = String(Math.floor(100000 + Math.random() * 900000));
    setOtpSent(true);
    setResendTimer(60);
    setErrorMessage(null);
  };

  const handleResend = () => {
    otpCodeRef.current = String(Math.floor(100000 + Math.random() * 900000));
    setResendTimer(60);
    setErrorMessage(null);
  };

  const onOtpInput = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;
    const copy = [...otp];
    copy[index] = value;
    setOtp(copy);
    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
    if (!value && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
    // auto-submit if filled
    if (copy.every((d) => d !== "")) {
      handleSignIn("phone");
    }
  };

  const pasteOtp = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("Text").trim();
    if (!/^[0-9]{6}$/.test(pasted)) return;
    const arr = pasted.split("").slice(0, 6);
    setOtp(arr);
    setTimeout(() => otpInputsRef.current[5]?.focus(), 0);
    e.preventDefault();
    handleSignIn("phone");
  };

  const countryOptions = [
    { code: "+91", label: "India" },
    { code: "+1", label: "United States" },
    { code: "+44", label: "United Kingdom" },
    { code: "+65", label: "Singapore" },
    { code: "+971", label: "UAE" },
  ];

  return (
    <div className="min-h-screen relative bg-background text-foreground">
      <AuthBackground />
      <Navbar />

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <div
          className="w-full max-w-[520px] mx-auto animate-in duration-500"
          style={{ animationName: "fade-in-up", animationDuration: "500ms", animationTimingFunction: "ease-out", animationDelay: "200ms" }}
        >
          <div
            className="rounded-2xl"
            style={{
              background: "rgba(13,17,23,0.85)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(111,255,155,0.25)",
              borderRadius: 24,
              padding: 48,
              boxShadow: "0 10px 50px rgba(0,0,0,0.5), 0 0 60px rgba(111,255,155,0.12)",
            }}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <div className="mx-auto mb-4" style={{ width: 48, height: 48 }}>
                <div className="rounded-full grid place-items-center" style={{ width: 48, height: 48 }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M3 12h4l3-8 4 16 3-8h4" stroke="#6fff9b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <h1 className="text-3xl font-bold" style={{ color: "#ffffff", letterSpacing: "-0.5px" }}>
                Welcome Back
              </h1>
              <p className="mt-2 text-sm" style={{ color: "#b5b5b5", maxWidth: 400, margin: "0 auto" }}>
                Sign in to access your AI-powered market intelligence
              </p>
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div
                className="rounded-lg px-1 py-1 flex items-center"
                style={{ background: "rgba(26,31,46,0.5)", padding: 6, borderRadius: 12 }}
                role="tablist"
                aria-label="Login methods"
              >
                {(["email", "phone", "username"] as Tab[]).map((t) => {
                  const active = t === activeTab;
                  return (
                    <button
                      key={t}
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveTab(t);
                        setErrorMessage(null);
                        // reset phone/otp when switching
                        setOtpSent(false);
                        setOtp(["", "", "", "", "", ""]);
                      }}
                      className={`flex-1 h-11 flex items-center justify-center gap-2 select-none transition-all duration-200`} 
                      style={{
                        borderRadius: 8,
                        background: active ? "linear-gradient(90deg,#6fff9b,#4ade80)" : "transparent",
                        color: active ? "#0d1117" : "#6b7280",
                        fontWeight: active ? 600 : 500,
                        boxShadow: active ? "0 4px 12px rgba(111,255,155,0.3)" : "none",
                        transform: active ? "none" : undefined,
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {t === "email" && <Mail className="w-4 h-4" style={{ color: active ? "#0d1117" : "#6b7280" }} />}
                        {t === "phone" && <Phone className="w-4 h-4" style={{ color: active ? "#0d1117" : "#6b7280" }} />}
                        {t === "username" && <LucideUser className="w-4 h-4" style={{ color: active ? "#0d1117" : "#6b7280" }} />}
                        <span style={{ fontSize: 14 }}>{t === "username" ? "Username" : t.charAt(0).toUpperCase() + t.slice(1)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Security badge */}
            <div className="flex items-center gap-3 mb-4" style={{ background: "rgba(16,185,129,0.06)", padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(16,185,129,0.3)" }}>
              <CheckCircle className="w-4 h-4" style={{ color: "#10B981" }} />
              <div style={{ color: "#10B981", fontSize: 13 }}>Secure 256-bit SSL Connection</div>
            </div>

            {/* Dynamic form area */}
            <div style={{ transition: "height 300ms ease" }}>
              {/* Email Form */}
              {activeTab === "email" && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label style={{ color: "#b5b5b5", fontSize: 14, fontWeight: 500 }}>Email Address</label>
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#6b7280" }} />
                      <input
                        ref={emailRef}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setEmailTouched(true)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className="w-full h-14 pl-12 pr-12 rounded-lg"
                        style={{ background: "rgba(26,31,46,0.5)", border: `1px solid rgba(111,255,155,${emailTouched && !isEmailValid() ? 0.4 : 0.2})`, color: "#ffffff", paddingLeft: 48 }}
                      />
                      {emailTouched && isEmailValid() && (
                        <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#10B981" }} />
                      )}
                      {emailTouched && !isEmailValid() && (
                        <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#EF4444" }} />
                      )}
                      {emailTouched && !isEmailValid() && (
                        <div className="text-sm mt-2" style={{ color: "#EF4444" }}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                            <AlertTriangle className="w-4 h-4" /> Please enter a valid email address
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label style={{ color: "#b5b5b5", fontSize: 14, fontWeight: 500 }}>Password</label>
                      <a href="/forgot-password" className="text-sm" style={{ color: "#6fff9b" }}>Forgot Password?</a>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#6b7280" }} />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        className="w-full h-14 pl-12 pr-12 rounded-lg"
                        style={{ background: "rgba(26,31,46,0.5)", border: `1px solid rgba(111,255,155,0.2)`, color: "#ffffff" }}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2">
                        {showPassword ? <EyeOff className="w-5 h-5" style={{ color: "#6b7280" }} /> : <Eye className="w-5 h-5" style={{ color: "#6b7280" }} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5" />
                      <span style={{ color: "#b5b5b5" }}>Remember me</span>
                    </label>
                  </div>

                  {failedAttempts >= 3 && (
                    <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)", padding: 16, borderRadius: 12, marginTop: 12 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", color: "#F59E0B" }}>
                        <AlertTriangle className="w-5 h-5" /> For security, please verify you are human
                      </div>
                      <div style={{ marginTop: 12 }}>
                        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <input type="checkbox" checked={captchaChecked} onChange={(e) => setCaptchaChecked(e.target.checked)} />
                          <span style={{ color: "#b5b5b5" }}>I'm not a robot</span>
                        </label>
                      </div>
                    </div>
                  )}

                  <div>
                    <button
                      type="button"
                      onClick={() => handleSignIn("email")}
                      disabled={isLoading || !isEmailValid() || !isPasswordValid() || (failedAttempts >= 3 && !captchaChecked)}
                      className="w-full h-14 rounded-lg flex items-center justify-center gap-3"
                      style={{
                        background: "linear-gradient(135deg,#6fff9b,#4ade80)",
                        color: "#0d1117",
                        fontWeight: 700,
                        boxShadow: "0 4px 16px rgba(111,255,155,0.35)",
                        border: "none",
                      }}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Signing In...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign In to Dashboard</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>

                  {errorMessage && (
                    <div className="mt-3" style={{ color: "#EF4444" }}>
                      {errorMessage}
                    </div>
                  )}
                </div>
              )}

              {/* Phone Form */}
              {activeTab === "phone" && (
                <div className="space-y-4">
                  {!otpSent ? (
                    <>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label style={{ color: "#b5b5b5", fontSize: 14, fontWeight: 500 }}>Phone Number</label>
                        </div>
                        <div className="relative" style={{ display: "flex", gap: 8 }}>
                          <div style={{ width: 100, height: 56, borderRadius: 12, background: "rgba(26,31,46,0.7)", display: "flex", alignItems: "center", padding: "0 12px", border: "1px solid rgba(111,255,155,0.15)" }}>
                            <button type="button" onClick={() => setShowCountryList((s) => !s)} style={{ display: "flex", gap: 8, alignItems: "center", background: "transparent", border: "none", cursor: "pointer", color: "#6b7280" }}>
                              <span style={{ fontSize: 18 }}>{countryCode}</span>
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </div>

                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
                            placeholder="10-digit mobile number"
                            className="flex-1 h-14 rounded-lg"
                            style={{ background: "rgba(26,31,46,0.5)", border: "1px solid rgba(111,255,155,0.2)", color: "#ffffff", paddingLeft: 16 }}
                          />

                          {showCountryList && (
                            <div style={{ position: "absolute", top: 70, left: 0, zIndex: 50, width: 300, background: "rgba(13,17,23,0.95)", border: "1px solid rgba(111,255,155,0.25)", borderRadius: 12, padding: 8 }}>
                              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                                <input placeholder="Search countries" className="h-11 rounded-md p-2 w-full" style={{ background: "rgba(26,31,46,0.6)", border: "1px solid rgba(255,255,255,0.03)", color: "#ffffff" }} />
                              </div>
                              <div style={{ maxHeight: 240, overflow: "auto" }}>
                                {countryOptions.map((c) => (
                                  <div key={c.code} onClick={() => { setCountryCode(c.code); setShowCountryList(false); }} style={{ padding: 12, display: "flex", justifyContent: "space-between", cursor: "pointer", color: "#ffffff" }}>
                                    <div>{c.label}</div>
                                    <div style={{ color: "#6b7280" }}>{c.code}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={handleSendOTP}
                          disabled={!isPhoneValid()}
                          className="w-full h-14 rounded-lg flex items-center justify-center gap-3"
                          style={{ background: "linear-gradient(135deg,#6fff9b,#4ade80)", color: "#0d1117", fontWeight: 700, boxShadow: "0 4px 16px rgba(111,255,155,0.35)" }}
                        >
                          <span>Send Verification Code</span>
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <div style={{ color: "#b5b5b5", marginBottom: 8 }}>Enter verification code</div>
                        <div style={{ color: "#6b7280", marginBottom: 12 }}>We sent a 6-digit code to {countryCode} ••• {phone.slice(-4)}</div>
                        <div onPaste={pasteOtp} style={{ display: "flex", gap: 8 }}>
                          {otp.map((d, i) => (
                            <input
                              key={i}
                              ref={(el) => (otpInputsRef.current[i] = el)}
                              value={otp[i]}
                              onChange={(e) => onOtpInput(i, e.target.value)}
                              maxLength={1}
                              inputMode="numeric"
                              className="w-14 h-16 text-center rounded-lg"
                              style={{ background: "rgba(26,31,46,0.5)", border: "1px solid rgba(111,255,155,0.2)", color: "#ffffff", fontSize: 20 }}
                            />
                          ))}
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div style={{ color: "#6b7280" }}>{resendTimer > 0 ? `Resend code in 0:${resendTimer.toString().padStart(2, "0")}` : "Didn't receive code?"}</div>
                          <div>
                            <button type="button" disabled={resendTimer > 0} onClick={handleResend} style={{ color: "#6fff9b" }}>
                              Resend Code
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {errorMessage && <div style={{ color: "#EF4444" }}>{errorMessage}</div>}
                </div>
              )}

              {/* Username Form */}
              {activeTab === "username" && (
                <div className="space-y-4">
                  <div>
                    <label style={{ color: "#b5b5b5", fontSize: 14, fontWeight: 500 }}>Username or Email</label>
                    <div className="relative mt-2">
                      <LucideUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#6b7280" }} />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onBlur={() => setUsernameTouched(true)}
                        placeholder="Enter username or email"
                        className="w-full h-14 pl-12 pr-4 rounded-lg"
                        style={{ background: "rgba(26,31,46,0.5)", border: "1px solid rgba(111,255,155,0.2)", color: "#ffffff" }}
                      />
                      <div className="text-sm mt-2" style={{ color: "#6b7280" }}>
                        You can use your username or email address
                      </div>
                    </div>
                  </div>

                  <div>
                    <label style={{ color: "#b5b5b5", fontSize: 14, fontWeight: 500 }}>Password</label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#6b7280" }} />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full h-14 pl-12 pr-12 rounded-lg"
                        style={{ background: "rgba(26,31,46,0.5)", border: "1px solid rgba(111,255,155,0.2)", color: "#ffffff" }}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2">
                        {showPassword ? <EyeOff className="w-5 h-5" style={{ color: "#6b7280" }} /> : <Eye className="w-5 h-5" style={{ color: "#6b7280" }} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => handleSignIn("username")}
                      disabled={!isUsernameValid() || !isPasswordValid()}
                      className="w-full h-14 rounded-lg flex items-center justify-center gap-3"
                      style={{ background: "linear-gradient(135deg,#6fff9b,#4ade80)", color: "#0d1117", fontWeight: 700, boxShadow: "0 4px 16px rgba(111,255,155,0.35)" }}
                    >
                      <span>Sign In to Dashboard</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Divider*/}
            <div style={{ marginTop: 24, borderTop: "1px solid rgba(111,255,155,0.08)", paddingTop: 18 }}>
              <div className="text-center" style={{ color: "#6b7280" }}>
                <span>or</span>
              </div>

              <div style={{ marginTop: 18 }}>
                <button
                  type="button"
                  onClick={() => (window.location.href = "/auth/google")}
                  className="w-full h-12 rounded-md flex items-center justify-center gap-3"
                  style={{ background: "#ffffff", color: "#3c4043", border: "1px solid #e2e8f0" }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
                    <path fill="#EA4335" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#4285F4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => (window.location.href = "/auth/apple")}
                  className="w-full h-12 rounded-md flex items-center justify-center gap-3 mt-3"
                  style={{ background: "#000000", color: "#ffffff", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M16.365 1.43c0 1.02-.39 2.02-1.1 2.78-.73.78-1.9 1.64-3.2 1.44-.07-.7.16-1.62.55-2.37.39-.73 1.05-1.51 1.8-1.98.68-.42 1.54-.87 2.05-.47.03.03.06.05.08.1zM12.9 4.5c1.02 0 2.45.4 3.46 1.03.92.55 1.63 1.28 2.22 2.11.55.77.95 1.62 1.17 2.46.36 1.4.14 2.99-.7 4.34-.6.92-1.5 1.87-2.7 1.86-.93-.01-1.41-.6-2.64-.6-1.22 0-1.73.6-2.65.6-1.22 0-2.05-1.02-2.66-1.94C6.07 14.33 5.6 12.8 5.9 11.2c.26-1.3 1-2.49 2.02-3.28 1.13-.86 2.54-1.22 3.98-1.22z" fill="#fff" />
                  </svg>
                  <span>Continue with Apple</span>
                </button>
              </div>

              {/* Signup prompt */}
              <div className="text-center mt-6" style={{ borderTop: "1px solid rgba(111,255,155,0.08)", paddingTop: 18 }}>
                <div style={{ color: "#b5b5b5" }}>Don't have an account? <a href="/signup" style={{ color: "#6fff9b", fontWeight: 600 }}>Create Account</a></div>
                <div style={{ marginTop: 10, color: "#6b7280" }}>
                  <a href="/help" style={{ color: "#6b7280" }}>Need Help?</a> <span style={{ margin: "0 8px" }}>•</span> <a href="/privacy" style={{ color: "#6b7280" }}>Privacy Policy</a> <span style={{ margin: "0 8px" }}>•</span> <a href="/terms" style={{ color: "#6b7280" }}>Terms of Service</a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
