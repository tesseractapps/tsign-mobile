import * as Sentry from '@sentry/react-native';

const readCode = (source: unknown, keys: string[]): string | undefined => {
  if (typeof source !== 'object' || source === null) {
    return undefined;
  }
  const record = source as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    // Codes only, such as INVALID_SESSION_ID: free text can contain customer data
    if (/^[\w.-]{1,64}$/.test(String(value ?? ''))) {
      return String(value);
    }
  }
  return undefined;
};

/**
 * Reports a failure to Sentry. The Salesforce SDK rejects with plain objects, which Sentry
 * can't group or show a stack trace for, so those are wrapped in an Error. Only the error
 * code is copied: the full object can contain customer data.
 */
export const reportError = (operation: string, error: unknown) => {
  const code = readCode(error, ['errorCode', 'code', 'error']);
  const reported =
    error instanceof Error
      ? error
      : new Error(`${operation} failed${code ? ` (${code})` : ''}`);

  Sentry.captureException(reported, {
    tags: { operation, ...(code ? { errorCode: code } : {}) },
  });
  Sentry.logger.error(`${operation} failed`, {
    operation,
    errorCode: code ?? 'unknown',
  });
};
