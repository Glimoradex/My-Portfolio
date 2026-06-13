export type ViewName = 'home' | 'sobre' | 'fotografia' | 'foto_estudio' | 'foto_jornalismo' | 'foto_lifestyle' | 'foto_corporativo' | 'foto_celebridades' | 'foto_night_club' | 'videos' | 'ilustracao' | 'design' | 'contact';

export interface GalleryConfig {
    id: ViewName;
    folder: string;
    prefix: string;
    title: string;
    isVideo?: boolean;
    images?: string[];
}