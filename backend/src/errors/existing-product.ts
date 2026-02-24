import DefaultError from './default-error';

class ExistingProductError extends DefaultError {
  constructor(message: string) {
    super(message, 409);
  }
}

export default ExistingProductError;
