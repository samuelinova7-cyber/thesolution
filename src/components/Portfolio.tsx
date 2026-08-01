import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Maximize2, X, FolderCheck, CheckCircle2 } from 'lucide-react';

interface ProjectItem {
  id: number;
  categoryKey: 'interiors' | 'flooring' | 'cabinets';
  categoryName: string;
  title: string;
  location: string;
  imageUrl: string;
  tag: string;
}

const projects: ProjectItem[] = [
  // 5 Interiors & Painting
  {
    id: 1,
    categoryKey: 'interiors',
    categoryName: 'Interiors & Painting',
    title: 'Modern Living Room Refresh',
    location: 'Orlando, FL',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    tag: 'Interior Painting & Trim'
  },
  {
    id: 2,
    categoryKey: 'interiors',
    categoryName: 'Interiors & Painting',
    title: 'Master Suite Accent Wall & Drywall',
    location: 'Winter Park, FL',
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80',
    tag: 'Drywall & Custom Paint'
  },
  {
    id: 3,
    categoryKey: 'interiors',
    categoryName: 'Interiors & Painting',
    title: 'High-Ceiling Foyer Finish',
    location: 'Kissimmee, FL',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    tag: 'Premium Interior Finish'
  },
  {
    id: 4,
    categoryKey: 'interiors',
    categoryName: 'Interiors & Painting',
    title: 'Open Concept Great Room Paint',
    location: 'Lake Nona, FL',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    tag: 'Full House Repaint'
  },
  {
    id: 5,
    categoryKey: 'interiors',
    categoryName: 'Interiors & Painting',
    title: 'Custom Crown Molding & Trim Repair',
    location: 'Windermere, FL',
    imageUrl: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    tag: 'Trim & Wood Finishes'
  },

  // 5 Flooring & Tile
  {
    id: 6,
    categoryKey: 'flooring',
    categoryName: 'Flooring & Tile',
    title: 'Luxury Vinyl Plank (LVP) Overhaul',
    location: 'Davenport, FL',
    imageUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
    tag: 'Waterproof LVP'
  },
  {
    id: 7,
    categoryKey: 'flooring',
    categoryName: 'Flooring & Tile',
    title: 'Master Bathroom Porcelain Tile',
    location: 'Winter Garden, FL',
    imageUrl: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80',
    tag: 'Porcelain Tile'
  },
  {
    id: 8,
    categoryKey: 'flooring',
    categoryName: 'Flooring & Tile',
    title: 'Engineered Hardwood Hallway',
    location: 'Orlando, FL',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    tag: 'Hardwood Flooring'
  },
  {
    id: 9,
    categoryKey: 'flooring',
    categoryName: 'Flooring & Tile',
    title: 'Herringbone Pattern Entryway Tile',
    location: 'Celebration, FL',
    imageUrl: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80',
    tag: 'Custom Pattern Tile'
  },
  {
    id: 10,
    categoryKey: 'flooring',
    categoryName: 'Flooring & Tile',
    title: 'Main Floor Open Plan LVP Installation',
    location: 'St. Cloud, FL',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    tag: 'LVP & Baseboards'
  },

  // 5 Cabinets & Countertops
  {
    id: 11,
    categoryKey: 'cabinets',
    categoryName: 'Cabinets & Countertops',
    title: 'White Shaker Kitchen Cabinets',
    location: 'Orlando, FL',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    tag: 'Custom Cabinets'
  },
  {
    id: 12,
    categoryKey: 'cabinets',
    categoryName: 'Cabinets & Countertops',
    title: 'Calacatta Quartz Island Countertop',
    location: 'Kissimmee, FL',
    imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80',
    tag: 'Quartz Countertops'
  },
  {
    id: 13,
    categoryKey: 'cabinets',
    categoryName: 'Cabinets & Countertops',
    title: 'Dual Vanity Bathroom Cabinets',
    location: 'Winter Park, FL',
    imageUrl: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    tag: 'Vanity & Stone Top'
  },
  {
    id: 14,
    categoryKey: 'cabinets',
    categoryName: 'Cabinets & Countertops',
    title: 'Polished Granite Kitchen Tops',
    location: 'Lake Nona, FL',
    imageUrl: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=800&q=80',
    tag: 'Granite Slab'
  },
  {
    id: 15,
    categoryKey: 'cabinets',
    categoryName: 'Cabinets & Countertops',
    title: 'Modern Charcoal Kitchen Island',
    location: 'Windermere, FL',
    imageUrl: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80',
    tag: 'Island & Soft Close'
  }
];

// Doubled list for seamless infinite loop ticker
const infiniteProjects = [...projects, ...projects];

export default function Portfolio() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="portfolio" className="py-20 bg-[#0D223A] text-white relative border-t border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <span className="text-brand-orange font-bold text-sm tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1 rounded-full border border-brand-orange/20">
          {t('portfolio.badge')}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 tracking-tight text-white">
          {t('portfolio.title')}
        </h2>
        <p className="mt-3 text-lg text-slate-300 max-w-2xl mx-auto">
          {t('portfolio.subtitle')}
        </p>

        {/* Category Legend Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <span className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            {t('portfolio.interiors')} (5)
          </span>
          <span className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-brand-orange" />
            {t('portfolio.flooring')} (5)
          </span>
          <span className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {t('portfolio.cabinets')} (5)
          </span>
        </div>

        <p className="text-xs text-slate-400 mt-4 font-mono">
          {t('portfolio.dragHint')}
        </p>
      </div>

      {/* Infinite Horizontal Drag & Ticker Carousel */}
      <div 
        className="relative w-full overflow-hidden py-4 cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Soft Side Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-28 bg-gradient-to-r from-[#0D223A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-28 bg-gradient-to-l from-[#0D223A] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 w-max"
          animate={{
            x: isPaused ? undefined : ['0%', '-50%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 50,
              ease: 'linear',
            },
          }}
          drag="x"
          dragConstraints={{ left: -3000, right: 0 }}
        >
          {infiniteProjects.map((project, idx) => (
            <div
              key={`${project.id}-${idx}`}
              onClick={() => setSelectedProject(project)}
              className="group relative w-[280px] sm:w-[340px] aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 border border-slate-700/80 shadow-lg cursor-pointer hover:border-brand-orange/80 transition-all duration-300 shrink-0"
            >
              {/* Project Image */}
              <img
                src={project.imageUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Top Category Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="bg-slate-900/90 text-brand-orange border border-brand-orange/30 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-md">
                  {project.categoryName}
                </span>
              </div>

              {/* Bottom Info & Action */}
              <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-col justify-end">
                <span className="text-[11px] text-slate-300 font-medium">📍 {project.location}</span>
                <h4 className="text-base font-bold text-white group-hover:text-brand-orange transition-colors line-clamp-1">
                  {project.title}
                </h4>
                
                <div className="mt-2 flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-xs text-slate-300 font-semibold">{project.tag}</span>
                  <span className="text-xs text-brand-orange font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {t('portfolio.viewDetails')}
                    <Maximize2 size={12} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox / Modal for Project Details */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full transition cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="aspect-[16/10] rounded-xl overflow-hidden mb-6 bg-slate-800 border border-slate-700">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-brand-orange/20 text-brand-orange text-xs font-bold rounded-full border border-brand-orange/30">
                  {selectedProject.categoryName}
                </span>
                <span className="text-xs text-slate-400">📍 {selectedProject.location}</span>
              </div>

              <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
              
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium pt-2 border-t border-slate-800">
                <CheckCircle2 className="text-emerald-400 w-5 h-5 shrink-0" />
                <span>Completed by The Solution Remodeling & Construction</span>
              </div>

              <div className="pt-4 flex gap-4">
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="w-full bg-brand-orange text-white text-center py-3 rounded-xl font-bold hover:bg-opacity-95 transition"
                >
                  {t('hero.getEstimate')}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
