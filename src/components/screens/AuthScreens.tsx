import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '../UIElements';

interface AuthScreensProps {
  currentView: string;
  setView: (view: string) => void;
  onLoginSuccess: (role: 'STUDENT' | 'INSTITUTE' | 'ADMIN', email: string) => void;
  addToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
}

export const AuthScreens: React.FC<AuthScreensProps> = ({
  currentView,
  setView,
  onLoginSuccess,
  addToast
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<'STUDENT' | 'INSTITUTE' | 'ADMIN'>('STUDENT');
  const [otpCode, setOtpCode] = useState(['', '', '', '']);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      addToast('Please enter both email and password.', 'error');
      return;
    }
    // Simulate auth success
    onLoginSuccess(selectedRole, email);
    addToast(`Successfully authenticated as ${selectedRole}! Welcome to ThePath.`, 'success');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      addToast('Please fill in all details.', 'error');
      return;
    }
    setView('otp-verification');
    addToast('A 4-digit security code has been sent to your email.', 'info');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const joinedOtp = otpCode.join('');
    if (joinedOtp.length < 4) {
      addToast('Please enter the complete 4-digit code.', 'error');
      return;
    }
    onLoginSuccess(selectedRole, email || 'registered@thepath.edu');
    addToast('OTP validated successfully! Account activated.', 'success');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otpCode];
    newOtp[index] = value.substring(value.length - 1);
    setOtpCode(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50/50">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xl max-w-md w-full space-y-6 animate-scaleIn">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3 h-3" /> ThePath Authentication
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {currentView === 'login' && 'Welcome Back'}
            {currentView === 'register' && 'Create Your Account'}
            {currentView === 'forgot-password' && 'Reset Password'}
            {currentView === 'otp-verification' && 'Two-Factor OTP'}
          </h2>
          <p className="text-xs text-slate-500">
            {currentView === 'login' && 'Access your personalized student or institute logs.'}
            {currentView === 'register' && 'Register as a student to apply directly to top schools.'}
            {currentView === 'forgot-password' && 'Enter your registered email to retrieve access.'}
            {currentView === 'otp-verification' && 'Validate your registration to secure your account.'}
          </p>
        </div>

        {/* 1. LOGIN SCREEN */}
        {currentView === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {/* Quick Demo Selector */}
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Simulated User Role</label>
              <div className="grid grid-cols-3 gap-2">
                {(['STUDENT', 'INSTITUTE', 'ADMIN'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setSelectedRole(r);
                      if (r === 'STUDENT') setEmail('student@thepath.edu');
                      else if (r === 'INSTITUTE') setEmail('admin@valenwood.edu');
                      else setEmail('super@thepath.gov');
                    }}
                    className={`py-1.5 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                      selectedRole === r
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block font-semibold uppercase">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-slate-400 block font-semibold uppercase">Password</label>
                <button
                  type="button"
                  onClick={() => setView('forgot-password')}
                  className="text-[10px] text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Sign In to Dashboard <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-500">New to ThePath? </span>
              <button
                type="button"
                onClick={() => setView('register')}
                className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
              >
                Create student account
              </button>
            </div>
          </form>
        )}

        {/* 2. REGISTER SCREEN */}
        {currentView === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block font-semibold uppercase">Legal Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block font-semibold uppercase">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="alex.mercer@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block font-semibold uppercase">Choose Security Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Verify Mobile via OTP <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-500">Already registered? </span>
              <button
                type="button"
                onClick={() => setView('login')}
                className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
              >
                Login
              </button>
            </div>
          </form>
        )}

        {/* 3. FORGOT PASSWORD SCREEN */}
        {currentView === 'forgot-password' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) {
                addToast('Please enter your email.', 'error');
                return;
              }
              addToast('If this email is in our database, a reset voucher link has been dispatched.', 'info');
              setView('login');
            }}
            className="space-y-4"
          >
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block font-semibold uppercase">Registered Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-md shadow-blue-500/10 cursor-pointer"
            >
              Dispatch Reset Voucher
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setView('login')}
                className="text-xs text-slate-400 hover:text-slate-600 font-semibold cursor-pointer"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}

        {/* 4. OTP VERIFICATION SCREEN */}
        {currentView === 'otp-verification' && (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div className="flex justify-center gap-3">
              {otpCode.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="w-12 h-14 bg-slate-50 border-2 border-slate-200 rounded-xl text-center text-xl font-bold focus:outline-none focus:border-blue-500"
                />
              ))}
            </div>

            <div className="text-center">
              <span className="text-[11px] text-slate-400">Didn't receive code? </span>
              <button
                type="button"
                onClick={() => addToast('New OTP dispatched.', 'info')}
                className="text-[11px] text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Resend security SMS
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Verify Code & Activate <ShieldCheck className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
