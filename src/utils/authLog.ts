/**
 * Debug logging for the login flow. Every line starts with "[Auth]" so it is
 * easy to filter in Metro, Xcode or `adb logcat`. Only active in dev builds.
 * Never pass access or refresh tokens to these functions.
 */
const startedAt = Date.now();

const stamp = () => `+${((Date.now() - startedAt) / 1000).toFixed(1)}s`;

export const authLog = (step: string, details?: Record<string, unknown>) => {
  if (!__DEV__) {
    return;
  }
  if (details) {
    console.log(`[Auth] ${stamp()} ${step}`, details);
  } else {
    console.log(`[Auth] ${stamp()} ${step}`);
  }
};

export const authLogError = (step: string, error: unknown) => {
  if (!__DEV__) {
    return;
  }
  console.warn(`[Auth] ${stamp()} ${step}`, error);
};

/** Safe summary of credentials: identifies the session without exposing tokens. */
export const describeCredentials = (credentials: unknown) => {
  const c = (credentials ?? {}) as Record<string, unknown>;
  return {
    userId: c.userId,
    orgId: c.orgId,
    instanceUrl: c.instanceUrl,
    loginUrl: c.loginUrl,
    communityUrl: c.communityUrl,
    hasAccessToken: typeof c.accessToken === 'string' && c.accessToken !== '',
  };
};
