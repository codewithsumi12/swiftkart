// useDebounce - returns a value only after it has stopped
// changing for the given delay (in milliseconds).
// Used by the order search, so filtering runs 500ms after
// the user stops typing.

import { useEffect, useState } from "react";

export default function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // start a timer to save the latest value after the delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // if the value changes before the delay, clear the old timer
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
