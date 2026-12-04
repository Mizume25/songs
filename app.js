import express from 'express';
import { join, dirname } from 'path';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { fileURLToPath } from 'url';

export const __filename = fileURLToPath(import.meta.url);
export const __dirname = dirname(__filename);

export const app = express();
export const port = 3000;
export const dbFile = join(__dirname, 'db.json');

// Cambia la estructura inicial según lo que necesite tu app
export const defaultData = [];
export const adapter = new JSONFile(dbFile);
export const db = new Low(adapter, defaultData);
