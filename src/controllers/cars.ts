import { Request, Response } from 'express';
import { CarService } from '../service/cars';

const carService = new CarService();

export class CarController {

  /**
   * @openapi
   * /cars:
   *   get:
   *     summary: Retrieve all cars
   *     tags:
   *       - Cars
   *     responses:
   *       200:
   *         description: Successfully retrieved cars
   *       500:
   *         description: Internal server error
   */
  getCars = async (_req: Request, res: Response): Promise<void> => {
      const cars = await carService.getAllCars();
      res.status(200).json(cars);
  };

  /**
   * @openapi
   * /cars/{id}:
   *   get:
   *     summary: Get a car by ID
   *     tags:
   *       - Cars
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Car found
   *       404:
   *         description: Car not found
   *       500:
   *         description: Internal server error
   */
  getCarById = async (req: Request, res: Response): Promise<void> => {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const car = await carService.getCarById(id);
      res.status(200).json(car);
  };

  /**
   * @openapi
   * /cars:
   *   post:
   *     summary: Create a new car
   *     tags:
   *       - Cars
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateCarInput'
   *     responses:
   *       401:
   *         description: Missing, invalid or expired token
   *       201:
   *         description: Successfully created car
   *       400:
   *         description: Bad request
   *       500:
   *         description: Internal server error
   */
  createCar = async (req: Request, res: Response): Promise<void> => {
      const newCar = await carService.createCar(req.body);
      res.status(201).json(newCar);
  };

  /**
   * @openapi
   * /cars/{id}:
   *   put:
   *     summary: Update a car by ID
   *     tags:
   *       - Cars
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateCarInput'
   *     responses:
   *       401:
   *         description: Missing, invalid or expired token
   *       200:
   *         description: Car updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Car not found
   *       500:
   *         description: Internal server error
   */
  updateCar = async (req: Request, res: Response): Promise<void> => {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const updatedCar = await carService.updateCar(id, req.body);
      res.status(200).json(updatedCar);
  };

  /**
   * @openapi
   * /cars/{id}:
   *   delete:
   *     summary: Delete a car by ID
   *     tags:
   *       - Cars
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       401:
   *         description: Missing, invalid or expired token
   *       200:
   *         description: Car deleted
   *       404:
   *         description: Car not found
   *       500:
   *         description: Internal server error
   */
  deleteCar = async (req: Request, res: Response): Promise<void> => {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const deletedCar = await carService.deleteCar(id);
      res.status(200).json(deletedCar);
  };

}