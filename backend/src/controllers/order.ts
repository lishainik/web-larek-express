import { NextFunction, Request, Response } from 'express';
import { faker } from '@faker-js/faker';
import BadRequestError from '../errors/bad-request';
import { IOrder } from '../middlewares/validator';
import Product from '../models/product';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.body) {
      return next(new BadRequestError('Запрос не может быть пустым'));
    }
    const order: IOrder = req.body;
    const products = await Product.find({
      _id: { $in: order.items },
      price: { $exists: true, $ne: null },
    });
    if (products.length !== order.items.length) {
      return next(new BadRequestError('Часть товаров отсутсвует'));
    }

    const grandTotal = products.reduce((sum, p) => sum + p.price!, 0);

    if (grandTotal !== order.total) {
      return next(new BadRequestError('Неверная сумма заказа'));
    }
    return res.status(200).send({ id: faker.string.uuid(), total: grandTotal });
  } catch (error) {
    return next(error);
  }
};

export default createOrder;
