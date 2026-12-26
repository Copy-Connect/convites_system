export type RegisterInput = {
  name?: string;
  email?: string;
  password?: string;
};

export type LoginInput = {
  email?: string;
  password?: string;
};

export type AuthUser = {
  id: string;
  name: string | null;
  email: string;
  isAdmin: boolean;
};

export type ChangePasswordInput = {
  currentPassword?: string;
  newPassword?: string;
};

export type RegisterOutput = {
  user: AuthUser;
  needsConfirmation: boolean;
};

export type LoginOutput = {
  token: string;
  user: AuthUser;
};
