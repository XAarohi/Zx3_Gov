import { ROIInputs } from '@/types/roi';

const STORAGE_KEY = 'zx3_roi_calculator_inputs';

export function saveInputsToLocalStorage(inputs: ROIInputs): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
    } catch (error) {
      console.error('Failed to save inputs to localStorage:', error);
    }
  }
}

export function loadInputsFromLocalStorage(): ROIInputs | null {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as ROIInputs;
      }
    } catch (error) {
      console.error('Failed to load inputs from localStorage:', error);
    }
  }
  return null;
}

export function clearInputsFromLocalStorage(): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear inputs from localStorage:', error);
    }
  }
}
