import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { localRepo, ShopConfig } from '../lib/storage';

export interface AuthSession {
  user: {
    id: string;
    email: string;
    fullName: string;
  };
  shop: ShopConfig;
}

const SESSION_KEY = 'funilou_auth_session';

export const authService = {
  getCurrentSession(): AuthSession | null {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  async login(email: string, password: string): Promise<AuthSession> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const session: AuthSession = {
        user: {
          id: data.user.id,
          email: data.user.email || email,
          fullName: data.user.user_metadata?.full_name || 'Técnico Responsável',
        },
        shop: localRepo.getShopConfig(),
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return session;
    }

    // Offline / Demo mode: accept login and generate a local session
    if (!email || !password) {
      throw new Error('Preencha o e-mail e a senha.');
    }

    const session: AuthSession = {
      user: {
        id: 'user-demo-1',
        email,
        fullName: 'Operador / Funileiro',
      },
      shop: localRepo.getShopConfig(),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async logout(): Promise<void> {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(SESSION_KEY);
  }
};
