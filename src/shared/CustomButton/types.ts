export interface ICustomButtonProps {
  children?: React.ReactNode;
  className?: string;
  value?: string | number;
  type: "button" | "submit" | "reset";
  name?: string;
  disabled?: boolean;
  variant?: "primary" | "secondary";
  iconId?: string;
  ariaLabel?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}