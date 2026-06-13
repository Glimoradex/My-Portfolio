import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { ViewName, GalleryConfig } from "./types";
import {
  studioImages,
  fotojornalismoImages,
  lifestyleImages,
  celebridadesImages,
  nightClubImages,
  ilustracaoImages,
  videosList,
  designImages,
} from "./data";

const galleryConfigs: Record<string, GalleryConfig> = {
  foto_estudio: {
    id: "foto_estudio",
    folder: "Estudio",
    prefix: "Estudio",
    title: "Estúdio",
    images: studioImages,
  },
  foto_jornalismo: {
    id: "foto_jornalismo",
    folder: "Fotojornalismo",
    prefix: "Fotojornalismo",
    title: "Fotojornalismo",
    images: fotojornalismoImages,
  },
  foto_lifestyle: {
    id: "foto_lifestyle",
    folder: "Lifestyle",
    prefix: "Lifestyle",
    title: "Lifestyle",
    images: lifestyleImages,
  },
  foto_corporativo: {
    id: "foto_corporativo",
    folder: "Corporativo",
    prefix: "Corporativo",
    title: "Eventos Corporativos",
  },
  foto_celebridades: {
    id: "foto_celebridades",
    folder: "Celebridades",
    prefix: "Celebridade",
    title: "Celebridades",
    images: celebridadesImages,
  },
  foto_night_club: {
    id: "foto_night_club",
    folder: "NightClub",
    prefix: "NightClub",
    title: "Night Club",
    images: nightClubImages,
  },
  videos: {
    id: "videos",
    folder: "Videos",
    prefix: "Video",
    title: "Produção de Vídeos",
    isVideo: true,
    images: videosList,
  },
  ilustracao: {
    id: "ilustracao",
    folder: "Ilustracao",
    prefix: "Ilustracao",
    title: "Ilustração de Personagens",
    images: ilustracaoImages,
  },
  design: {
    id: "design",
    folder: "Design",
    prefix: "Design",
    title: "Designs",
    images: designImages,
  },
};

const gallerySubtitles: Record<string, string> = {
  foto_estudio: "Luz Artificial e Retratos Controlados",
  foto_jornalismo: "A Realidade Nua e Crua em Foco",
  foto_lifestyle: "Momentos Autênticos e Espontâneos",
  foto_corporativo: "Cobertura Profissional de Eventos",
  foto_celebridades: "Personalidades em Foco",
  foto_night_club: "Energia e Luzes da Vida Noturna",
  videos: "Movimento, Ruído e Narrativa",
  ilustracao: "Traços e Personagens Únicos",
  design: "Interface & Estética Digital",
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewName>("home");

  const renderContent = () => {
    switch (currentView) {
      case "home":
        return <Home onNavigate={setCurrentView} />;
      case "contact":
        return <Contact />;
      case "sobre":
        return <About />;
      case "fotografia":
      case "foto_estudio":
      case "foto_jornalismo":
      case "foto_lifestyle":
      case "foto_corporativo":
      case "foto_celebridades":
      case "foto_night_club": {
        const activeId =
          currentView === "fotografia" ? "foto_estudio" : currentView;
        return (
          <div className="animate-fadeIn flex flex-col">
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-4 sm:pt-8 w-full">
              <div className="flex flex-wrap gap-3 sm:gap-4 pb-0 sm:pb-2">
                {[
                  { id: "foto_estudio", label: "Estúdio" },
                  { id: "foto_jornalismo", label: "Fotojornalismo" },
                  { id: "foto_lifestyle", label: "Lifestyle" },
                  { id: "foto_corporativo", label: "Eventos Corporativos" },
                  { id: "foto_celebridades", label: "Celebridades" },
                  { id: "foto_night_club", label: "Night Club" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setCurrentView(tab.id as ViewName)}
                    className={`px-4 py-1.5 sm:px-6 sm:py-2 rounded-full font-bold uppercase text-xs sm:text-sm border-[2px] sm:border-[3px] border-brutal-fg transition-all ${
                      activeId === tab.id
                        ? "bg-brutal-magenta text-white shadow-none translate-x-[2px] translate-y-[2px]"
                        : "bg-white text-brutal-fg shadow-sm sm:shadow-brutal hover:bg-brutal-lime hover:translate-x-[-2px] hover:translate-y-[-2px]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <Gallery
              config={galleryConfigs[activeId]}
              subtitle={gallerySubtitles[activeId]}
            />
          </div>
        );
      }
      case "videos":
      case "ilustracao":
      case "design":
        return (
          <div className="animate-fadeIn">
            <Gallery
              config={galleryConfigs[currentView]}
              subtitle={gallerySubtitles[currentView]}
            />
          </div>
        );
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  const getTargetBackground = () => {
    if (currentView === "home") return "bg-brutal-homeBg dark:bg-brutal-homeBg";
    return "bg-brutal-bg";
  };

  return (
    <div
      className={`min-h-screen text-brutal-fg flex flex-col font-sans transition-colors duration-300 ${getTargetBackground()}`}
    >
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        transparentBg={currentView === "home"}
      />

      <main className="pt-20 flex-grow pb-12">{renderContent()}</main>

      <Footer />
    </div>
  );
};

export default App;
