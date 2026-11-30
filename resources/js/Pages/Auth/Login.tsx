import React, { FormEventHandler } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Lock, Mail, ShieldAlert } from 'lucide-react';

export default function Login({ status }: { status?: string }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4">
            <Head title="Acceso Administrativo — Plásticos JalMex" />

            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 space-y-6">
                {/* Brand Logo */}
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center -space-x-2 justify-center mb-1">
                        <div className="w-10 h-10 rounded-full bg-accent-600 flex items-center justify-center text-white font-black text-sm shadow-md" />
                        <div className="w-10 h-10 rounded-full bg-jalmex-700 flex items-center justify-center text-white font-black text-sm shadow-md" />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight font-heading">
                        Plásticos<span className="text-jalmex-700">JalMex</span>
                    </h1>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                        Panel de Control del Catálogo Digital
                    </p>
                </div>

                {status && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl font-medium">
                        {status}
                    </div>
                )}

                {Object.keys(errors).length > 0 && (
                    <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <div>
                            {Object.values(errors).map((err, i) => (
                                <p key={i} className="font-semibold">{err}</p>
                            ))}
                        </div>
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                            Correo Electrónico
                        </label>
                        <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 focus:border-jalmex-700 transition"
                                autoComplete="username"
                                placeholder="admin@plasticosjalmex.com"
                                onChange={(e) => setData('email', e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                            Contraseña
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 focus:border-jalmex-700 transition"
                                autoComplete="current-password"
                                placeholder="••••••••"
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="rounded text-jalmex-700 focus:ring-jalmex-700"
                            />
                            <span className="text-slate-600 font-medium">Recordarme</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-extrabold text-xs shadow-md transition disabled:opacity-50"
                    >
                        {processing ? 'Iniciando sesión...' : 'Entrar al Panel de Control'}
                    </button>
                </form>

                <div className="pt-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
                    Sistema privado y seguro • Plásticos JalMex 2026
                </div>
            </div>
        </div>
    );
}
