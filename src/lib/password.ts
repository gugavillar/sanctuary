import { randomBytes } from 'node:crypto'

// 12 caracteres aleatórios (o better-auth exige no mínimo 8)
export const generateTemporaryPassword = () => randomBytes(9).toString('base64url')
