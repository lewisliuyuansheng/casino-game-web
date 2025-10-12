import '@testing-library/jest-dom';
// Synchronously import util for polyfill
import { TextEncoder, TextDecoder } from 'util';

(async () => {
  if (typeof global.TextEncoder === 'undefined') {
    // @ts-expect-error: TextEncoder is not defined in the global scope in some environments
    global.TextEncoder = TextEncoder;
  }
  if (typeof global.TextDecoder === 'undefined') {
    // @ts-expect-error: TextDecoder is not defined in the global scope in some environments
    global.TextDecoder = TextDecoder;
  }
})();
