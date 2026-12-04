/**
 * @fileoverview Moldes principales de la app
 */

/**
 * Interfaz Principal de la aplicacion, una cancion
 */
export type Song = {
   id: string,
   name: string,
   author: string,
   gender: string,
   description: string | null,
   like: boolean,
   cover_url: string,
}


export type EditSong = Partial<Song>





