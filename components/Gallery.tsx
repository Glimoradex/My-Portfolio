import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ImageCard } from './ImageCard';
import { GalleryConfig } from '../types';
import { X } from 'lucide-react';

interface GalleryProps {
    config: GalleryConfig;
    subtitle: string;
}

const MAX_PHOTOS = 60;

export const Gallery: React.FC<GalleryProps> = ({ config, subtitle }) => {
    const [selectedMedia, setSelectedMedia] = useState<{src: string, isVideo: boolean} | null>(null);

    // Determine grid layout based on type
    let gridClass = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'; // Default
    if (config.id === 'videos') gridClass = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';
    if (config.id === 'design') gridClass = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

    const items = config.images 
        ? config.images.map((url, i) => ({ index: i, url }))
        : Array.from({ length: MAX_PHOTOS + 1 }, (_, i) => ({ index: i, url: undefined }));

    const renderModal = () => {
        if (!selectedMedia) return null;
        
        return createPortal(
            <div 
                className="fixed inset-0 flex items-center justify-center p-6 sm:p-12 bg-brutal-fg/90 backdrop-blur-sm animate-fadeIn overflow-hidden"
                style={{ zIndex: 99999 }}
                onClick={() => setSelectedMedia(null)}
            >
                <div 
                    className="relative animate-cameraFlash origin-center inline-flex"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button 
                        className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-10 h-10 sm:w-12 sm:h-12 bg-brutal-magenta text-white border-[3px] border-brutal-fg rounded-full flex items-center justify-center font-black hover:bg-brutal-lime hover:text-brutal-fg hover:-translate-y-1 transition-all z-[110] shadow-brutal cursor-pointer"
                        onClick={() => setSelectedMedia(null)}
                        aria-label="Fechar"
                    >
                        <X className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={3} />
                    </button>
                    {selectedMedia.isVideo ? (
                        <video 
                            src={selectedMedia.src} 
                            controls 
                            autoPlay
                            className="max-w-full max-h-[75vh] sm:max-h-[85vh] object-contain border-[3px] sm:border-[4px] border-brutal-fg shadow-[6px_6px_0px_0px_rgba(20,20,20,1)] sm:shadow-[12px_12px_0px_0px_rgba(20,20,20,1)] bg-black rounded-xl"
                        />
                    ) : (
                        <img 
                            src={selectedMedia.src} 
                            alt="Selected display" 
                            className="max-w-full max-h-[75vh] sm:max-h-[85vh] object-contain border-[3px] sm:border-[4px] border-brutal-fg shadow-[6px_6px_0px_0px_rgba(20,20,20,1)] sm:shadow-[12px_12px_0px_0px_rgba(20,20,20,1)] bg-white rounded-xl"
                        />
                    )}
                </div>
            </div>,
            document.body
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full animate-fadeIn pt-6 sm:pt-10">
            <div className="mb-10 sm:mb-16 border-l-[8px] border-brutal-magenta pl-5 sm:pl-6 py-2 rounded-l-md">
                <h1 className="text-4xl md:text-7xl font-black text-brutal-fg uppercase tracking-tight">{config.title}</h1>
                <p className="text-brutal-fg font-mono text-sm sm:text-lg md:text-xl font-bold mt-2 sm:mt-4">{subtitle}</p>
            </div>
            
            <div className={`gap-3 sm:gap-6 md:gap-8 min-h-[200px] grid ${gridClass}`}>
                {items.map((item) => (
                    <ImageCard 
                        key={`${config.id}-${item.index}`}
                        index={item.index}
                        folder={config.folder}
                        prefix={config.prefix}
                        title={config.title}
                        isVideo={config.isVideo}
                        customSrc={item.url}
                        onClick={(src) => {
                            setSelectedMedia({ src, isVideo: !!config.isVideo });
                        }}
                    />
                ))}
            </div>

            {renderModal()}
        </div>
    );
};