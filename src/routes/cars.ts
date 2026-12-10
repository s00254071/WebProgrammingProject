import { Router } from 'express';
import { CarController } from '../controllers/cars';
import { validate } from '../middleware/validate.middleware';
import { authenticateJWT } from '../middleware/auth.middleware';
import { createCarZSchema, updateCarZSchema, carParamsSchema } from '../models/cars';

const router = Router();
const carController = new CarController();

router.get('/', carController.getCars);
router.get('/:id', validate(carParamsSchema), carController.getCarById);
router.post('/', authenticateJWT, validate(createCarZSchema), carController.createCar);
router.put('/:id', authenticateJWT, validate(carParamsSchema.extend(updateCarZSchema.shape)), carController.updateCar);
router.delete('/:id', authenticateJWT, validate(carParamsSchema), carController.deleteCar);

export default router;