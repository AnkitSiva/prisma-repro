import { z } from 'zod';

export const MaintenanceAnswerBooleanScalarFieldEnumSchema = z.enum(['id', 'value', 'createdAt', 'updatedAt', 'protocolId', 'questionId'])