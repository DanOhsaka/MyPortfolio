/**
 * Project case study data.
 * Order matches the Featured Projects carousel and drives the "Next project" link.
 */

'use strict';

window.PROJECTS = [
    {
        slug: 'signbridge',
        title: 'SignBridge',
        category: 'Capstone · AI / Accessibility',
        year: '2026',
        timeline: 'Completed December 2026',
        tagline: 'Real-time sign language to text, right in the browser.',
        image: 'images/SignBridge.png',
        imageAlt: 'SignBridge live translate screen with camera panel and live transcript',
        links: {
            live: 'https://signbridge-lilac-zeta.vercel.app/',
            github: 'https://github.com/DanOhsaka/sign-bridge'
        },
        tech: ['JavaScript', 'HTML/CSS', 'MediaPipe', 'Python', 'Keras (LSTM)', 'Node.js/Express', 'MongoDB', 'Vercel'],
        about: 'SignBridge is my capstone project: a live sign language translator that turns signing into text in real time using the webcam, MediaPipe hand tracking, and a Keras LSTM model. It is designed as a learning companion, so students can practice signing, watch the machine read their hands, and learn to communicate with Deaf and hard-of-hearing people.',
        features: [
            'Real-time sign-to-text translation from your webcam',
            'MediaPipe 21-point hand tracking with a live landmark overlay',
            'Keras LSTM model that recognizes signs from hand movement',
            'Live transcript with confidence-coded words, copy, download, and read-aloud',
            'Practice arena for the 26 ASL letters with spaced review',
            'Learn library of common signs with notes on Deaf etiquette'
        ]
    },
    {
        slug: 'tailor',
        title: 'tAIlor',
        category: 'Human-Computer Interaction · AI',
        year: '2026',
        timeline: 'August – December 2026',
        tagline: 'Effortless daily outfits, tailored to your closet.',
        image: 'images/tAIlor.png',
        imageAlt: 'tAIlor sign-in screen with quick sign-in profiles',
        links: {
            live: 'https://tailor-cxl1.onrender.com/',
            github: 'https://github.com/areebasa02/tAIlor'
        },
        tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Python', 'Qwen2.5-VL'],
        about: 'tAIlor is an AI wardrobe assistant built for a Human-Computer Interaction course. It recommends effortless daily outfits from the clothes you already own, with an interface designed around comfort, clarity, and personal style.',
        features: [
            'AI stylist that recommends daily outfits from your own wardrobe',
            'Photo wardrobe scanner powered by the Qwen2.5-VL vision model',
            'Scanned items auto-filled with category, color, material, and care instructions',
            'Digital closet organized into tops, bottoms, shoes, outerwear, and accessories',
            'Light and dark themes with quick sign-in profiles',
            'Node server that connects the app to a GPU-hosted AI model'
        ]
    },
    {
        slug: 'bayoucare',
        title: 'BayouCare',
        category: 'Hackathon · HealthTech',
        year: '2026',
        timeline: 'Completed September 2026 · Nexus DevDays Louisiana 2026 (Solo)',
        tagline: 'Cancer care navigation for Louisiana patients and caregivers.',
        image: 'images/BayouCare.png',
        imageAlt: 'BayouCare web app screenshot',
        links: {
            live: 'https://bayoucare-cancer-care-in-louisiana.vercel.app/',
            github: 'https://github.com/DanOhsaka/bayoucare'
        },
        tech: ['TypeScript', 'HTML', 'JavaScript', 'CSS', 'Python'],
        about: 'BayouCare is an AI-powered cancer care navigation platform for Louisiana patients and caregivers, built solo for Nexus DevDays Louisiana 2026. It guides users from screening through treatment and survivorship with plain-language tools, care planning, and rural-first access features.',
        features: [
            'AI-powered guidance from screening through treatment and survivorship',
            'Plain-language tools that make each care step easy to understand',
            'Care planning for patients and caregivers',
            'Rural-first access features for Louisiana communities',
            'Designed and built solo for Nexus DevDays Louisiana 2026'
        ]
    },
    {
        slug: 'hydrogauge',
        title: 'HydroGauge',
        category: 'IoT Security · Externship',
        year: '2026',
        timeline: 'Completed May 2026 via Externship',
        tagline: "Real-time security monitoring for a hotel's IoT water system.",
        image: 'images/HydroGauge.png',
        imageAlt: 'HydroGauge security dashboard screenshot',
        links: {
            github: 'https://github.com/DanOhsaka/Hydroguage-Security',
            linkedin: 'https://www.linkedin.com/in/chukwuebuka-umeh-5b1932336/details/projects/'
        },
        tech: ['Python', 'MQTT (Mosquitto)', 'HTML/CSS/JavaScript', 'WebSockets', 'scikit-learn', 'Pytest', 'GitHub Actions'],
        about: "HydroGauge is a real-time IoT water security pipeline that monitors MQTT sensor traffic, detects anomalies, and blocks malicious activity for a hotel's water system. It demonstrates secure telemetry and incident monitoring end to end.",
        features: [
            'Monitors MQTT sensor traffic in real time',
            'Anomaly detection on sensor telemetry with scikit-learn',
            'Blocks malicious activity on the water system',
            'Live dashboards streamed over WebSockets',
            'Attack simulation and searchable log history',
            'AI assistant (Argus) for incident monitoring'
        ]
    },
    {
        slug: 'pridepath',
        title: 'PridePath',
        category: 'AI · EdTech',
        year: '2026',
        timeline: 'Completed May 2026',
        tagline: 'Turn your notes into a quiz game.',
        image: 'images/pridepath.png',
        imageAlt: 'PridePath web app screenshot',
        links: {
            live: 'https://pridepath.vercel.app/',
            github: 'https://github.com/DanOhsaka/LionHacks'
        },
        tech: ['Tailwind CSS', 'React/Next.js', 'TypeScript', 'Radix UI', 'Supabase', 'Zustand'],
        about: 'PridePath is an AI-assisted learning platform where students upload study materials, get structured checkpoints, and practice through game-like learning modes. It combines progress tracking, analytics, achievements, and wellness tools to make learning more engaging and personalized.',
        features: [
            'Upload study materials and get structured checkpoints',
            'Practice through game-like learning modes',
            'Progress tracking and learning analytics',
            'Achievements that keep students motivated',
            'Wellness tools built into the study experience'
        ]
    },
    {
        slug: 'caffeinated-lions',
        title: 'Caffeinated Lions',
        category: 'Full-Stack · Web App',
        year: '2026',
        timeline: 'Completed May 2026',
        tagline: 'Order ahead and skip the line at Caffeinated Lions.',
        image: 'images/CaffLions.png',
        imageAlt: 'Caffeinated Lions menu screenshot',
        links: {
            live: 'https://cmps383-2026-sp-p03-g04.azurewebsites.net/',
            github: 'https://github.com/Southeastern-Louisiana-University/cmps383-2026-sp-p03-cmps383-2026-sp-p03-g04'
        },
        tech: ['TypeScript', 'C#', 'JavaScript', 'HTML/CSS'],
        about: 'A cafe web application for Caffeinated Lions that lets customers browse the menu, view daily specials, place mobile orders ahead, and reserve seats to skip the line.',
        features: [
            'Browse the full cafe menu',
            'See the daily specials',
            'Place mobile orders ahead of time',
            'Reserve seats to skip the line'
        ]
    },
    {
        slug: 'atmowise',
        title: 'AtmoWise',
        category: 'AI · Weather & Health',
        year: '2025',
        timeline: 'Completed October 2025',
        tagline: 'Hyperlocal weather and air quality, personalized to your health.',
        image: 'images/Atmowise.png',
        imageAlt: 'AtmoWise weather app screenshot',
        links: {
            live: 'https://atmowise.vercel.app/'
        },
        tech: ['Supabase', 'TypeScript', 'Next.js', 'Tailwind'],
        about: 'A smart weather application with AI-powered forecasting and air quality tracking. It provides hyperlocal weather predictions and personalized health recommendations based on user preferences and health data.',
        features: [
            'AI-powered weather forecasting',
            'Air quality tracking',
            'Hyperlocal weather predictions',
            'Personalized health recommendations based on your preferences and health data'
        ]
    },
    {
        slug: 'king-tut',
        title: 'King Tut AR Lens',
        category: 'Augmented Reality · Snap Externship',
        year: '2025',
        timeline: 'Completed September 2025',
        tagline: 'Step into Ancient Egypt with a Snapchat AR selfie lens.',
        image: 'images/KingTut.png',
        imageAlt: 'King Tut AR Lens screenshot',
        links: {
            live: 'https://lens.snap.com/experience/c542a7c9-686d-4c0d-8f28-a04fcd2ca831',
            liveLabel: 'Try the lens',
            linkedin: 'https://www.linkedin.com/posts/chukwuebuka-umeh-5b1932336_augmentedreality-externship-snapar-activity-7369401296442830850-LRnh?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFR_z9UBxBPhgJjL8Wb7J6QmU8i7Qqsq0v4'
        },
        tech: ['JavaScript', 'TWEEN.js', 'Augmented Reality (AR)', 'UX/UI Design', 'UID/UED', 'Face Tracking'],
        about: "An interactive Snapchat AR selfie lens built in Snap AR Lens Studio, inspired by a childhood fascination with Ancient Egypt. The lens overlays King Tutankhamen's iconic golden bust and a hieroglyphics background onto user selfies, blending cultural storytelling with modern augmented reality.",
        features: [
            "Overlays King Tutankhamen's golden bust on your selfie with face tracking",
            'Hieroglyphics background that sets an Ancient Egypt scene',
            'Smooth animations built with TWEEN.js',
            'Built in Snap AR Lens Studio and published on Snapchat'
        ]
    },
    {
        slug: 'pulseai',
        title: 'PulseAI',
        category: 'AI · Chatbot',
        year: '2025',
        timeline: 'Completed August 2025',
        tagline: 'A real-time AI chat assistant powered by GPT.',
        image: 'images/PulseAI.png',
        imageAlt: 'PulseAI chatbot screenshot',
        links: {
            live: 'https://huggingface.co/spaces/DanOhsaka/pulse-ai-assistant',
            liveLabel: 'Live demo',
            github: 'https://github.com/DanOhsaka/pulse-ai-assistant'
        },
        tech: ['HTML/CSS', 'Python', 'JavaScript', 'Gradio UI', 'OpenRouter API'],
        about: "An AI chatbot web application featuring real-time conversations, chat history management, and session-based interaction using OpenRouter's GPT API.",
        features: [
            "Real-time conversations with a GPT model through OpenRouter's API",
            'Chat history management',
            'Session-based interaction',
            'Gradio interface hosted on Hugging Face Spaces'
        ]
    },
    {
        slug: 'maintenance-radar',
        title: 'MaintenanceRadar',
        category: 'Full-Stack · Automotive',
        year: '2025',
        timeline: 'Completed May 2025',
        tagline: "Track and schedule your car's maintenance in one place.",
        image: 'images/MaintenanceRadar.png',
        imageAlt: 'MaintenanceRadar app screenshot',
        links: {
            github: 'https://github.com/DanOhsaka/Maintenance-Radar',
            linkedin: 'https://www.linkedin.com/in/chukwuebuka-umeh-5b1932336/details/projects/'
        },
        tech: ['React', 'TypeScript', 'C#', '.NET', 'Mantine UI'],
        about: "A web application for car maintenance tracking and scheduling. It gives users a comprehensive view of their vehicle's health and maintenance history, helping ensure consistent and reliable vehicle care.",
        features: [
            'Track every maintenance task for your car',
            'Schedule upcoming service',
            "A comprehensive view of your vehicle's health",
            'Full maintenance history in one place'
        ]
    },
    {
        slug: 'ewa',
        title: 'EWA',
        category: 'Frontend · E-commerce',
        year: '2025',
        timeline: 'Completed December 2025',
        tagline: 'A clean, mobile-friendly storefront for haircare.',
        image: 'images/EWA.png',
        imageAlt: 'EWA haircare website screenshot',
        links: {
            live: 'https://ewa-umber.vercel.app/',
            github: 'https://github.com/DanOhsaka/Ewa'
        },
        tech: ['JavaScript', 'TypeScript', 'HTML/CSS', 'UX/UI Design'],
        about: 'A haircare website built with modern frontend technologies, focusing on clean UI design, mobile responsiveness, and structured content. It presents products clearly and offers an intuitive ordering process to improve user experience and site usability.',
        features: [
            'Clean UI design with well-structured content',
            'Fully responsive layout for mobile',
            'Clear product presentation',
            'Intuitive ordering process'
        ]
    }
];
