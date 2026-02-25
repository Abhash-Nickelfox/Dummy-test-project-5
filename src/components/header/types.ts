export interface HeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export enum HeaderSize {
  Small,
  Medium,
  Large,
}

export type HeaderSizeType = keyof typeof HeaderSize;
