import { create } from 'zustand';
import * as Sentry from '@sentry/react-native';
import * as authService from '../services/authService';
import { queryClient } from '../config/queryClient';
import type { AuthCredentials } from '../types/salesforce';

type AuthStatus = 'checking' | 'signedOut' | 'signedIn';

interface AuthState {
  status: AuthStatus;
  credentials: AuthCredentials | null;
  error: string | null;
  isBusy: boolean;
  checkSession: () => Promise<void>;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

// The native activity may not be ready the moment JS starts, so the
// SDK template waits briefly before the first credentials check.
const STARTUP_DELAY_MS = 1000;

const wait = (ms: number) =>
  new Promise<void>(resolve => {
    setTimeout(() => resolve(), ms);
  });

// Tag Sentry events with the Salesforce user (id only, no personal data)
const setSentryUser = (credentials: AuthCredentials | null) => {
  Sentry.setUser(credentials ? { id: credentials.userId } : null);
};

export const useAuthStore = create<AuthState>()(set => ({
  status: 'checking',
  credentials: null,
  error: null,
  isBusy: false,

  // Call once on app start: restores an existing Salesforce session if there is one
  checkSession: async () => {
    await wait(STARTUP_DELAY_MS);
    try {
      const credentials = await authService.getCredentials();
      setSentryUser(credentials);
      set({ credentials, status: 'signedIn' });
    } catch {
      set({ credentials: null, status: 'signedOut' });
    }
  },

  login: async () => {
    set({ isBusy: true, error: null });
    try {
      const credentials = await authService.authenticate();
      setSentryUser(credentials);
      set({ credentials, status: 'signedIn' });
    } catch (err) {
      Sentry.captureException(err);
      set({
        error: 'Login failed: ' + authService.toErrorMessage(err),
        status: 'signedOut',
      });
    } finally {
      set({ isBusy: false });
    }
  },

  logout: async () => {
    set({ isBusy: true });
    try {
      await authService.logout();
    } catch (err) {
      Sentry.captureException(err);
    } finally {
      // Drop cached data from the previous user
      queryClient.clear();
      setSentryUser(null);
      set({
        credentials: null,
        status: 'signedOut',
        isBusy: false,
        error: null,
      });
    }
  },
}));
