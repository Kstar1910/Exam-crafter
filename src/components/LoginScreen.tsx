import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Sparkles,
  School,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  UserCheck,
} from 'lucide-react';

interface LoginScreenProps {
  onSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onSuccess }) => {
  const { loginWithGmail, loginWithEmail, loginWithPhone, isLoading } = useAuth();

  const [authMethod, setAuthMethod] = useState<'gmail' | 'email' | 'phone'>('gmail');
  const [isSignUp, setIsSignUp] = useState(false);

  // Email form state
  const [email, setEmail] = useState('kalpesh.k@urmischool.ac.in');
  const [password, setPassword] = useState('Password@123');
  const [showPassword, setShowPassword] = useState(false);
  const [teacherName, setTeacherName] = useState('Kalpesh Kumar');

  // Phone form state
  const [phone, setPhone] = useState('9876543210');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('482910');
  const [otpTimer, setOtpTimer] = useState(45);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Gmail Login Handler
  const handleGmailLogin = async (customEmail?: string) => {
    setErrorMsg(null);
    try {
      const emailToUse = customEmail || 'kumarkalpesh223@gmail.com';
      await loginWithGmail(emailToUse, 'Kalpesh Kumar');
      onSuccess();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to authenticate via Google.');
    }
  };

  // Email Login Handler
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid school email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    try {
      await loginWithEmail(email, password, teacherName);
      onSuccess();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to sign in with email.');
    }
  };

  // Phone Login Handler
  const handleSendOtp = () => {
    if (!phone || phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    setErrorMsg(null);
    setOtpSent(true);
    setOtpTimer(45);
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!otpCode || otpCode.length !== 6) {
      setErrorMsg('Please enter the 6-digit OTP received on your mobile.');
      return;
    }

    try {
      await loginWithPhone(phone, otpCode);
      onSuccess();
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid OTP code.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#07162c] via-[#0a2240] to-[#0d2e57] text-white flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Header */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1.5 shadow-md ring-2 ring-sky-400/50">
            {/* Urmi School Emblem */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="46" fill="#0d2b45" />
              <circle cx="50" cy="50" r="42" fill="#ffffff" />
              <circle cx="50" cy="50" r="38" fill="#1b4965" />
              <path
                d="M50 20 L60 42 L82 42 L64 56 L71 78 L50 64 L29 78 L36 56 L18 42 L40 42 Z"
                fill="#ffd166"
              />
              <circle cx="50" cy="50" r="14" fill="#ffffff" />
              <path d="M50 38 L55 50 L45 50 Z" fill="#0d2b45" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-wider uppercase text-white">
              URMI SCHOOL, SAMA
            </h1>
            <p className="text-[11px] text-sky-300 font-medium tracking-wide">
              CBSE Affiliation No. 430043 • Vadodara
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-sky-200 border border-white/10">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Faculty & Staff Assessment Portal</span>
        </div>
      </div>

      {/* Center Auth Card */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-800 border border-slate-100">
          {/* Card Header */}
          <div className="text-center mb-6">
            <span className="inline-block text-[11px] font-bold tracking-wider uppercase text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-100 mb-2">
              Assessment Studio 2026-27
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              {isSignUp ? 'Create Faculty Account' : 'Teacher Portal Sign In'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Sign in to generate syllabus-aligned CBSE assessment papers & answer keys.
            </p>
          </div>

          {/* 3 Authentication Methods Tabs */}
          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1.5 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => {
                setAuthMethod('gmail');
                setErrorMsg(null);
              }}
              className={`py-2 px-1 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                authMethod === 'gmail'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Gmail</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMethod('email');
                setErrorMsg(null);
              }}
              className={`py-2 px-1 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                authMethod === 'email'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-sky-600" />
              <span>Email</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMethod('phone');
                setErrorMsg(null);
              }}
              className={`py-2 px-1 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                authMethod === 'phone'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Phone</span>
            </button>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Method 1: Gmail / Google Auth */}
          {authMethod === 'gmail' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <div className="w-12 h-12 rounded-full bg-white shadow-xs mx-auto mb-2 flex items-center justify-center ring-1 ring-slate-200">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-slate-800">Quick Google Sign In</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sign in instantly with your verified Gmail account.
                </p>

                {/* Detected / Recommended Account Card */}
                <div
                  onClick={() => handleGmailLogin('kumarkalpesh223@gmail.com')}
                  className="mt-3 p-3 bg-white rounded-xl border border-sky-200 hover:border-sky-400 hover:shadow-md transition-all cursor-pointer text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold text-xs flex items-center justify-center">
                      KK
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-sky-700">
                        Kalpesh Kumar
                      </div>
                      <div className="text-[11px] text-slate-500">kumarkalpesh223@gmail.com</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100">
                    Primary
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleGmailLogin()}
                disabled={isLoading}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="#fff"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                    </svg>
                    <span>Continue with Google / Gmail</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </div>
          )}

          {/* Method 2: Email & Password */}
          {authMethod === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-3.5">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Teacher Name
                  </label>
                  <input
                    type="text"
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="e.g. Kalpesh Kumar"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  School / Institutional Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@urmischool.ac.in"
                    className="w-full pl-9 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700">Password</label>
                  {!isSignUp && (
                    <button
                      type="button"
                      onClick={() => alert('Password reset link sent to your school email.')}
                      className="text-[11px] text-sky-600 hover:text-sky-800 font-medium"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-9 pr-10 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  <span>Keep me signed in</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50 mt-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isSignUp ? 'Create Faculty Account' : 'Sign In with Email'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-xs font-semibold text-slate-600 hover:text-sky-700 cursor-pointer"
                >
                  {isSignUp
                    ? 'Already have a registered account? Sign In'
                    : "New teacher at Urmi School? Register here"}
                </button>
              </div>
            </form>
          )}

          {/* Method 3: Phone Number & OTP */}
          {authMethod === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Registered Mobile Number
                </label>
                <div className="flex gap-2">
                  <div className="px-3 py-2.5 text-xs font-bold rounded-xl bg-slate-100 border border-slate-300 text-slate-700 flex items-center">
                    +91 (IND)
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    maxLength={10}
                    className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50 font-mono tracking-wider"
                  />
                </div>
              </div>

              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Send 6-Digit OTP</span>
                </button>
              ) : (
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Enter Verification Code:</span>
                    <span className="text-emerald-600 font-medium">OTP Sent to +91 {phone}</span>
                  </div>

                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    maxLength={6}
                    placeholder="482910"
                    className="w-full text-center tracking-[0.5em] text-lg font-bold font-mono py-2.5 rounded-xl border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-emerald-50/40 text-emerald-950"
                  />

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Simulated OTP: 482910</span>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="text-sky-600 hover:underline font-semibold"
                    >
                      Resend OTP
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verify & Proceed to Dashboard</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          )}

          {/* Quick Demo Bypass Button for Instant Review */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handleGmailLogin('kumarkalpesh223@gmail.com')}
              className="w-full py-2 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-sky-600" />
              <span>Instant Teacher Login (Kalpesh Kumar)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Footer Info */}
      <div className="max-w-6xl w-full mx-auto text-center py-2 text-xs text-sky-300/70 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© 2026 Urmi School, Sama. All Rights Reserved. CBSE Affiliated.</p>
        <p className="flex items-center gap-1.5">
          <span>CBSE NEP 2020 Aligned Assessment Studio</span>
          <span>•</span>
          <span className="text-emerald-400 font-semibold">Grades 1 to 5 Active</span>
        </p>
      </div>
    </div>
  );
};
