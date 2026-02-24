import DefaultError from './default-error';

class BadRequestError extends DefaultError {
  constructor(message: string) {
    super(message, 400);
  }
}

export default BadRequestError;
