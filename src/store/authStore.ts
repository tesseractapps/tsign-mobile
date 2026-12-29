import { create } from 'zustand';
import * as Sentry from '@sentry/react-native';
import * as authService from '../services/authService';
import { queryClient } from '../config/queryClient';
import type { AuthCredentials } from '../types/salesforce';
import { authLog, authLogError } from '../utils/authLog';
import { reportError } from '../utils/reportError';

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
    authLog(`checkSession: start (waiting ${STARTUP_DELAY_MS}ms for native side)`);
    await wait(STARTUP_DELAY_MS);
    try {
      const credentials = await authService.getCredentials();
      setSentryUser(credentials);
      set({ credentials, status: 'signedIn' });
      authLog('checkSession: status -> signedIn (main screen)');
    } catch {
      set({ credentials: null, status: 'signedOut' });
      authLog('checkSession: status -> signedOut (Login screen)');
    }
  },

  login: async () => {
    authLog('login: button pressed');
    set({ isBusy: true, error: null });
    try {
      const credentials = await authService.authenticate();
      setSentryUser(credentials);
      set({ credentials, status: 'signedIn' });
      Sentry.logger.info('Salesforce login succeeded');
      authLog('login: status -> signedIn (main screen)');
    } catch (err) {
      authLogError('login: failed, staying on Login screen', err);
      reportError('Salesforce login', err);
      set({
        error: 'Login failed: ' + authService.toErrorMessage(err),
        status: 'signedOut',
      });
    } finally {
      set({ isBusy: false });
      authLog('login: finished');
    }
  },

  logout: async () => {
    set({ isBusy: true });
    try {
      await authService.logout();
      Sentry.logger.info('Salesforce logout succeeded');
    } catch (err) {
      reportError('Salesforce logout', err);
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
