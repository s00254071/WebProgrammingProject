import express, { Application, Request, Response } from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import carRoutes from './routes/cars';
import maintenanceRoutes from './routes/maintenance';
import authRoutes from './routes/auth';
import { errorHandler } from './middleware/error.middleware';
import { env } from './config/env';

export const app: Application = express();

app.use(cors({
    origin: env.corsOrigin,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get("/ping", async (_req: Request, res: Response) => {
    res.json({
        message: "hello from Mehmet"
    });
});

app.use('/api/v1/cars', carRoutes);
app.use('/api/v1/maintenance', maintenanceRoutes);
app.use('/api/v1/auth', authRoutes);

app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(errorHandler);