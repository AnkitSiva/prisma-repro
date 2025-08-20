import { z } from 'zod';

export const FileScalarFieldEnumSchema = z.enum(['id', 'filename', 'originalName', 'url', 'type', 'size', 'createdAt', 'equipmentId', 'maintenanceId'])