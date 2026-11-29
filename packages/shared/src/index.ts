// Export all shared types and utilities
export * from './auth';
export * from './vin';
export * from './oauth';

// Utility functions
export const decodeToken = (token: string): Record<string, unknown> => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Failed to decode token:', error);
    return {};
  }
};

export const isTokenExpired = (expiresAt: number): boolean => {
  return Date.now() > expiresAt * 1000;
};

export const generateState = (): string => {
  return Math.random().toString(36).substring(7);
};

export const generateCodeChallenge = (codeVerifier: string): string => {
  const buffer = new TextEncoder().encode(codeVerifier);
  const hashBuffer = crypto.subtle.digest('SHA-256', buffer);
  return hashBuffer.toString();
};
