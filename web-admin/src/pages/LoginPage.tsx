import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { authService, LoginCredentials } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import { Coffee, Lock, User, ArrowRight, ShieldCheck, Sparkles, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (response) => {
      if (response.success) {
        // Check if accessing from mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        // Restrict admin roles to PC only
        if (isMobile && ['super_admin', 'admin', 'cashier'].includes(response.data.role)) {
          setError('Admin access is restricted to PC web browsers only. Please use a desktop computer.');
          return;
        }

        // Restrict customer access to mobile only
        if (response.data.role === 'customer') {
          setError('Customer access is restricted to mobile devices only. Please use the mobile app or mobile browser.');
          return;
        }

        setAuth(
          {
            id: response.data.user_id,
            email: response.data.email,
            role: response.data.role as any,
            branch_id: response.data.branch_id ?? response.data.profile?.branch_id ?? null,
            first_name: response.data.profile?.first_name ?? '',
            last_name: response.data.profile?.last_name ?? '',
            phone: response.data.profile?.phone ?? '',
            profile_image: response.data.profile?.profile_image ?? null,
            profile: response.data.profile,
          },
          response.data.token
        );

        switch (response.data.role) {
          case 'super_admin':
            navigate('/super-admin/dashboard');
            break;
          case 'admin':
            navigate('/admin/dashboard');
            break;
          case 'cashier':
            navigate('/employee/dashboard');
            break;
          case 'rider':
            navigate('/employee/dashboard');
            break;
          default:
            navigate('/login');
        }
      }
    },
    onError: (error: any) => {
      setError(error.response?.data?.message || 'Login failed. Please try again.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    loginMutation.mutate(formData);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5efe9] px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 top-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-rose-100/50 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[32px] border border-white/70 bg-white/65 shadow-[0_35px_80px_-25px_rgba(47,33,27,0.35)] backdrop-blur-xl md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative hidden min-h-[620px] bg-gradient-to-br from-[#2f2019] via-[#3b2a20] to-[#1f130d] p-8 text-white md:flex md:flex-col md:justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(251,146,60,0.18),transparent_22%)]" />

            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-stone-200 backdrop-blur">
                <Sparkles className="h-4 w-4 text-amber-300" />
                Premium operations hub
              </div>

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-[#2b1711] shadow-xl shadow-orange-500/20">
                <Coffee className="h-8 w-8" />
              </div>

              <h1 className="text-4xl font-black tracking-tight">COFFEE LANG</h1>
              <p className="mt-3 max-w-md text-base text-stone-300">
                Manage orders, staff, riders, and store performance from a single elegant workspace.
              </p>
            </div>

            <div className="relative z-10 space-y-4">
              {[
                'Live order visibility',
                'Staff and rider oversight',
                'Smart inventory monitoring',
              ].map((label) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-stone-100">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative bg-[#fffdfb]/90 p-6 sm:p-8 lg:p-10">
            <div className="mb-8 text-center md:text-left">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-coffee-600">Welcome back</p>
              <h2 className="mt-2 text-3xl font-black text-stone-900">Sign in</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">Email address</label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-coffee-500" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input w-full pl-11 pr-4"
                    placeholder="admin@coffeelang.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-coffee-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="input w-full pl-11 pr-12"
                    placeholder="•••••••••"
                    required
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 transition hover:text-coffee-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-coffee-600 to-coffee-500 px-4 py-3.5 text-base font-semibold text-white shadow-lg shadow-coffee-700/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loginMutation.isPending ? 'Signing in...' : 'Sign in'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-stone-500">
              © 2024 COFFEE LANG. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
