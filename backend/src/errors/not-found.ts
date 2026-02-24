import DefaultError from './default-error';

class NotFoundError extends DefaultError {
  constructor(message: string) {
    super(message, 404);
  }
}

export default NotFoundError;
