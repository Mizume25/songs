/**
 * Objetos del servidor
 */
import express from 'express';
import { join } from 'path';
import { readFile } from 'fs/promises';
import { app, db, dbFile, seedFile, port, __dirname } from './app.js';

/**
 * Funciones de consultas
 */

import { SongRest } from './utils.js';

app.use(express.json());
app.use(express.static(join(__dirname, 'public')));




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

async function initializeDB() {
    await db.read();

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
