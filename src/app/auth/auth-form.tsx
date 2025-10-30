'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function AuthForm() {
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (signUpData.user) {
      const { error: storeError } = await supabase.from('stores').insert({
        name: 'Meu Supermercado', // Default store name
        owner_id: signUpData.user.id,
      });

      if (storeError) {
        setError('Error creating store: ' + storeError.message);
      } else {
        setMessage('Registration successful! Redirecting to dashboard...');
        router.push('/dashboard');
      }
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage('Login successful! Redirecting to dashboard...');
      router.push('/dashboard');
    }
  };

  return (
    <>
      <h1 className="text-text-primary-light dark:text-text-primary-dark tracking-tight text-[32px] font-bold leading-tight text-center pb-2">
        {isRegistering ? 'Crie sua conta de Lojista' : 'Bem-vindo(a) de volta!'}
      </h1>
      <p className="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal leading-normal pb-6 text-center">
        {isRegistering ? 'Preencha os campos para começar a divulgar suas promoções' : 'Faça login para continuar'}
      </p>

      {/* Segmented Buttons */}
      <div className="flex w-full px-4 py-3">
        <div className="flex h-12 flex-1 items-center justify-center rounded-lg bg-gray-200 dark:bg-black/20 p-1">
          <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal transition-all duration-200 ${!isRegistering ? 'bg-white dark:bg-input-bg-dark shadow-sm text-text-primary-light dark:text-text-primary-dark' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}>
            <span className="truncate">Entrar</span>
            <input type="radio" name="auth-toggle" value="login" checked={!isRegistering} onChange={() => setIsRegistering(false)} className="invisible w-0" />
          </label>
          <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal transition-all duration-200 ${isRegistering ? 'bg-white dark:bg-input-bg-dark shadow-sm text-text-primary-light dark:text-text-primary-dark' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}>
            <span className="truncate">Cadastrar</span>
            <input type="radio" name="auth-toggle" value="register" checked={isRegistering} onChange={() => setIsRegistering(true)} className="invisible w-0" />
          </label>
        </div>
      </div>

      {/* Form Fields */}
      <form onSubmit={isRegistering ? handleRegister : handleLogin} className="flex w-full flex-col gap-4 px-4 py-3">
        <label className="flex flex-col w-full">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-text-secondary-light dark:text-text-secondary-dark">mail</span>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-input-bg-light dark:bg-input-bg-dark h-14 placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark pl-12 pr-4 py-3 text-base font-normal leading-normal transition-colors"
              placeholder="seuemail@dominio.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </label>
        <label className="flex flex-col w-full">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-text-secondary-light dark:text-text-secondary-dark">lock</span>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-input-bg-light dark:bg-input-bg-dark h-14 placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark pl-12 pr-4 py-3 text-base font-normal leading-normal transition-colors"
              placeholder="Senha"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </label>

        {/* Forgot Password Link - Only shows on login */}
        {!isRegistering && (
          <div className="w-full px-4 text-right mb-4">
            <a className="text-sm font-medium text-primary hover:underline" href="#">Esqueci minha senha</a>
          </div>
        )}

        {/* Primary CTA Button */}
        <div className="w-full px-4 py-3">
          <button type="submit" className="flex h-14 w-full items-center justify-center rounded-lg bg-primary px-6 text-base font-medium text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-95">
            {isRegistering ? 'Cadastrar' : 'Entrar'}
          </button>
        </div>

        {error && <p className="text-red-500 text-center">{error}</p>}
        {message && <p className="text-green-500 text-center">{message}</p>}
      </form>
    </>
  );
}