export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export interface SidebarItem {
  label: string;
  href: string;
}

export enum SidebarItemType {
  LINK,
  BUTTON,
}
