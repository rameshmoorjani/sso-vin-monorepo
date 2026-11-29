// OAuth and Cognito Configuration
export interface OAuthConfig {
  clientId: string;
  domain: string;
  redirectUri: string;
  responseType: string;
  scope: string;
  grantType: string;
}

export interface OAuthToken {
  accessToken: string;
  idToken: string;
  refreshToken?: string;
  tokenType: string;
  expiresIn: number;
  expiresAt: number;
}

export interface OAuthCodeExchange {
  code: string;
  state: string;
  redirectUri: string;
}

export interface MockCognitoUser {
  id: string;
  email: string;
  username: string;
  password: string; // only for mock testing
  fullName: string;
  createdAt: Date;
}

export interface MockCognitoConfig {
  users: MockCognitoUser[];
  port: number;
  redirectUris: string[];
}
