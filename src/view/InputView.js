import { Console } from '@woowacourse/mission-utils';

export default class InputView {
  async readLineAsync(prompt) {
    return Console.readLineAsync(prompt);
  }
}
