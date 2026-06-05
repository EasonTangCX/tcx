'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem('demo_token');
    const userData = localStorage.getItem('demo_user');
    if (saved && userData) {
      try {
        const user = JSON.parse(userData) as User;
        setState({ user, token: saved, isAuthenticated: true, isLoading: false });
      } catch {
        localStorage.removeItem('demo_token');
        localStorage.removeItem('demo_user');
        setState(s => ({ ...s, isLoading: false }));
      }
    } else {
      setState(s => ({ ...s, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    if (username === 'admin' && password === '123456') {
      const user: User = {
        id: 1, username: 'admin', role: 'admin',
        realName: '系统管理员', department: '信息中心',
      };
      const token = 'demo_jwt_token_' + Date.now();
      localStorage.setItem('demo_token', token);
      localStorage.setItem('demo_user', JSON.stringify(user));
      setState({ user, token, isAuthenticated: true, isLoading: false });
    } else {
      throw new Error('用户名或密码错误');
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('demo_token');
    localStorage.removeItem('demo_user');
    setState({ user: null, token: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    return null;
  }

  return <>{children}</>;
}
