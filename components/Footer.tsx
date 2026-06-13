import React from 'react';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t-[3px] border-brutal-fg py-12 px-6">
            <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0 text-center md:text-left">
                    <h2 className="text-3xl font-black uppercase tracking-tight text-brutal-fg mb-2">NICK SOUZA</h2>
                    <p className="text-brutal-fg/70 font-mono text-sm font-bold">COMUNICAÇÃO & ARTE DIGITAL</p>
                </div>
                
                <div className="flex justify-center gap-4 mb-6 md:mb-0">
                    <a href="https://www.instagram.com/nicksoulza?igsh=M211ODBwd25icHVn" target="_blank" rel="noreferrer" className="p-3 border-[3px] rounded-full border-brutal-fg bg-brutal-bg shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:bg-brutal-magenta hover:text-white transition-all"><Instagram className="w-6 h-6" /></a>
                    <a href="https://wa.link/jbj29u" target="_blank" rel="noreferrer" className="p-3 border-[3px] rounded-full border-brutal-fg bg-brutal-bg shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:bg-brutal-lime hover:text-brutal-fg transition-all"><MessageCircle className="w-6 h-6" /></a>
                    <a href="mailto:Nick-souza2014@hotmail.com" className="p-3 border-[3px] rounded-full border-brutal-fg bg-brutal-bg shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:bg-brutal-yellow hover:text-brutal-fg transition-all"><Mail className="w-6 h-6" /></a>
                </div>
            </div>
            
            <div className="container mx-auto max-w-7xl mt-12 pt-6 border-t-[3px] border-brutal-fg border-dashed flex flex-col md:flex-row justify-between items-center text-sm font-mono font-bold text-brutal-fg/60">
                <p>&copy; {new Date().getFullYear()} NICK SOUZA.</p>
                <p className="mt-2 md:mt-0">TODOS OS DIREITOS RESERVADOS.</p>
            </div>
        </footer>
    );
};