export interface LoginProps {
  username: string;
  password: string;
  onSubmit: (username: string, password: string) => void;
}

export interface LoginError {
  message: string;
}

export enum LoginStatus {
  Idle,
  Pending,
  Success,
  Failure,
}
