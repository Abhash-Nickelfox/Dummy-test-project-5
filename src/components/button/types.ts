export interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export enum ButtonType {
  PRIMARY,
  SECONDARY,
}

export interface ButtonStyle {
  backgroundColor: string;
  color: string;
}
