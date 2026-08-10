'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';

export default function LoginPage() {
  const router = useRouter();

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // ponytail: demo-only login; replace with a server action when an auth backend exists.
    router.push('/home');
  }

  return (
    <main className="min-h-dvh bg-white">
      <div className="grid min-h-dvh w-full overflow-hidden bg-white lg:grid-cols-2">
        <section className="relative hidden min-h-dvh overflow-hidden lg:block">
          <Image
            src="/illustration.png"
            alt="Smart farm controlled with connected agricultural technology"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 0px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-transparent to-emerald-950/10" />
          <div className="absolute inset-x-10 bottom-10 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-200">Smart Barn System</p>
            <h2 className="mt-3 max-w-lg text-3xl font-bold leading-tight">Monitor your barn, wherever you are.</h2>
          </div>
        </section>

        <section className="flex items-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-12 flex items-center gap-3 text-emerald-900">
              <span className="grid size-11 place-items-center rounded-xl bg-emerald-600 text-white">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2 2 7l10 5 10-5-10-5Z" />
                  <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
                </svg>
              </span>
              <span className="text-xl font-extrabold tracking-tight">STORAVEST</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-500">Sign in to your barn control system</p>

            <form onSubmit={login} className="mt-9 space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required placeholder="operator@storavest.id" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</label>
                  <button type="button" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">Forgot password?</button>
                </div>
                <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500" />
              </div>
              <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:brightness-105 active:scale-[0.99]">Sign in</button>
            </form>

            <p className="mt-10 text-center text-xs text-slate-400">STORAVEST · Smart Barn Control System</p>
          </div>
        </section>
      </div>
    </main>
  );
}
