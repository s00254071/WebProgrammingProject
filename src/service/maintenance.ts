import { MaintenanceModel, IMaintenance } from '../models/maintenance'
import { HydratedDocument } from 'mongoose';
import { NotFoundError } from '../utils/apperrors';

export class MaintenanceService {

  async getAllMaintenance(): Promise<IMaintenance[]> {
    return await MaintenanceModel.find().lean();
  }

  async getMaintenanceById(id: string): Promise<IMaintenance> {
    const maintenance = await MaintenanceModel.findById(id).lean();
    if (!maintenance) throw new NotFoundError('Maintenance record');
    return maintenance;
  }

  async createMaintenance(maintenanceData: IMaintenance): Promise<HydratedDocument<IMaintenance>> {
    const maintenance = new MaintenanceModel(maintenanceData);
    return await maintenance.save();
  }

  async updateMaintenance(id: string, maintenanceData: Partial<IMaintenance>): Promise<IMaintenance> {
    const maintenance = await MaintenanceModel.findByIdAndUpdate(id, maintenanceData, { returnDocument: 'after' }).lean();
    if (!maintenance) throw new NotFoundError('Maintenance record');
    return maintenance;
  }

  async deleteMaintenance(id: string): Promise<IMaintenance> {
    const maintenance = await MaintenanceModel.findByIdAndDelete(id).lean();
    if (!maintenance) throw new NotFoundError('Maintenance record');
    return maintenance;
  }

}