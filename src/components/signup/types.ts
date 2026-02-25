export interface SignupProps {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SignupErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export enum SignupStatus {
  Idle,
  Pending,
  Success,
  Error,
}
