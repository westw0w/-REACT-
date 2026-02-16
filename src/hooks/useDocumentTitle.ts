import { useEffect } from 'react';

const DEFAULT_TITLE = "VK Маруся";

export const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `VK Маруся - ${title}` : DEFAULT_TITLE;
  }, [title]);
};