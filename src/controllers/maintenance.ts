import { Request, Response } from 'express';
import { MaintenanceService } from '../service/maintenance';

const maintenanceService = new MaintenanceService();

export class MaintenanceController {

  /**
   * @openapi
   * /maintenance:
   *   get:
   *     summary: Retrieve all maintenance records
   *     tags:
   *       - Maintenance
   *     responses:
   *       200:
   *         description: Successfully retrieved maintenance records
   *       500:
   *         description: Internal server error
   */
  getAllMaintenance = async (_req: Request, res: Response): Promise<void> => {
      const records = await maintenanceService.getAllMaintenance();
      res.status(200).json(records);
  };

  /**
   * @openapi
   * /maintenance/{id}:
   *   get:
   *     summary: Get a maintenance record by ID
   *     tags:
   *       - Maintenance
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Maintenance record found
   *       404:
   *         description: Maintenance record not found
   *       500:
   *         description: Internal server error
   */
  getMaintenanceById = async (req: Request, res: Response): Promise<void> => {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const record = await maintenanceService.getMaintenanceById(id);
      res.status(200).json(record);
  };

  /**
   * @openapi
   * /maintenance:
   *   post:
   *     summary: Create a new maintenance record
   *     tags:
   *       - Maintenance
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateMaintenanceInput'
   *     responses:
   *       401:
   *         description: Missing, invalid or expired token
   *       201:
   *         description: Successfully created maintenance record
   *       400:
   *         description: Bad request
   *       500:
   *         description: Internal server error
   */
  createMaintenance = async (req: Request, res: Response): Promise<void> => {
      const newRecord = await maintenanceService.createMaintenance(req.body);
      res.status(201).json(newRecord);
  };

  /**
   * @openapi
   * /maintenance/{id}:
   *   put:
   *     summary: Update a maintenance record by ID
   *     tags:
   *       - Maintenance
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
   *             $ref: '#/components/schemas/CreateMaintenanceInput'
   *     responses:
   *       401:
   *         description: Missing, invalid or expired token
   *       200:
   *         description: Maintenance record updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Maintenance record not found
   *       500:
   *         description: Internal server error
   */
  updateMaintenance = async (req: Request, res: Response): Promise<void> => {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const updatedRecord = await maintenanceService.updateMaintenance(id, req.body);
      res.status(200).json(updatedRecord);
  };

  /**
   * @openapi
   * /maintenance/{id}:
   *   delete:
   *     summary: Delete a maintenance record by ID
   *     tags:
   *       - Maintenance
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
   *         description: Maintenance record deleted
   *       404:
   *         description: Maintenance record not found
   *       500:
   *         description: Internal server error
   */
  deleteMaintenance = async (req: Request, res: Response): Promise<void> => {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const deletedRecord = await maintenanceService.deleteMaintenance(id);
      res.status(200).json(deletedRecord);
  };

}