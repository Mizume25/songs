/**
 * Objetos del servidor
 */
import express from 'express';
import { join } from 'path';
import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { app, db, dbFile, seedFile, port, __dirname } from './app.js';

/**
 * Funciones de consultas
 */

import { SongRest } from './utils.js';

app.use(express.json());

// Log de cada petición a la API: así ves en los logs del hosting si llegan
app.use('/api', (request, response, next) => {
    response.on('finish', () => {
        console.log(`[API] ${request.method} ${request.originalUrl} → ${response.statusCode}`);
    });
    next();
});

// Frontend compilado (npm run build genera dist/)
const distDir = join(__dirname, 'dist');
app.use(express.static(distDir));
app.use(express.static(join(__dirname, 'public')));

/**
 * Diagnóstico: abre /api/status en el navegador para ver qué archivo usa
 * el servidor, si existe y cuántas canciones tiene en memoria y en disco.
 */
app.get('/api/status', async (request, response) => {
    let onDisk = null;
    try {
        onDisk = JSON.parse(await readFile(dbFile, 'utf-8')).length;
    } catch (e) {
        onDisk = `error: ${e.message}`;
    }
    response.json({
        dbFile,
        dbFileExists: existsSync(dbFile),
        songsInMemory: Array.isArray(db.data) ? db.data.length : db.data,
        songsOnDisk: onDisk,
        seedFileExists: existsSync(seedFile),
        distExists: existsSync(distDir),
        nodeEnv: process.env.NODE_ENV ?? null,
        uptimeSeconds: Math.round(process.uptime()),
    });
});




app.get('/api/index', async (request, response) => {
    try {
        const data = await SongRest.index();
        response.json(data);
    } catch (e) {
        console.error('Error al leer la base de datos:', e);
        response.status(500).json({ error: 'No se han podido obtener los datos' });
    }
});

app.post('/api/songs', async (request, response) => {
    try {
        await SongRest.post(request, response);
    } catch (e) {
        console.error('Error al crear la canción:', e);
        response.status(500).json({ error: 'No se ha podido crear la canción' });
    }
});

app.get('/api/songs/:id', async (request, response) => {
    try {
        await SongRest.get(request, response);
    } catch (e) {
        console.error('Error al obtener la canción:', e);
        response.status(500).json({ error: 'No se ha podido obtener la canción' });
    }
});

app.patch('/api/songs/:id', async (request, response) => {
    try {
        await SongRest.update(request, response);
    } catch (e) {
        console.error('Error al actualizar la canción:', e);
        response.status(500).json({ error: 'No se ha podido actualizar la canción' });
    }
});

app.delete('/api/songs/:id', async (request, response) => {
    try {
        await SongRest.delete(request, response);
    } catch (e) {
        console.error('Error al borrar la canción:', e);
        response.status(500).json({ error: 'No se ha podido borrar la canción' });
    }
});

app.patch('/api/songs/:id/like', async (request, response) => {
    try {
        await SongRest.actions.onToogle(request.params.id);
        response.status(204).end();
    } catch (e) {
        console.error('Error al cambiar el like:', e);
        response.status(500).json({ error: 'No se ha podido actualizar el like' });
    }
});

// Cualquier ruta que no sea de la API devuelve el index.html del frontend
app.use((request, response, next) => {
    if (request.method !== 'GET' || request.path.startsWith('/api')) return next();
    const indexHtml = join(distDir, 'index.html');
    if (!existsSync(indexHtml)) return next();
    response.sendFile(indexHtml);
});

async function initializeDB() {
    console.log('Leyendo base de datos desde:', dbFile, '| existe:', existsSync(dbFile));
    await db.read();
    console.log('Canciones leídas:', Array.isArray(db.data) ? db.data.length : db.data);

    // Si el archivo no existe, está vacío o no es un array, se carga la semilla
    if (!Array.isArray(db.data) || db.data.length === 0) {
        const seed = JSON.parse(await readFile(seedFile, 'utf-8'));
        db.data = seed;
        console.log(`Base de datos vacía: cargadas ${seed.length} canciones desde seed.json`);
    }

    await db.write();
}

initializeDB()
    .then(() => {
        console.log('Base de datos LowDB inicializada en:', dbFile);
        app.listen(port, () => {
            console.log(`🚀 Servidor en marcha en http://localhost:${port}`);
        });
    })
    .catch((e) => {
        console.error('No se pudo inicializar la base de datos:', e);
        process.exit(1);
    });
