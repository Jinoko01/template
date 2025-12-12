export default class InputController {
  async getInput(systemMessage, validate, parse) {
    while (true) {
      try {
        const input = await this.inputView.readLineAsync(systemMessage);
        validate(input);
        return parse(input);
      } catch (error) {
        Console.print(ERROR_MESSAGE.GET_ERROR_MESSAGE(error.message));
      }
    }
  }
}
