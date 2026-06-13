import React, { useState, useEffect } from 'react';

export const About: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const fullText = '> NICOLAS DE SOUZA|SÃO PAULO - BR';

    useEffect(() => {
        let i = 0;
        let isDeleting = false;
        let timeout: ReturnType<typeof setTimeout>;

        const loop = () => {
            if (!isDeleting && i <= fullText.length) {
                setTypedText(fullText.slice(0, i));
                i++;
                timeout = setTimeout(loop, 30);
            } else if (isDeleting && i >= 0) {
                setTypedText(fullText.slice(0, i));
                i--;
                timeout = setTimeout(loop, 20);
            } else if (i > fullText.length) {
                isDeleting = true;
                timeout = setTimeout(loop, 7000);
            } else if (i < 0) {
                isDeleting = false;
                i = 0;
                timeout = setTimeout(loop, 500);
            }
        };

        loop();

        return () => clearTimeout(timeout);
    }, []);

    const renderTypedText = () => {
        const parts = typedText.split('|');
        return (
            <span className="flex flex-col sm:inline-block items-center justify-center">
                <span>
                    {parts[0]}
                    {parts.length > 1 && <span className="hidden sm:inline">{", "}</span>}
                    {parts.length === 1 && <span className="inline-block w-[0.6em] h-[0.9em] bg-brutal-fg ml-1 translate-y-[2px] animate-hard-blink"></span>}
                </span>
                {parts.length > 1 && (
                    <span>
                        {parts[1]}
                        <span className="inline-block w-[0.6em] h-[0.9em] bg-brutal-fg ml-1 translate-y-[2px] animate-hard-blink"></span>
                    </span>
                )}
            </span>
        );
    };

    return (
        <div className="px-6 md:px-12 max-w-7xl mx-auto pt-10 animate-fadeIn">
            <section className="py-6 md:py-12 mb-16 md:mb-24">
                <div className="border-[3px] border-brutal-fg rounded-[1.5rem] md:rounded-[2rem] bg-brutal-lightYellow shadow-brutal md:shadow-brutal-lg p-6 md:p-16">
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase border-b-[3px] border-brutal-fg pb-4 md:pb-6 mb-8 md:mb-10">
                        Sobre Mim
                    </h2>
                    
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 xl:gap-24 items-center lg:items-start">
                        <div className="w-full sm:w-3/4 md:w-2/3 lg:w-1/3 shrink-0 flex flex-col justify-center mx-auto">
                            <div className="relative group w-full max-w-sm mx-auto">
                                <img 
                                    src="https://res.cloudinary.com/dpoojhtez/image/upload/v1781221957/WhatsApp_Image_2026-06-11_at_8.43.25_PM_cpmlol.jpg" 
                                    alt="Retrato de Nick Souza" 
                                    className="relative z-10 w-full h-auto object-cover rounded-3xl border-[4px] border-brutal-fg shadow-brutal-lg group-hover:translate-x-[-4px] group-hover:translate-y-[-4px] transition-transform duration-300 bg-white"
                                />
                                <div className="absolute -z-0 top-6 left-6 w-full h-full bg-brutal-magenta rounded-3xl border-[4px] border-brutal-fg hidden sm:block"></div>
                            </div>
                            
                            <div className="w-full max-w-sm mx-auto mt-10 md:mt-12 font-mono font-black text-[0.8rem] min-[380px]:text-sm sm:text-base md:text-sm lg:text-lg text-center uppercase tracking-wider text-brutal-fg min-h-[3.5rem] sm:min-h-0 sm:h-8 flex items-center justify-center">
                                <style>{`
                                    @keyframes hardBlink {
                                        0%, 100% { opacity: 1; }
                                        50% { opacity: 0; }
                                    }
                                    .animate-hard-blink {
                                        animation: hardBlink 1s step-end infinite;
                                    }
                                `}</style>
                                {renderTypedText()}
                            </div>
                            
                            <div className="hidden lg:flex w-full justify-center mt-12 mb-6">
                                <img 
                                    src="https://res.cloudinary.com/dpoojhtez/image/upload/v1781240417/Sticker_camera_imnap9.png" 
                                    alt="Camera Sticker" 
                                    className="w-72 h-auto object-contain transform hover:scale-105 hover:rotate-6 transition-transform duration-300 drop-shadow-[5px_5px_0_rgba(0,255,0,0)]"
                                />
                            </div>
                        </div>

                        <div className="w-full lg:w-2/3 space-y-6 font-mono font-medium text-base md:text-lg lg:text-xl text-brutal-fg leading-relaxed">
                            <p>
                                Seja na fotografia, na produção de vídeo, no design ou na ilustração: foi no meio disso tudo que eu me encontrei de verdade, tanto na profissão quanto na vida.
                            </p>
                            <p>
                                Como fotógrafo, sou aquele cara que fica caçando a luz perfeita (mas que também adora o drama que uma boa sombra traz). Na ilustração, me empolgo feito criança testando todo pincel digital novo que aparece. E no vídeo, sou apaixonado por capturar a cena ideal, mas, pra falar a verdade, no fundo eu sempre torço pra que me peçam os erros de gravação no final.
                            </p>
                            <p>
                                Já são <strong className="font-black bg-brutal-lime px-2 py-1 rounded-md border-[2px] border-brutal-fg inline-block shadow-brutal transform -rotate-1">8 anos na área</strong>, colocando a mão na massa em um pouco de tudo. Nesses anos, já trabalhei com fotografia odontológica, fiz retratos, criei personagens para jogos e cuidei de muito design para social media.
                            </p>
                            <p>
                                E foi um processo muito natural: com o tempo, minhas habilidades visuais foram se unindo à atuação como Analista de Marketing e Mídias Sociais. Passei a me envolver com a engrenagem inteira, desde a elaboração de briefings junto com a equipe e a montagem do calendário de postagens, até a criação do conteúdo e a escrita das copys. Também aprendi a ler os bastidores de tudo isso, analisando as métricas de visualização, retenção e conversão para entender o que de fato engaja e traz resultado.
                            </p>
                            <p>
                                A base para o meu olhar veio da formação em Fotografia pela UNIP. Já na parte prática, meu dia a dia acontece direto nos softwares: trabalho bastante com Photoshop, Lightroom, CapCut, Canva, Paint Tool SAI e Clip Studio Paint.
                            </p>
                            
                            <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t-[3px] border-brutal-fg/20">
                                {['Photoshop', 'Lightroom', 'CapCut', 'Canva', 'Paint Tool SAI', 'Clip Studio Paint'].map(tool => (
                                    <span key={tool} className="bg-white border-[3px] border-brutal-fg rounded-full px-5 py-2 font-bold font-sans tracking-wide shadow-brutal text-sm hover:bg-brutal-magenta hover:text-white hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all cursor-default">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
