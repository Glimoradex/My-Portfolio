import React from 'react';
import { Mail, Instagram, MessageCircle, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-6 sm:pt-10 animate-fadeIn">
            <div className="border-[3px] border-brutal-fg bg-white rounded-[2rem] p-8 md:p-16 shadow-brutal-lg max-w-5xl mx-auto">
                <div className="inline-block bg-brutal-lime text-brutal-fg font-mono font-bold px-4 py-2 border-[3px] rounded-full border-brutal-fg shadow-brutal mb-8 rotate-3">
                    DISPONÍVEL PARA PROJETOS
                </div>
                
                <h2 className="text-5xl md:text-7xl font-black uppercase text-brutal-fg mb-12 border-b-[3px] border-brutal-fg pb-8">
                    VAMOS CRIAR<br/>ALGO <span className="text-brutal-magenta">ÉPICO</span>.
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold uppercase">Conexão Direta</h3>
                        
                        <a href="mailto:Nick-souza2014@hotmail.com" className="flex items-center gap-4 p-4 rounded-3xl border-[3px] border-brutal-fg bg-brutal-bg hover:bg-brutal-magenta hover:text-white transition-colors group shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px]">
                            <Mail className="w-8 h-8" />
                            <div>
                                <h4 className="font-bold uppercase text-lg group-hover:text-white">Email</h4>
                                <p className="font-mono text-xs sm:text-sm md:text-xs lg:text-sm opacity-80 break-all">Nick-souza2014@hotmail.com</p>
                            </div>
                        </a>
                    </div>
                    
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold uppercase">Social Links</h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <a href="https://www.instagram.com/nicksoulza?igsh=M211ODBwd25icHVn" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center p-6 rounded-3xl border-[3px] border-brutal-fg bg-brutal-bg hover:bg-brutal-lime hover:text-brutal-fg transition-colors group shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px]">
                                <Instagram className="w-10 h-10 mb-2" />
                                <span className="font-bold uppercase text-sm">Instagram</span>
                            </a>
                            <a href="https://wa.link/jbj29u" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center p-6 rounded-3xl border-[3px] border-brutal-fg bg-brutal-bg hover:bg-brutal-yellow hover:text-brutal-fg transition-colors group shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px]">
                                <MessageCircle className="w-10 h-10 mb-2" />
                                <span className="font-bold uppercase text-sm">WhatsApp</span>
                            </a>
                            <a href="https://www.linkedin.com/in/nicolas-souza-774082187/" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center p-6 rounded-3xl border-[3px] border-brutal-fg bg-brutal-bg hover:bg-brutal-lightMagenta hover:text-brutal-fg transition-colors group shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] col-span-2">
                                <Linkedin className="w-10 h-10 mb-2" />
                                <span className="font-bold uppercase text-sm">LinkedIn</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};