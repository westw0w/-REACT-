export interface ICustomInputProps {
  type: string;
  className?: string;
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  iconId?: string;
  autoComplete?: string;
}