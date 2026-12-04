import { db } from './app.js';

export async function index() {
    await db.read();
    return db.data;
}



export const SongRest = {
    index: async () => {
        await db.read();
        return db.data;
    },
    post: async (req, res) => {
    const { name, author, gender, description = null, like = false, cover_url = null } = req.body;

    if (!name || !author || !gender) {
        return res.status(400).json({ error: 'Falta algún dato importante para agregar una canción :(' });
    }

    if (cover_url !== null && typeof cover_url !== 'string') {
        return res.status(400).json({ error: 'cover_url debe ser una URL (texto)' });
    }

    await db.read();

  
    const lastId = db.data.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0);

    const song = {
        id: String(lastId + 1),
        name,
        author,
        gender,
        description,
        like,
        cover_url,
    };

    db.data.push(song);

    
    await db.write();

    res.status(201).json(song);
  },


  get: async (req, res) => {
    await db.read();
    const song = db.data.find((s) => s.id === req.params.id);

    if (!song) {
        return res.status(404).json({ error: 'No se ha encontrado ningún sonido con ese id' });
    }

    res.json(song);
  },


  update: async (req, res) => {
    await db.read();
    const song = db.data.find((s) => s.id === req.params.id);

    if (!song) {
        return res.status(404).json({ error: 'No se ha encontrado ningún sonido con ese id' });
    }

    // Solo se pueden cambiar estos campos (el id nunca)
    const allowed = ['name', 'author', 'gender', 'description', 'like', 'cover_url'];
    for (const key of allowed) {
        if (req.body[key] !== undefined) song[key] = req.body[key];
    }

    await db.write();

    res.json(song);
  },


  delete: async (req, res) => {
    await db.read();
    const index = db.data.findIndex((s) => s.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'No se ha encontrado ningún sonido con ese id' });
    }

    db.data.splice(index, 1);
    await db.write();

    res.status(204).end();
  },

  actions:{
    onToogle: async (id) => {
        await db.read();
        const song = db.data.find((p) => p.id === id);

        if (!song) return;

        song.like = !song.like;

        await db.write();
    }
  }


}

