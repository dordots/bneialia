import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "695952fd31d9ede88c260f1d", 
  requiresAuth: true // Ensure authentication is required for all operations
});
