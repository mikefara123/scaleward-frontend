const shortenText = (text: string, maxLength: number = 50) => {
  if (text.length > maxLength) {
    return text.slice(0, maxLength) + "...";
  }
  return text;
};

/**
 * Checks if a value is empty
 * - Objects: has no own enumerable properties
 * - Arrays/String/TypedArray: has length of 0
 * - Maps/Sets: has size of 0
 * - null/undefined: returns true
 * - number/boolean/function: returns false
 */
const isEmpty = (value: unknown): boolean => {
  if (value == null) {
    return true;
  }

  if (typeof value === "string" || Array.isArray(value)) {
    return value.length === 0;
  }

  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }

  if (ArrayBuffer.isView(value) && !(value instanceof DataView)) {
    return (value as TypedArray).length === 0;
  }

  if (typeof value === "object") {
    return Object.keys(value as object).length === 0;
  }

  // For numbers, booleans, functions, symbols, return false as they're not "empty"
  return false;
};

type TypedArray =
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array;

export { isEmpty, shortenText };
