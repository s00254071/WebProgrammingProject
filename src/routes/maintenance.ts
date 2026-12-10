import { Router } from 'express';
import { MaintenanceController } from '../controllers/maintenance';
import { validate } from '../middleware/validate.middleware';
import { authenticateJWT } from '../middleware/auth.middleware';
import { createMaintenanceZSchema, updateMaintenanceZSchema, maintenanceParamsSchema } from '../models/maintenance';

const router = Router();
const maintenanceController = new MaintenanceController();

router.get('/', maintenanceController.getAllMaintenance);
router.get('/:id', validate(maintenanceParamsSchema), maintenanceController.getMaintenanceById);
router.post('/', authenticateJWT, validate(createMaintenanceZSchema), maintenanceController.createMaintenance);
router.put('/:id', authenticateJWT, validate(maintenanceParamsSchema.extend(updateMaintenanceZSchema.shape)), maintenanceController.updateMaintenance);
router.delete('/:id', authenticateJWT, validate(maintenanceParamsSchema), maintenanceController.deleteMaintenance);

export default router;