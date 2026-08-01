import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'es' | 'pt';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header & Nav
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.contact': 'Free Estimate',
    'nav.callNow': 'Call Now: (407) 728-0180',

    // Hero
    'hero.title': 'Transform Your Home With Quality Craftsmanship & Reliable Service',
    'hero.subtitle': 'Full-service remodeling and construction in Florida. From kitchens to flooring, we bring your vision to life.',
    'hero.getEstimate': 'Get a Free Estimate',
    'hero.callNowBtn': 'Call Now: (407) 728-0180',

    // TrustBar
    'trust.licensed': 'Licensed & Insured',
    'trust.freeEstimates': 'Free Estimates',
    'trust.topRated': 'Top Rated Local Contractor',
    'trust.turnkey': 'Turnkey Remodeling Solutions',

    // Why Choose
    'why.title': 'Why Choose The Solution?',
    'why.subtitle': 'Dedicated craftsmanship and trusted construction standards in Central Florida.',
    'why.qualityTitle': 'Quality Workmanship',
    'why.qualityDesc': 'Attention to detail in every project, big or small, executed by master craftsmen.',
    'why.timeTitle': 'On-Time & On-Budget',
    'why.timeDesc': 'Clear timelines, transparent pricing, and zero hidden fees guaranteed.',
    'why.teamTitle': 'Dedicated Team',
    'why.teamDesc': 'Experienced professionals committed to your total satisfaction from day one.',

    // Trust Process
    'process.badge': 'Interactive Experience',
    'process.title': 'How We Build Trust: Step-by-Step',
    'process.subtitle': 'Click on each stage below to unlock our process, standards, and values.',
    'process.step1.badge': 'STAGE 1: VISION & PLANNING',
    'process.step1.title': 'Free Quote & Tailored Planning',
    'process.step1.desc': 'At The Solution, every dream project starts with an honest conversation. We discuss your budget, ideas, and timeline for your kitchen, bathroom, or full remodel, giving you a clear upfront quote with no surprises.',
    'process.step1.label1': 'Pricing',
    'process.step1.val1': '100% Transparent',
    'process.step1.label2': 'Consultation',
    'process.step1.val2': 'Always Free',
    'process.step1.label3': 'Response Time',
    'process.step1.val3': 'Same Day',

    'process.step2.badge': 'STAGE 2: PROTECTION & SAFETY',
    'process.step2.title': 'Licensed & Insured Standards',
    'process.step2.desc': 'Your home is your biggest investment. We operate strictly under high-level licensing and full insurance coverage across Central Florida, protecting your property at every stage of construction.',
    'process.step2.label1': 'Compliance',
    'process.step2.val1': 'Fully Licensed',
    'process.step2.label2': 'Coverage',
    'process.step2.val2': 'Comprehensively Insured',
    'process.step2.label3': 'Safety Level',
    'process.step2.val3': 'Top Industry Standard',

    'process.step3.badge': 'STAGE 3: CRAFTSMANSHIP',
    'process.step3.title': 'Expert Execution & Precision',
    'process.step3.desc': 'Whether it\'s custom cabinets, quartz countertops, tile flooring, or drywall & painting—our skilled trade specialists execute every detail with relentless focus on quality and cleanliness.',
    'process.step3.label1': 'Workmanship',
    'process.step3.val1': 'High Attention to Detail',
    'process.step3.label2': 'Site Cleanliness',
    'process.step3.val2': 'Daily Cleanups',
    'process.step3.label3': 'Materials',
    'process.step3.val3': 'Premium Grade Only',

    'process.step4.badge': 'STAGE 4: TURNKEY SATISFACTION',
    'process.step4.title': 'On-Time Delivery & Final Walkthrough',
    'process.step4.desc': 'We wrap up your project on schedule and conduct a thorough final walkthrough with you. Our goal is 100% satisfaction before we consider the job complete.',
    'process.step4.label1': 'Delivery',
    'process.step4.val1': 'On-Time & On-Budget',
    'process.step4.label2': 'Final Review',
    'process.step4.val2': '100% Walkthrough',
    'process.step4.label3': 'Satisfaction',
    'process.step4.val3': 'Guaranteed Quality',

    'process.prev': 'Previous',
    'process.next': 'Next Step',

    // Services
    'services.badge': 'Our Core Specialties',
    'services.title': 'Remodeling & Finishing Services',
    'services.subtitle': 'From precision craftsmanship to high-end materials, we deliver complete turn-key solutions tailored to your home in Central Florida.',
    'services.getQuote': 'Get a Free Quote',
    
    'services.painting.title': 'Painting & Interior Finishes',
    'services.painting.desc': 'High-quality interior and exterior painting services designed to transform your space with flawless finishes, crisp lines, and long-lasting surface protection.',
    'services.painting.b1': 'Interior & Exterior Painting',
    'services.painting.b2': 'Flawless Drywall Repair & Surface Prep',
    'services.painting.b3': 'Premium, Low-VOC Quality Paints',

    'services.flooring.title': 'Flooring (Tile, LVP, Hardwood)',
    'services.flooring.desc': 'Expert installation of premium flooring options that combine style, comfort, and durability to elevate every room in your home.',
    'services.flooring.b1': 'Luxury Vinyl Plank (LVP) & Porcelain Tile',
    'services.flooring.b2': 'Hardwood Installation & Refinishing',
    'services.flooring.b3': 'Precision Subfloor Prep & Baseboard Trims',

    'services.cabinets.title': 'Custom Cabinets',
    'services.cabinets.desc': 'Transform your kitchen and bathrooms with custom-designed, precision-built cabinetry tailored to your storage needs and architectural aesthetic.',
    'services.cabinets.b1': 'Custom Cabinet Design & Installation',
    'services.cabinets.b2': 'Cabinet Refinishing & Color Conversion',
    'services.cabinets.b3': 'Soft-Close Hardware & Custom Storage Units',

    'services.countertops.title': 'Quartz & Granite Countertops',
    'services.countertops.desc': 'Premium stone fabrication and seamless installation of elegant quartz, granite, and marble countertops engineered to withstand daily life.',
    'services.countertops.b1': 'Quartz, Granite & Marble Surfaces',
    'services.countertops.b2': 'Precision Edge Profiling & Seam Matching',
    'services.countertops.b3': 'Under-mount Sink Cutouts & Waterproof Sealing',

    // Portfolio / Recent Projects
    'portfolio.badge': 'Interactive Gallery',
    'portfolio.title': 'Our Recent Work',
    'portfolio.subtitle': 'Premium transformations in Flooring, Kitchens, Cabinets, and Interior Finishes across Central Florida.',
    'portfolio.interiors': 'Interiors & Painting',
    'portfolio.flooring': 'Flooring & Tile',
    'portfolio.cabinets': 'Cabinets & Countertops',
    'portfolio.dragHint': '← Drag or swipe to explore projects →',
    'portfolio.viewDetails': 'View Details',
    'portfolio.comingSoon': 'Project Showcase',

    // Testimonials
    'testimonials.badge': 'Top Rated Local Contractor in Central Florida',
    'testimonials.title': 'Client Reviews & Testimonials',
    'testimonials.subtitle': 'See why homeowners across Orlando and Central Florida trust The Solution for their home transformations.',
    'testimonials.reviewGoogle': 'Review Us on Google',

    // Service Area Map
    'map.badge': 'Service Region',
    'map.title': 'Our Service Area & Office Location',
    'map.subtitle': 'Proudly serving Kissimmee, Orlando, and surrounding Central Florida communities.',
    'map.phone': 'Phone & WhatsApp Direct',
    'map.hub': 'Primary Service Hub',
    'map.hubLocation': 'Kissimmee, FL & Greater Orlando Metropolitan Area',
    'map.hours': 'Operating Hours',
    'map.hoursVal': 'Monday – Saturday: 8:00 AM – 6:00 PM',
    'map.safety': 'Verification & Safety',
    'map.safetyVal': 'Fully Licensed & Comprehensive General Liability Insured',
    'map.reviewGoogle': 'Leave Us a 5-Star Review on Google',
    'map.citiesTitle': 'Cities & Communities We Serve:',

    // Contact Form
    'contact.title': 'Request a Free Quote',
    'contact.subtitle': 'Fill out the form below and send your project details directly to our WhatsApp!',
    'contact.nameLabel': 'Full Name *',
    'contact.namePlaceholder': 'John Doe',
    'contact.emailLabel': 'Email Address *',
    'contact.emailPlaceholder': 'john@example.com',
    'contact.phoneLabel': 'Phone Number *',
    'contact.phonePlaceholder': '(407) 000-0000',
    'contact.messageLabel': 'Project Details / Message *',
    'contact.messagePlaceholder': 'Tell us about your project (e.g., kitchen remodeling, flooring type, home address, target date)...',
    'contact.sendBtn': 'Send Request via WhatsApp',
    'contact.submittedTitle': 'Opening WhatsApp...',
    'contact.submittedDesc': 'Your details have been formatted and sent to WhatsApp. If the tab did not open automatically, click below to send your quote request.',
    'contact.openAgain': 'Open WhatsApp Again',

    // Customer Success Story
    'story.tag': 'REAL HOMES, REAL RESULTS',
    'story.title': 'How We Transformed the Miller Family’s Home',
    'story.verified': 'Verified Client Story',
    'story.quote': 'We wanted a complete main-floor refresh—new kitchen cabinets, quartz countertops, and luxury flooring throughout. The Solution team made the entire process stress-free. They kept the site clean every day, finished on schedule, and the quality of craftsmanship blew us away. Our home finally feels like the place we always dreamed of raising our family in!',
    'story.author': 'Mark Miller',
    'story.location': 'Homeowner in Orlando, FL',
    'story.closing': 'Ready to create your own success story? Let’s bring your dream home to life with reliable, top-tier craftsmanship.',
    'story.cta': 'Start Your Project – Get a Free Quote',

    // Founder
    'founder.tag': 'MEET THE OWNER',
    'founder.title': 'Hands-On Leadership & Craftsmanship You Can Trust',
    'founder.badge': '10+ Years of Excellence',
    'founder.p1': 'At The Solution Remodeling & Construction, quality isn\'t just a promise—it\'s a personal commitment. As the founder and lead contractor, I personally oversee every project from the initial consultation to the final walkthrough across Kissimmee, Orlando, and Central Florida.',
    'founder.p2': 'My philosophy is simple: build with integrity, respect the homeowner\'s vision, and deliver flawless results on time and on budget. Whether we are installing custom cabinets, quartz countertops, luxury flooring, or transforming an entire interior, our team treats your home with the precision and care it deserves.',
    'founder.pillar1': 'Fully Licensed & Insured',
    'founder.pillar2': 'On-Site Project Supervision',
    'founder.pillar3': 'Direct Communication',
    'founder.cta': 'Speak Directly With the Owner – Get a Free Quote',

    // Footer
    'footer.sub': 'Full-Service Contractor • Central Florida & Surrounding Areas',
    'footer.licensed': 'Licensed & Insured',
    'footer.estimates': 'Free Estimates',
    'footer.accept': 'WE ACCEPT:',
    'footer.rights': '© 2026 The Solution Remodeling & Construction. All Rights Reserved.'
  },

  es: {
    // Header & Nav
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.services': 'Servicios',
    'nav.portfolio': 'Portafolio',
    'nav.contact': 'Presupuesto Gratis',
    'nav.callNow': 'Llamar: (407) 728-0180',

    // Hero
    'hero.title': 'Transforme Su Hogar Con Trabajo de Calidad y Servicio Confiable',
    'hero.subtitle': 'Remodelación y construcción integral en Florida. Desde cocinas hasta pisos, hacemos realidad su visión.',
    'hero.getEstimate': 'Obtener Presupuesto Gratis',
    'hero.callNowBtn': 'Llamar: (407) 728-0180',

    // TrustBar
    'trust.licensed': 'Licenciados y Asegurados',
    'trust.freeEstimates': 'Presupuestos Gratis',
    'trust.topRated': 'Contratista Local Mejor Calificado',
    'trust.turnkey': 'Soluciones Llave en Mano',

    // Why Choose
    'why.title': '¿Por Qué Elegir The Solution?',
    'why.subtitle': 'Dedicación profesional y estándares de construcción confiables en Florida Central.',
    'why.qualityTitle': 'Mano de Obra de Calidad',
    'why.qualityDesc': 'Atención al detalle en cada proyecto, grande o pequeño, ejecutado por maestros artesanos.',
    'why.timeTitle': 'A Tiempo y Dentro del Presupuesto',
    'why.timeDesc': 'Tiempos claros, precios transparentes y garantía de cero tarifas ocultas.',
    'why.teamTitle': 'Equipo Dedicado',
    'why.teamDesc': 'Profesionales experimentados comprometidos con su satisfacción total desde el primer día.',

    // Trust Process
    'process.badge': 'Experiencia Interactiva',
    'process.title': 'Cómo Generamos Confianza: Paso a Paso',
    'process.subtitle': 'Haga clic en cada etapa para conocer nuestro proceso, estándares y valores.',
    'process.step1.badge': 'ETAPA 1: VISIÓN Y PLANIFICACIÓN',
    'process.step1.title': 'Cotización Gratis y Planificación Personalizada',
    'process.step1.desc': 'En The Solution, todo proyecto soñado comienza con una conversación honesta. Evaluamos su presupuesto e ideas para cocina, baño o remodelación total, con precios claros sin sorpresas.',
    'process.step1.label1': 'Precios',
    'process.step1.val1': '100% Transparentes',
    'process.step1.label2': 'Consulta',
    'process.step1.val2': 'Siempre Gratuita',
    'process.step1.label3': 'Respuesta',
    'process.step1.val3': 'El Mismo Día',

    'process.step2.badge': 'ETAPA 2: PROTECCIÓN Y SEGURIDAD',
    'process.step2.title': 'Estándares de Licencia y Seguro',
    'process.step2.desc': 'Su hogar es su mayor inversión. Operamos bajo licencias oficiales y cobertura de seguro completa en Florida Central, protegiendo su propiedad en todo momento.',
    'process.step2.label1': 'Cumplimiento',
    'process.step2.val1': 'Totalmente Licenciados',
    'process.step2.label2': 'Cobertura',
    'process.step2.val2': 'Seguro Integral',
    'process.step2.label3': 'Seguridad',
    'process.step2.val3': 'Máximo Nivel',

    'process.step3.badge': 'ETAPA 3: ARTESANÍA',
    'process.step3.title': 'Ejecución Experta y Precisión',
    'process.step3.desc': 'Ya sean gabinetes a medida, encimeras de cuarzo, pisos o pintura, nuestros especialistas ejecutan cada detalle enfocados en máxima calidad y limpieza diaria.',
    'process.step3.label1': 'Mano de obra',
    'process.step3.val1': 'Atención al Detalle',
    'process.step3.label2': 'Limpieza',
    'process.step3.val2': 'Limpieza Diaria',
    'process.step3.label3': 'Materiales',
    'process.step3.val3': 'Solo Grado Premium',

    'process.step4.badge': 'ETAPA 4: SATISFACCIÓN TOTAL',
    'process.step4.title': 'Entrega a Tiempo y Revisión Final',
    'process.step4.desc': 'Concluimos su proyecto según lo programado y realizamos una revisión detallada con usted. Nuestro objetivo es 100% de satisfacción.',
    'process.step4.label1': 'Entrega',
    'process.step4.val1': 'A Tiempo y en Presupuesto',
    'process.step4.label2': 'Revisión Final',
    'process.step4.val2': '100% Recorrido',
    'process.step4.label3': 'Satisfacción',
    'process.step4.val3': 'Calidad Garantizada',

    'process.prev': 'Anterior',
    'process.next': 'Siguiente Paso',

    // Services
    'services.badge': 'Nuestras Especialidades',
    'services.title': 'Servicios de Remodelación y Acabados',
    'services.subtitle': 'Mano de obra de precisión y materiales de alta gama. Soluciones integrales para su hogar en Florida Central.',
    'services.getQuote': 'Obtener Cotización Gratis',

    'services.painting.title': 'Pintura y Acabados Interiores',
    'services.painting.desc': 'Servicios de pintura interior y exterior de alta calidad diseñados para transformar su espacio con acabados impecables y duraderos.',
    'services.painting.b1': 'Pintura Interior y Exterior',
    'services.painting.b2': 'Reparación Impecables de Drywall',
    'services.painting.b3': 'Pinturas de Calidad Premium Low-VOC',

    'services.flooring.title': 'Pisos (Azulejo, LVP, Madera)',
    'services.flooring.desc': 'Instalación experta de pisos premium que combinan estilo, confort y durabilidad para embellecer cada habitación.',
    'services.flooring.b1': 'Vinilo de Lujo (LVP) y Porcelanato',
    'services.flooring.b2': 'Instalación y Lijado de Madera',
    'services.flooring.b3': 'Nivelación de Subpiso y Zócalos',

    'services.cabinets.title': 'Gabinetes Personalizados',
    'services.cabinets.desc': 'Transforme su cocina y baños con gabinetes diseñados a medida y construidos con precisión para su almacenamiento.',
    'services.cabinets.b1': 'Diseño e Instalación de Gabinetes',
    'services.cabinets.b2': 'Restauración y Cambio de Color',
    'services.cabinets.b3': 'Herrajes de Cierre Suave Personalizados',

    'services.countertops.title': 'Encimeras de Cuarzo y Granito',
    'services.countertops.desc': 'Fabricación de piedra premium e instalación perfecta de encimeras elegantes de cuarzo, granito y mármol.',
    'services.countertops.b1': 'Superficies de Cuarzo, Granito y Mármol',
    'services.countertops.b2': 'Perfilado de Bordes y Uniones Invisibles',
    'services.countertops.b3': 'Cortes de Fregadero e Impermeabilización',

    // Portfolio / Recent Projects
    'portfolio.badge': 'Galería Interactiva',
    'portfolio.title': 'Nuestros Trabajos Recientes',
    'portfolio.subtitle': 'Transformaciones premium en Pisos, Cocinas, Gabinetes y Pintura en Florida Central.',
    'portfolio.interiors': 'Interiores y Pintura',
    'portfolio.flooring': 'Pisos y Azulejos',
    'portfolio.cabinets': 'Gabinetes y Encimeras',
    'portfolio.dragHint': '← Arrastre o deslice para explorar proyectos →',
    'portfolio.viewDetails': 'Ver Detalles',
    'portfolio.comingSoon': 'Proyecto Destacado',

    // Testimonials
    'testimonials.badge': 'Contratista Local Mejor Calificado en Florida Central',
    'testimonials.title': 'Opiniones y Testimonios de Clientes',
    'testimonials.subtitle': 'Descubra por qué los propietarios en Orlando y Florida Central confían en The Solution para transformar su hogar.',
    'testimonials.reviewGoogle': 'Califícanos en Google',

    // Service Area Map
    'map.badge': 'Región de Servicio',
    'map.title': 'Área de Servicio y Ubicación de Oficina',
    'map.subtitle': 'Sirviendo con orgullo a Kissimmee, Orlando y comunidades de Florida Central.',
    'map.phone': 'Teléfono y WhatsApp Directo',
    'map.hub': 'Centro de Servicio Principal',
    'map.hubLocation': 'Kissimmee, FL y Área Metropolitana de Orlando',
    'map.hours': 'Horario de Atención',
    'map.hoursVal': 'Lunes – Sábado: 8:00 AM – 6:00 PM',
    'map.safety': 'Verificación y Seguridad',
    'map.safetyVal': 'Totalmente Licenciados y Asegurados con Seguro de Responsabilidad Civil',
    'map.reviewGoogle': 'Déjanos una Reseña de 5 Estrellas en Google',
    'map.citiesTitle': 'Ciudades y Comunidades Que Atendemos:',

    // Contact Form
    'contact.title': 'Solicite un Presupuesto Gratis',
    'contact.subtitle': '¡Complete el formulario a continuación y envíe los detalles de su proyecto directamente a nuestro WhatsApp!',
    'contact.nameLabel': 'Nombre Completo *',
    'contact.namePlaceholder': 'John Doe',
    'contact.emailLabel': 'Correo Electrónico *',
    'contact.emailPlaceholder': 'john@example.com',
    'contact.phoneLabel': 'Número de Teléfono *',
    'contact.phonePlaceholder': '(407) 000-0000',
    'contact.messageLabel': 'Detalles del Proyecto / Mensaje *',
    'contact.messagePlaceholder': 'Cuéntenos sobre su proyecto (ej. remodelación de cocina, tipo de piso, dirección, fecha)...',
    'contact.sendBtn': 'Enviar Solicitud por WhatsApp',
    'contact.submittedTitle': 'Abriendo WhatsApp...',
    'contact.submittedDesc': 'Sus datos se formatearon y enviaron a WhatsApp. Si no se abre automáticamente, haga clic abajo.',
    'contact.openAgain': 'Abrir WhatsApp Nuevamente',

    // Customer Success Story
    'story.tag': 'CASAS REALES, RESULTADOS REALES',
    'story.title': 'Cómo Transformamos el Hogar de la Familia Miller',
    'story.verified': 'Historia de Cliente Verificada',
    'story.quote': 'Queríamos una renovación completa del piso principal: nuevos gabinetes de cocina, encimeras de cuarzo y pisos de lujo en todas partes. El equipo de The Solution hizo que todo el proceso fuera sin estrés. Mantuvieron el sitio limpio todos los días, terminaron a tiempo y la calidad de la mano de obra nos fascinó. ¡Nuestra casa finalmente se siente como el lugar en el que siempre soñamos criar a nuestra familia!',
    'story.author': 'Mark Miller',
    'story.location': 'Propietario en Orlando, FL',
    'story.closing': '¿Listo para crear su propia historia de éxito? Déjenos dar vida a la casa de sus sueños con artesanía confiable y de primer nivel.',
    'story.cta': 'Comience su Proyecto – Obtenga Cotización Gratis',

    // Founder
    'founder.tag': 'CONOZCA AL PROPIETARIO',
    'founder.title': 'Liderazgo Práctico y Artesanía en la que Puede Confiar',
    'founder.badge': '10+ Años de Excelencia',
    'founder.p1': 'En The Solution Remodeling & Construction, la calidad no es solo una promesa, es un compromiso personal. Como fundador y contratista principal, superviso personalmente cada proyecto desde la consulta inicial hasta la inspección final en Kissimmee, Orlando y Florida Central.',
    'founder.p2': 'Mi filosofía es simple: construir con integridad, respetar la visión del propietario y ofrecer resultados impecables a tiempo y dentro del presupuesto. Ya sea instalando gabinetes a medida, encimeras de cuarzo, pisos de lujo o transformando un interior completo, nuestro equipo trata su hogar con la precisión y el cuidado que merece.',
    'founder.pillar1': 'Totalmente Licenciado y Asegurado',
    'founder.pillar2': 'Supervisión de Proyecto en Sitio',
    'founder.pillar3': 'Comunicación Directa',
    'founder.cta': 'Hable Directamente con el Propietario – Obtenga Cotización Gratis',

    // Footer
    'footer.sub': 'Contratista Integral • Florida Central y Áreas Cercanas',
    'footer.licensed': 'Licenciados y Asegurados',
    'footer.estimates': 'Presupuestos Gratis',
    'footer.accept': 'ACEPTAMOS:',
    'footer.rights': '© 2026 The Solution Remodeling & Construction. Todos los Derechos Reservados.'
  },

  pt: {
    // Header & Nav
    'nav.home': 'Início',
    'nav.about': 'Sobre Nós',
    'nav.services': 'Serviços',
    'nav.portfolio': 'Portfólio',
    'nav.contact': 'Orçamento Grátis',
    'nav.callNow': 'Ligar: (407) 728-0180',

    // Hero
    'hero.title': 'Transforme Sua Casa Com Mão de Obra de Qualidade e Serviço Confiável',
    'hero.subtitle': 'Reforma e construção completa na Flórida. De cozinhas a pisos, realizamos o seu projeto com excelência.',
    'hero.getEstimate': 'Solicitar Orçamento Grátis',
    'hero.callNowBtn': 'Ligar Agora: (407) 728-0180',

    // TrustBar
    'trust.licensed': 'Licenciados e Segurados',
    'trust.freeEstimates': 'Orçamentos Gratuitos',
    'trust.topRated': 'Empreiteiro Local Mais Bem Avaliado',
    'trust.turnkey': 'Soluções Completas Chave na Mão',

    // Why Choose
    'why.title': 'Por Que Escolher a The Solution?',
    'why.subtitle': 'Dedicação profissional e padrões de construção confiáveis na Flórida Central.',
    'why.qualityTitle': 'Mão de Obra de Qualidade',
    'why.qualityDesc': 'Atenção aos detalhes em cada projeto, grande ou pequeno, executado por mestres especialistas.',
    'why.timeTitle': 'No Prazo e No Orçamento',
    'why.timeDesc': 'Prazos claros, preços transparentes e garantia de zero taxas ocultas.',
    'why.teamTitle': 'Equipe Dedicada',
    'why.teamDesc': 'Profissionais experientes comprometidos com sua total satisfação desde o primeiro dia.',

    // Trust Process
    'process.badge': 'Experiência Interativa',
    'process.title': 'Como Construímos Confiança: Passo a Passo',
    'process.subtitle': 'Clique em cada etapa para conhecer nosso processo, padrões e valores.',
    'process.step1.badge': 'ETAPA 1: VISÃO E PLANEJAMENTO',
    'process.step1.title': 'Orçamento Grátis e Planejamento Sob Medida',
    'process.step1.desc': 'Na The Solution, todo projeto dos sonhos começa com uma conversa honesta. Discutimos seu orçamento e ideias para cozinha, banheiro ou reforma geral, com preços claros sem surpresas.',
    'process.step1.label1': 'Preços',
    'process.step1.val1': '100% Transparentes',
    'process.step1.label2': 'Consulta',
    'process.step1.val2': 'Sempre Gratuita',
    'process.step1.label3': 'Respostas',
    'process.step1.val3': 'No Mesmo Dia',

    'process.step2.badge': 'ETAPA 2: PROTEÇÃO E SEGURANÇA',
    'process.step2.title': 'Padrões de Licença e Seguro',
    'process.step2.desc': 'Sua casa é seu maior investimento. Operamos estritamente sob licenças oficiais e seguro completo na Central Florida, protegendo sua propriedade em todas as etapas.',
    'process.step2.label1': 'Conformidade',
    'process.step2.val1': 'Totalmente Licenciados',
    'process.step2.label2': 'Apolice',
    'process.step2.val2': 'Seguro Abrangente',
    'process.step2.label3': 'Segurança',
    'process.step2.val3': 'Alto Padrão',

    'process.step3.badge': 'ETAPA 3: EXECUÇÃO E ARTESANATO',
    'process.step3.title': 'Execução Especializada e Precisão',
    'process.step3.desc': 'Sejam armários sob medida, bancadas de quartzo, pisos ou pintura, nossos especialistas executam cada detalhe focados em máxima qualidade e limpeza diária.',
    'process.step3.label1': 'Execução',
    'process.step3.val1': 'Alta Precisão',
    'process.step3.label2': 'Limpeza',
    'process.step3.val2': 'Limpeza Diária do Local',
    'process.step3.label3': 'Materiais',
    'process.step3.val3': 'Apenas Grau Premium',

    'process.step4.badge': 'ETAPA 4: SATISFAÇÃO TOTAL',
    'process.step4.title': 'Entrega No Prazo e Vistoria Final',
    'process.step4.desc': 'Concluímos seu projeto dentro do cronograma e fazemos uma vistoria completa com você. Nosso objetivo é 100% de satisfação.',
    'process.step4.label1': 'Entrega',
    'process.step4.val1': 'No Prazo e no Orçamento',
    'process.step4.label2': 'Vistoria',
    'process.step4.val2': '100% Revisado',
    'process.step4.label3': 'Satisfação',
    'process.step4.val3': 'Qualidade Garantida',

    'process.prev': 'Anterior',
    'process.next': 'Próxima Etapa',

    // Services
    'services.badge': 'Nossas Especialidades',
    'services.title': 'Serviços de Reforma e Acabamentos',
    'services.subtitle': 'Trabalho de precisão e materiais de alto padrão. Soluções completas para sua casa na Central Florida.',
    'services.getQuote': 'Solicitar Orçamento Grátis',

    'services.painting.title': 'Pintura e Acabamentos Interiores',
    'services.painting.desc': 'Serviços de pintura interior e exterior de alta qualidade projetados para transformar seu ambiente com acabamentos impecáveis.',
    'services.painting.b1': 'Pintura Interior e Exterior',
    'services.painting.b2': 'Reparo Impecável de Drywall e Preparação',
    'services.painting.b3': 'Tintas de Qualidade Premium Low-VOC',

    'services.flooring.title': 'Pisos (Porcelanato, LVP, Madeira)',
    'services.flooring.desc': 'Instalação especializada de pisos premium que combinam estilo, conforto e durabilidade para valorizar cada ambiente.',
    'services.flooring.b1': 'Vinílico de Luxo (LVP) e Porcelanato',
    'services.flooring.b2': 'Instalação e Raspagem de Madeira Nobre',
    'services.flooring.b3': 'Nivelamento de Contrapiso e Rodapés',

    'services.cabinets.title': 'Armários Planejados Sob Medida',
    'services.cabinets.desc': 'Transforme sua cozinha e banheiros com armários planejados construídos com precisão para atender suas necessidades de espaço.',
    'services.cabinets.b1': 'Design e Instalação de Armários',
    'services.cabinets.b2': 'Laqueamento e Mudança de Cor',
    'services.cabinets.b3': 'Dobradiças e Trilhos com Amortecimento',

    'services.countertops.title': 'Bancadas de Quartzo e Granito',
    'services.countertops.desc': 'Fabricação de pedras nobres e instalação perfeita de bancadas elegantes de quartzo, granito e mármore.',
    'services.countertops.b1': 'Superfícies de Quartzo, Granito e Mármore',
    'services.countertops.b2': 'Acabamento de Bordas e Junção Invisível',
    'services.countertops.b3': 'Recortes para Cubas e Impermeabilização',

    // Portfolio / Recent Projects
    'portfolio.badge': 'Galeria Interativa',
    'portfolio.title': 'Nossos Trabalhos Recentes',
    'portfolio.subtitle': 'Transformações de alto padrão em Pisos, Cozinhas, Armários e Pintura na Central Florida.',
    'portfolio.interiors': 'Interiores e Pintura',
    'portfolio.flooring': 'Pisos e Revestimentos',
    'portfolio.cabinets': 'Armários e Bancadas',
    'portfolio.dragHint': '← Arraste ou deslize para explorar projetos →',
    'portfolio.viewDetails': 'Ver Detalhes',
    'portfolio.comingSoon': 'Exibição de Projeto',

    // Testimonials
    'testimonials.badge': 'Empreiteiro Local Mais Bem Avaliado na Central Florida',
    'testimonials.title': 'Avaliações e Depoimentos de Clientes',
    'testimonials.subtitle': 'Veja por que proprietários de Orlando e Central Florida confiam na The Solution para transformar seus lares.',
    'testimonials.reviewGoogle': 'Avalie-nos no Google',

    // Service Area Map
    'map.badge': 'Região de Atendimento',
    'map.title': 'Área de Atendimento e Localização',
    'map.subtitle': 'Atendendo Kissimmee, Orlando e todas as comunidades da Central Florida.',
    'map.phone': 'Telefone e WhatsApp Direto',
    'map.hub': 'Centro Principal de Atendimento',
    'map.hubLocation': 'Kissimmee, FL e Região Metropolitana de Orlando',
    'map.hours': 'Horário de Funcionamento',
    'map.hoursVal': 'Segunda – Sábado: 8:00 AM – 6:00 PM',
    'map.safety': 'Verificação e Licenciamento',
    'map.safetyVal': 'Totalmente Licenciados e Segurados com Seguro Geral',
    'map.reviewGoogle': 'Deixe uma Avaliação 5 Estrelas no Google',
    'map.citiesTitle': 'Cidades e Regiões Atendidas:',

    // Contact Form
    'contact.title': 'Solicite um Orçamento Grátis',
    'contact.subtitle': 'Preencha o formulário abaixo e envie os detalhes do seu projeto direto para o nosso WhatsApp!',
    'contact.nameLabel': 'Nome Completo *',
    'contact.namePlaceholder': 'John Doe',
    'contact.emailLabel': 'E-mail *',
    'contact.emailPlaceholder': 'john@example.com',
    'contact.phoneLabel': 'Telefone / WhatsApp *',
    'contact.phonePlaceholder': '(407) 000-0000',
    'contact.messageLabel': 'Detalhes do Projeto / Mensagem *',
    'contact.messagePlaceholder': 'Conte-nos sobre seu projeto (ex: reforma de cozinha, tipo de piso, endereço, data desejada)...',
    'contact.sendBtn': 'Enviar Pedido pelo WhatsApp',
    'contact.submittedTitle': 'Abrindo WhatsApp...',
    'contact.submittedDesc': 'Seus dados foram formatados e enviados ao WhatsApp. Se não abrir automaticamente, clique abaixo.',
    'contact.openAgain': 'Abrir WhatsApp Novamente',

    // Customer Success Story
    'story.tag': 'CASAS REAIS, RESULTADOS REAIS',
    'story.title': 'Como Transformamos a Casa da Família Miller',
    'story.verified': 'História de Cliente Verificada',
    'story.quote': 'Queríamos uma renovação completa do andar principal: novos armários de cozinha, bancadas de quartzo e pisos de luxo em toda a casa. A equipe da The Solution tornou todo o processo sem estresse. Mantiveram o local limpo todos os dias, entregaram no prazo e a qualidade do acabamento nos impressionou demais. Nossa casa finalmente parece o lugar em que sempre sonhamos criar nossa família!',
    'story.author': 'Mark Miller',
    'story.location': 'Proprietário em Orlando, FL',
    'story.closing': 'Pronto para criar sua própria história de sucesso? Vamos dar vida à casa dos seus sonhos com mão de obra confiável e de alto padrão.',
    'story.cta': 'Comece Seu Projeto – Solicite um Orçamento Grátis',

    // Founder
    'founder.tag': 'CONHEÇA O PROPRIETÁRIO',
    'founder.title': 'Liderança Prática e Excelência em que Você Pode Confiar',
    'founder.badge': '10+ Anos de Excelência',
    'founder.p1': 'Na The Solution Remodeling & Construction, qualidade não é apenas uma promessa — é um compromisso pessoal. Como fundador e empreiteiro principal, eu supervisiono pessoalmente cada projeto, desde a consulta inicial até a vistoria final em Kissimmee, Orlando e Flórida Central.',
    'founder.p2': 'Minha filosofia é simples: construir com integridade, respeitar a visão do cliente e entregar resultados impecáveis no prazo e dentro do orçamento. Seja instalando armários sob medida, bancadas de quartzo, pisos de luxo ou transformando todo o interior, nossa equipe trata sua casa com a precisão e o cuidado que ela merece.',
    'founder.pillar1': 'Totalmente Licenciado e Segurado',
    'founder.pillar2': 'Supervisão de Projeto no Local',
    'founder.pillar3': 'Comunicação Direta',
    'founder.cta': 'Fale Diretamente com o Proprietário – Solicite um Orçamento Grátis',

    // Footer
    'footer.sub': 'Empreiteiro Geral • Central Florida e Região',
    'footer.licensed': 'Licenciados e Segurados',
    'footer.estimates': 'Orçamentos Grátis',
    'footer.accept': 'ACEITAMOS:',
    'footer.rights': '© 2026 The Solution Remodeling & Construction. Todos os Direitos Reservados.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('the_solution_lang') as Language;
    return (saved && ['en', 'es', 'pt'].includes(saved)) ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('the_solution_lang', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
