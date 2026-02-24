import { Router } from 'express';
import createOrder from '../controllers/order';
import { orderValidator } from '../middlewares/validator';

const router = Router();

router.post('/', orderValidator, createOrder);

export default router;
