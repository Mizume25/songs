import express from 'express';
import { join, dirname } from 'path';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { fileURLToPath } from 'url';

export const __filename = fileURLToPath(import.meta.url);
export const __dirname = dirname(__filename);

export const app = express();
// Los hostings (Render, Railway...) asignan el puerto con la variable PORT
export const port = Number(process.env.PORT) || 3000;
// En producción se puede apuntar a un disco persistente con DB_FILE=/ruta/db.json
export const dbFile = process.env.DB_FILE || join(__dirname, 'db.json');
// Datos iniciales (semilla) que se cargan si la base de datos está vacía
export const seedFile = join(__dirname, 'seed.json');

// Cambia la estructura inicial según lo que necesite tu app
export const defaultData = [];
export const adapter = new JSONFile(dbFile);
export const db = new Low(adapter, defaultData);
