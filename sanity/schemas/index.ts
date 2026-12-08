import {articulo} from './articulo'
import {contacto} from './contacto'
import {foto} from './foto'
import {legal} from './legal'
import {perfil} from './perfil'
import {taller} from './taller'

export const schemaTypes = [foto, articulo, taller, perfil, contacto, legal]

// Fichas que solo existen una vez (no se pueden crear de nuevo, duplicar ni borrar).
export const SINGLETONS = ['perfil', 'contacto', 'legal']
