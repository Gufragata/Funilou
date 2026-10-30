import React, { useState } from 'react';
import { Wrench, ShieldCheck, ArrowRight, Lock, Mail } from 'lucide-react';
import { STRINGS } from '../config/strings';
import { BRANDING } from '../config/branding';
import { authService, AuthSession } from '../services/authService';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

interface LoginPageProps {
  onLoginSuccess: (session: AuthSession) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const session = await authService.login(email.trim(), password);
      onLoginSuccess(session);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMessage(err.message || STRINGS.auth.invalidCredentials);
      } else {
        setErrorMessage(STRINGS.auth.invalidCredentials);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = () => {
    setEmail('contato@oficinapremium.com.br');
    setPassword('oficina123');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-sky-500/25 mb-4">
            <Wrench size={32} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {STRINGS.auth.title}
          </h1>
          <p className="text-sm text-slate-400">
            {STRINGS.auth.subtitle}
          </p>
        </div>

        {/* Error alert */}
        {errorMessage && (
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-sm flex items-center gap-2">
            <ShieldCheck size={18} className="text-rose-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label={STRINGS.auth.emailLabel}
            placeholder={STRINGS.auth.emailPlaceholder}
            type="email"
            value={email}
            required
            leftIcon={<Mail size={18} />}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label={STRINGS.auth.passwordLabel}
            placeholder={STRINGS.auth.passwordPlaceholder}
            type="password"
            value={password}
            required
            leftIcon={<Lock size={18} />}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            variant="primary"
            size="xl"
            fullWidth
            disabled={isLoading}
            icon={<ArrowRight size={20} />}
          >
            {isLoading ? 'Entrando...' : STRINGS.auth.submitButton}
          </Button>
        </form>

        {/* Demo Fast Access Pill */}
        <div className="pt-2 border-t border-slate-800 text-center">
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="text-xs text-sky-400 hover:text-sky-300 font-medium underline underline-offset-4 p-1"
          >
            Preencher dados de teste da oficina
          </button>
          <p className="text-[11px] text-slate-500 mt-2">
            {STRINGS.auth.demoNotice}
          </p>
        </div>
      </div>

      {/* Discrete footer */}
      <div className="mt-8 text-center text-xs text-slate-600">
        <p>{BRANDING.APP_DISCRETE_FOOTER}</p>
      </div>
    </div>
  );
};
