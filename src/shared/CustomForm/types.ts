import type { ReactNode } from "react";

export interface IFormFieldProps {
  label?: string;
  children?: ReactNode;
  errorMessage?: string;
}