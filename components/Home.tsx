import React from 'react';
import { ViewName } from '../types';
import { ArrowRight, Camera, Video, Brush, PenTool, User, MessageCircle } from 'lucide-react';

interface HomeProps {
    onNavigate: (view: ViewName) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
    return (
        <div className="px-6 md:px-12 max-w-7xl mx-auto pt-6 md:pt-10 animate-fadeIn relative">
            
            {/* Stickers - Hidden on small screens, shown in the empty margins on web */}
            <div className="hidden xl:block absolute left-[-150px] 2xl:left-[-250px] top-[15%] animate-bounce" style={{ animationDuration: '4s' }}>
                <img 
                    src="https://res.cloudinary.com/dpoojhtez/image/upload/v1781240417/Sticker_camera_imnap9.png" 
                    alt="Camera Sticker" 
                    className="w-64 h-64 2xl:w-[450px] 2xl:h-[450px] object-contain transform -rotate-12 drop-shadow-2xl"
                />
            </div>

            <div className="hidden xl:block absolute right-[-150px] 2xl:right-[-250px] top-[40%] animate-bounce" style={{ animationDuration: '5s' }}>
                <img 
                    src="https://res.cloudinary.com/dpoojhtez/image/upload/v1781240417/Sticker_camera_imnap9.png" 
                    alt="Camera Sticker" 
                    className="w-64 h-64 2xl:w-[450px] 2xl:h-[450px] object-contain transform rotate-12 drop-shadow-2xl scale-x-[-1]"
                />
            </div>

            <header className="relative w-full flex flex-col justify-center items-center mb-12 border-[3px] border-brutal-fg rounded-[1.5rem] md:rounded-[2rem] bg-white dark:bg-brutal-bg shadow-brutal md:shadow-brutal-lg p-8 md:p-16 overflow-hidden text-center text-brutal-fg">
                
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase mb-4 text-center">
                    NICK SOUZA
                </h1>
                <p className="text-base md:text-xl font-bold font-mono tracking-widest text-brutal-fg/80 mb-10 md:mb-16 border-b-[3px] border-brutal-fg/20 pb-6 w-full max-w-3xl">
                    COMUNICAÇÃO & ARTE DIGITAL
                </p>

                <h2 className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 md:gap-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brutal-fg leading-none tracking-tighter mb-10 md:mb-12 uppercase">
                    <span className="bg-brutal-magenta text-white px-4 py-2 md:py-3 border-[3px] md:border-[4px] border-brutal-fg shadow-brutal transform -rotate-1">IMAGEM.</span>
                    <span className="bg-brutal-lime text-brutal-fg px-4 py-2 md:py-3 border-[3px] md:border-[4px] border-brutal-fg shadow-brutal transform rotate-1">CENA.</span>
                    <span className="bg-brutal-yellow text-brutal-fg px-4 py-2 md:py-3 border-[3px] md:border-[4px] border-brutal-fg shadow-brutal transform -rotate-1">ESTRUTURA.</span>
                </h2>
                
                <p className="text-base sm:text-lg md:text-2xl font-medium max-w-3xl text-brutal-fg font-mono mb-16 leading-relaxed">
                     Seja na fotografia, na produção de vídeo, no design ou na ilustração: foi no meio disso tudo que eu me encontrei de verdade, tanto na profissão quanto na vida.
                </p>
                
                {/* Navigation Grid inside the Home component */}
                <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-6 mt-8">
                    
                    <button 
                        onClick={() => onNavigate('fotografia')}
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-brutal-lightYellow dark:bg-brutal-lightYellow/20 text-brutal-fg p-4 sm:p-6 md:px-6 md:py-8 border-[3px] rounded-2xl md:rounded-3xl border-brutal-fg shadow-brutal hover:bg-brutal-yellow dark:hover:bg-brutal-yellow hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-200 group"
                    >
                        <Camera className="w-8 h-8 md:w-10 md:h-10 mb-1 md:mb-2 text-brutal-fg transition-colors" />
                        <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase text-center leading-tight">Fotografias</span>
                    </button>

                    <button 
                        onClick={() => onNavigate('videos')}
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-brutal-lightLime dark:bg-brutal-lightLime/20 text-brutal-fg p-4 sm:p-6 md:px-6 md:py-8 border-[3px] rounded-2xl md:rounded-3xl border-brutal-fg shadow-brutal hover:bg-brutal-lime dark:hover:bg-brutal-lime hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-200 group"
                    >
                        <Video className="w-8 h-8 md:w-10 md:h-10 mb-1 md:mb-2 text-brutal-fg transition-colors" />
                        <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase text-center leading-tight">Vídeos</span>
                    </button>

                    <button 
                        onClick={() => onNavigate('ilustracao')}
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-brutal-lightMagenta dark:bg-brutal-lightMagenta/20 text-brutal-fg p-4 sm:p-6 md:px-6 md:py-8 border-[3px] rounded-2xl md:rounded-3xl border-brutal-fg shadow-brutal hover:bg-brutal-magenta hover:text-white hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-200 group"
                    >
                        <Brush className="w-8 h-8 md:w-10 md:h-10 mb-1 md:mb-2 text-brutal-fg group-hover:text-white transition-colors" />
                        <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase text-center leading-tight">Ilustrações</span>
                    </button>

                    <button 
                        onClick={() => onNavigate('design')}
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-gray-100 dark:bg-brutal-white/10 text-brutal-fg p-4 sm:p-6 md:px-6 md:py-8 border-[3px] rounded-2xl md:rounded-3xl border-brutal-fg shadow-brutal hover:bg-brutal-fg hover:text-white hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-200 group"
                    >
                        <PenTool className="w-8 h-8 md:w-10 md:h-10 mb-1 md:mb-2 text-brutal-fg group-hover:text-white transition-colors" />
                        <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase text-center leading-tight">Designs</span>
                    </button>

                    <button 
                        onClick={() => onNavigate('sobre')}
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-brutal-fg text-white p-4 sm:p-6 md:px-6 md:py-8 border-[3px] rounded-2xl md:rounded-3xl border-brutal-fg shadow-brutal hover:bg-brutal-magenta hover:text-white hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-200 group"
                    >
                        <User className="w-8 h-8 md:w-10 md:h-10 mb-1 md:mb-2 text-white" />
                        <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase text-center leading-tight">Sobre Mim</span>
                    </button>

                    <button 
                        onClick={() => onNavigate('contact')}
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-brutal-lime text-brutal-fg p-4 sm:p-6 md:px-6 md:py-8 border-[3px] rounded-2xl md:rounded-3xl border-brutal-fg shadow-brutal hover:bg-brutal-yellow hover:shadow-brutal-lg hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-200 group"
                    >
                        <MessageCircle className="w-8 h-8 md:w-10 md:h-10 mb-1 md:mb-2 text-brutal-fg" />
                        <span className="text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase text-center leading-tight">Contato</span>
                    </button>
                    
                </div>
            </header>
        </div>
    );
};;