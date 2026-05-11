// Updated auth utility to include role
export type UserRole = 'admin' | 'user';

export type CurrentUser = {
  id: string;
  role: UserRole;
  email: string;
  name: string;
};

export function getCurrentUser(): CurrentUser {
  // For development, we'll return a fixed user with admin role
  // In a real app, this would come from the session (e.g., via NextAuth)
  return {
    id: 'dev-user-id',
    role: 'admin', // Change to 'user' for regular user testing
    email: 'dev@example.com',
    name: 'Developer'
  };
}

// Helper function to check if current user is admin
export function isAdmin() {
  const user = getCurrentUser();
  return user.role === 'admin';
}

export function getCurrentUserId() {
  return getCurrentUser().id;
}
