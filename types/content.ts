export interface Project { name: string; info: string; image: string | null }
export interface Entry { title: string; meta: string; points: string[] }
export interface Group { heading: string; items: Entry[] }
