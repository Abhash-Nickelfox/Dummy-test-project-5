export interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
  isLoading: boolean;
}

export enum LoaderSize {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
}
