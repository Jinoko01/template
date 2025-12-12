export const SYSTEM_MESSAGE = Object.freeze({
  INPUT_NUMBERS: '숫자 배열을 콤마(,)로 구분하여 입력해주세요.\n',
  OUTPUT_EXAMPLE: '예시 출력 메시지',
});

const ERROR_PREFIX = '[ERROR] ';
export const ERROR_MESSAGE = Object.freeze({
  EXAMPLE_ERROR: '(에러 원인을 설명하는 내용)\n(예시: 올바른 입력 예시)',
  INVALID_NUMBER_ARRAY: '숫자 배열은 콤마(,)를 구분자로 입력해야 합니다.\n(예시: 1,2,3,4,5)',
  GET_ERROR_MESSAGE: (errorMessage) => `${ERROR_PREFIX}${errorMessage}`,
});
