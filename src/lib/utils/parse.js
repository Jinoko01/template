export function numberArrayParse(input) {
  const NUMBER_ARRAY_DELIMITER = ',';
  return input.split(NUMBER_ARRAY_DELIMITER).map(Number);
}
