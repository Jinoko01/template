import { ERROR_MESSAGE } from '../config/messages.js';
import { REGEX } from '../utils/regex.js';

export function validateArrayOfInt(array) {
  if (!REGEX.ONLY_NUMBER_AND_COMMA.test(array)) {
    throw new Error(ERROR_MESSAGE.INVALID_NUMBER_ARRAY);
  }
}
