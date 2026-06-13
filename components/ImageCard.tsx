import React, { useState } from 'react';
import { Play } from 'lucide-react';

export interface ImageCardProps {
    index: number;
    folder: string;
    prefix: string;
    title: string;
    isVideo?: boolean;
    customSrc?: string;
    onClick?: (src: string) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ index, folder, prefix, title, isVideo, customSrc, onClick }) => {
    const optimizeCloudinaryUrl = (url: string) => {
        let optimizedUrl = url;
        if (optimizedUrl.includes('res.cloudinary.com') && optimizedUrl.includes('/upload/')) {
            // Remove o efeito denoise porque causa erros de carregamento em arquivos grandes.
            // Usamos um redimensionamento mais ameno e alta qualidade para reduzir o ruído visual natural
            optimizedUrl = optimizedUrl.replace('/upload/', '/upload/c_scale,w_800,q_100,f_auto/');
        }
        if (isVideo && optimizedUrl.endsWith('.mp4')) {
            optimizedUrl = optimizedUrl.replace('.mp4', '.jpg');
        }
        return optimizedUrl;
    };

    // Fallback sequence: .jpg -> .JPG -> .jpeg -> failed
    const [src, setSrc] = useState<string>(customSrc ? optimizeCloudinaryUrl(customSrc) : `${folder}/${prefix} (${index}).jpg`);
    const [attempt, setAttempt] = useState<number>(0);
    const [isVisible, setIsVisible] = useState<boolean>(true);
    const [isLoaded, setIsLoaded] = useState<boolean>(false);

    const handleError = () => {
        if (customSrc) {
            console.error("Image failed to load:", customSrc);
            setSrc('https://images.unsplash.com/photo-1554048612-387768052bf7?auto=format&fit=crop&q=80&w=800'); // Fallback
            return;
        }
        if (attempt === 0) {
            // Try .JPG
            setSrc(`${folder}/${prefix} (${index}).JPG`);
            setAttempt(1);
        } else if (attempt === 1) {
            // Try .jpeg
            setSrc(`${folder}/${prefix} (${index}).jpeg`);
            setAttempt(2);
        } else {
            // Give up
            setIsVisible(false);
        }
    };

    const handleLoad = () => {
        setIsLoaded(true);
    };

    if (!isVisible) return null;

    return (
        <div 
            onClick={() => onClick && onClick(customSrc || src)}
            className={`
                group relative overflow-hidden bg-white cursor-pointer rounded-3xl
                border-[3px] border-brutal-fg shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px]
                ${isVideo ? ((index === 10 || index === 11) ? 'w-full aspect-video col-span-2' : 'w-full aspect-[9/16]') : 'aspect-[4/5]'}
                transition-all duration-200
                ${isLoaded || customSrc ? 'opacity-100' : 'opacity-0'}
            `}
        >
            <img 
                src={src} 
                onError={handleError}
                onLoad={handleLoad}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${isLoaded || customSrc ? 'opacity-100' : 'opacity-0'}`}
                alt={`${title} ${index}`}
            />
            
            <div className="absolute inset-0 bg-brutal-magenta/0 group-hover:bg-brutal-magenta/20 transition-colors duration-200" />

            <div className="absolute bottom-0 left-0 bg-brutal-fg rounded-tr-2xl text-white border-t-[3px] border-r-[3px] border-brutal-fg font-mono font-bold px-4 py-2 text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                {(() => {
                    const formattedIndex = String(index).padStart(3, '0');
                    if (title.toLowerCase() === 'celebridades' && customSrc) {
                        try {
                            const filename = customSrc.split('/').pop()?.split('.')[0] || '';
                            let clean = decodeURIComponent(filename);
                            // Remove o hash final do Cloudinary (ex: _xr8lut) se houver
                            clean = clean.replace(/_[a-z0-9]{6}$/i, '');
                            // Troca underlines e traços por espaço
                            clean = clean.replace(/(_|-)/g, ' ').replace(/\s+/g, ' ').trim();
                            // Remove contadores do tipo " 2", " 10" no fim da string
                            clean = clean.replace(/\s\d+$/, '');
                            return clean.toUpperCase();
                        } catch (e) {
                            return `#${formattedIndex}`;
                        }
                    }
                    return `#${formattedIndex}`;
                })()}
            </div>

            {isVideo && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-20 h-20 border-[4px] rounded-full border-brutal-fg flex items-center justify-center bg-brutal-lime text-brutal-fg shadow-brutal transform group-hover:scale-110 transition-transform duration-200">
                        <Play className="ml-2 w-10 h-10 fill-brutal-fg" />
                    </div>
                </div>
            )}
        </div>
    );
};