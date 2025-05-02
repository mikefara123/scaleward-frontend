import { useCallback, useEffect, useRef, useState } from "react";

// Define a type for the function signature
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFunction = (...args: any[]) => any; // Allow any for internal flexibility

// Define a type for the debounced function including the cancel method
type DebouncedFunction<F extends AnyFunction> = {
  (...args: Parameters<F>): void;
  cancel: () => void;
};

function useDebounceFunction<F extends AnyFunction>(
  fn: F,
  waitTime: number = 400
): DebouncedFunction<F> {
  // Use ReturnType<typeof setTimeout> for portability
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fnRef = useRef<F>(fn);

  // Keep function reference fresh without triggering effect
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  // The actual debounced function
  const debouncedFn = useCallback(
    (...args: Parameters<F>) => {
      // Clear any pending execution
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Set up new timer
      timeoutRef.current = setTimeout(() => {
        fnRef.current(...args);
        timeoutRef.current = null;
      }, waitTime);
    },
    [waitTime]
  );

  // Create the cancel function
  const cancel = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Assign the cancel method to the debounced function
  // We need to cast because useCallback doesn't know about the cancel property yet
  (debouncedFn as DebouncedFunction<F>).cancel = cancel;

  return debouncedFn as DebouncedFunction<F>;
}

// Now the actual value debounce hook
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  const updateValue = useDebounceFunction(
    // Explicitly type the callback parameter
    (newValue: T) => setDebouncedValue(newValue),
    delay
  );

  useEffect(() => {
    // Update the debounced value
    updateValue(value);
    // Cleanup function to cancel the timeout on unmount or when value/delay changes
    return () => updateValue.cancel();
    // Ensure effect runs if delay changes
  }, [value, delay, updateValue]);

  return debouncedValue;
}
