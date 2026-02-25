export interface TableProps {
  headers: string[];
  rows: any[][];
  className?: string;
}

export enum TableAlignment {
  Left,
  Center,
  Right,
}

export type TableCell = string | number | boolean;
export type TableRow = TableCell[];
