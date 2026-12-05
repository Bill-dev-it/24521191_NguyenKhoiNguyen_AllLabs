import { createContext, useContext } from 'react';

export const AppealFormContext = createContext(null);
export function useAppealForm() {
  const context = useContext(AppealFormContext);
  if (!context) throw new Error('Appeal form must be inside AppealFormProvider.');
  return context;
}
