import dotenv from 'dotenv';
import path from 'path';
import type { StringValue } from 'ms';

dotenv.config();

export const ADMIN_USER = process.env.ADMIN_USER ?? 'admin';
export const ADMIN_PASS = process.env.ADMIN_PASS ?? 'admin';
export const JWT_SECRET = process.env.JWT_SECRET ?? 'super-secret-change-me';

const envExpiry = process.env.JWT_EXPIRY as StringValue | undefined;
export const JWT_EXPIRY: StringValue = envExpiry ?? '12h';

const defaultUploadDir =
  process.env.UPLOAD_DIR != null && process.env.UPLOAD_DIR.trim().length > 0
    ? path.resolve(process.cwd(), process.env.UPLOAD_DIR)
    : path.resolve(process.cwd(), 'uploads');

export const UPLOAD_DIR = defaultUploadDir;


