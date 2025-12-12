import { Console } from '@woowacourse/mission-utils';
import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';
import { validateArrayOfInt } from './lib/validation/inputValidations.js';
import { ERROR_MESSAGE, SYSTEM_MESSAGE } from './lib/config/messages.js';
import { numberArrayParse } from './lib/utils/parse.js';
import InputController from './controller/InputController.js';

class App {
  constructor() {
    this.inputView = new InputView();
    this.outputView = new OutputView();
    this.inputController = new InputController(this.inputView);
  }

  async run() {
    try {
      const nums = await this.inputController.getInput(
        SYSTEM_MESSAGE.INPUT_NUMBERS,
        validateArrayOfInt,
        numberArrayParse
      );
      Console.print(nums);
    } catch (error) {
      Console.print(ERROR_MESSAGE.GET_ERROR_MESSAGE(error.message));
    }
  }
}

export default App;
