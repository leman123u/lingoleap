<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LanguageWeb - AI Communications</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Montserrat:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">tailwind.config = {darkMode: "class", theme: {extend: {colors: {"inverse-primary": "#a73a00", "on-surface": "#e5e2e1", "on-primary-container": "#521800", "surface-container-low": "#1c1b1b", "surface-variant": "#353534", background: "#131313", "on-tertiary-fixed-variant": "#474746", "primary-container": "#ff5c00", "surface-container-highest": "#353534", surface: "#131313", "secondary-fixed-dim": "#c8c6c5", "on-error-container": "#ffdad6", "on-secondary-fixed": "#1c1b1b", "secondary-container": "#474746", "on-primary": "#5a1b00", "secondary-fixed": "#e5e2e1", "on-secondary-fixed-variant": "#474746", "inverse-surface": "#e5e2e1", "on-secondary-container": "#b7b5b4", "error-container": "#93000a", outline: "#ab897d", primary: "#ffb59a", secondary: "#c8c6c5", "surface-container-high": "#2a2a2a", "on-background": "#e5e2e1", "on-primary-fixed-variant": "#802a00", "surface-dim": "#131313", "on-surface-variant": "#e4beb1", "on-tertiary": "#303030", "primary-fixed-dim": "#ffb59a", "on-tertiary-fixed": "#1b1c1c", "on-secondary": "#313030", "surface-container": "#201f1f", "tertiary-container": "#949292", error: "#ffb4ab", "surface-bright": "#3a3939", "primary-fixed": "#ffdbce", "surface-container-lowest": "#0e0e0e", tertiary: "#c8c6c5", "on-tertiary-container": "#2b2b2b", "on-primary-fixed": "#370e00", "inverse-on-surface": "#313030", "tertiary-fixed-dim": "#c8c6c5", "outline-variant": "#5b4137", "tertiary-fixed": "#e4e2e1", "on-error": "#690005", "surface-tint": "#ffb59a"}, borderRadius: {DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px"}, spacing: {"container-max": "1280px", "margin-mobile": "20px", "margin-desktop": "64px", gutter: "24px", unit: "8px"}, fontFamily: {"headline-md": ["Montserrat"], "body-lg": ["Inter"], "headline-lg": ["Montserrat"], "headline-lg-mobile": ["Montserrat"], "label-bold": ["Inter"], "headline-xl": ["Montserrat"], "body-md": ["Inter"], headline: ["Montserrat"], display: ["Montserrat"], body: ["Inter"], label: ["Inter"]}, fontSize: {"headline-md": ["32px", {lineHeight: "1.3", letterSpacing: "-0.02em", fontWeight: "600"}], "body-lg": ["18px", {lineHeight: "1.6", letterSpacing: "0em", fontWeight: "400"}], "headline-lg": ["48px", {lineHeight: "1.2", letterSpacing: "-0.03em", fontWeight: "700"}], "headline-lg-mobile": ["32px", {lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700"}], "label-bold": ["14px", {lineHeight: "1.0", letterSpacing: "0.05em", fontWeight: "600"}], "headline-xl": ["72px", {lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "700"}], "body-md": ["16px", {lineHeight: "1.6", letterSpacing: "0em", fontWeight: "400"}]}}}};</script>
<style>
        body {
            background-color: #0B0B0B;
            color: #e5e2e1;
        }
        
        .hero-glow {
            position: absolute;
            width: 150vw;
            height: 150vw;
            background: radial-gradient(circle, rgba(255, 92, 0, 0.15) 0%, rgba(11, 11, 11, 0) 70%);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: -1;
            pointer-events: none;
        }

        .curved-border {
            position: absolute;
            width: 200%;
            height: 100vh;
            border: 2px solid rgba(255, 92, 0, 0.4);
            border-radius: 50%;
            top: 20%;
            left: -50%;
            z-index: 0;
            box-shadow: 0 0 40px rgba(255, 92, 0, 0.2);
            pointer-events: none;
        }

        .card-glow {
            transition: all 0.3s ease;
        }
        .card-glow:hover {
            box-shadow: 0 0 20px rgba(255, 92, 0, 0.2);
            border-color: rgba(255, 92, 0, 0.5);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="antialiased overflow-x-hidden relative flex flex-col min-h-screen">
<!-- TopAppBar -->
<header class="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-outline-variant/10 flex justify-between items-center px-margin-mobile h-16 w-full">
<button class="text-primary hover:text-primary transition-colors duration-300">
<span class="material-symbols-outlined">menu</span>
</button>
<div class="font-headline-md text-headline-md-mobile font-bold tracking-tight text-on-surface">
            LanguageWeb
        </div>
<button class="font-label-bold text-label-bold text-on-surface hover:text-primary transition-colors duration-300 px-4 py-2 bg-primary-container text-on-primary-container rounded-full hover:shadow-[0_0_20px_rgba(255,92,0,0.2)]">
            Get started
        </button>
</header>
<!-- Main Content -->
<main class="flex-grow pt-24 relative z-10 flex flex-col gap-[80px]">
<!-- Hero Section -->
<section class="relative min-h-[707px] flex flex-col items-center justify-center px-margin-mobile text-center overflow-hidden">
<div class="hero-glow"></div>
<div class="curved-border"></div>
<div class="z-10 flex flex-col items-center gap-6 max-w-3xl mx-auto">
<span class="px-4 py-1.5 rounded-full bg-primary-container/15 text-primary-container font-label-bold text-label-bold border border-primary-container/30 uppercase tracking-widest backdrop-blur-sm">
                    Innovative AI Solutions
                </span>
<h1 class="font-headline-xl text-[40px] md:text-headline-xl font-bold tracking-tight text-on-surface leading-tight">
                    Empowering Your<br/>Communications With<br/>AI Technology
                </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto">
                    Our innovative AI technology transforms how you connect by analyzing vast data sets in real-time.
                </p>
<div class="mt-8">
<button class="bg-[#FF5C00] text-white font-label-bold text-label-bold px-8 py-4 rounded-full hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.3),_0_0_20px_rgba(255,92,0,0.3)] transition-all duration-300">
                        Explore Solutions
                    </button>
</div>
</div>
</section>
<!-- Solutions Section -->
<section class="px-margin-mobile max-w-container-max mx-auto w-full z-10 pb-24">
<div class="flex flex-col gap-12">
<div class="text-left md:text-center">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface">Our Solutions</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-2">Intelligent tools for modern momentum.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Card 1 -->
<div class="card-glow bg-[#1A1A1A] rounded-xl p-8 border border-white/5 relative overflow-hidden group">
<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-container to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
<span class="material-symbols-outlined text-primary-container text-4xl mb-6">psychology</span>
<h3 class="font-headline-md text-[24px] font-bold text-on-surface mb-3">Language Processing</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Advanced NLP models that understand context, nuance, and intent with unprecedented accuracy.</p>
</div>
<!-- Card 2 -->
<div class="card-glow bg-[#1A1A1A] rounded-xl p-8 border border-white/5 relative overflow-hidden group">
<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-container to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
<span class="material-symbols-outlined text-primary-container text-4xl mb-6">analytics</span>
<h3 class="font-headline-md text-[24px] font-bold text-on-surface mb-3">Real-time Analysis</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Instantaneous processing of communication streams to provide actionable insights on the fly.</p>
</div>
<!-- Card 3 -->
<div class="card-glow bg-[#1A1A1A] rounded-xl p-8 border border-white/5 relative overflow-hidden group">
<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-container to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
<span class="material-symbols-outlined text-primary-container text-4xl mb-6">insights</span>
<h3 class="font-headline-md text-[24px] font-bold text-on-surface mb-3">Data Strategy</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Strategic alignment of AI tools to optimize your overarching communication architecture.</p>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-background w-full py-12 border-t border-outline-variant/20 z-10 relative">
<div class="max-w-container-max mx-auto px-margin-mobile flex flex-col md:flex-row justify-between items-center gap-gutter">
<div class="font-headline-md text-on-surface">
                © 2024 LanguageWeb AI. Intelligent Momentum.
            </div>
<div class="flex flex-wrap justify-center gap-6">
<a class="font-label-bold text-label-bold text-secondary hover:text-primary-fixed-dim transition-colors opacity-100 hover:opacity-80" href="#">Privacy Policy</a>
<a class="font-label-bold text-label-bold text-secondary hover:text-primary-fixed-dim transition-colors opacity-100 hover:opacity-80" href="#">Terms of Service</a>
<a class="font-label-bold text-label-bold text-secondary hover:text-primary-fixed-dim transition-colors opacity-100 hover:opacity-80" href="#">Twitter</a>
<a class="font-label-bold text-label-bold text-secondary hover:text-primary-fixed-dim transition-colors opacity-100 hover:opacity-80" href="#">LinkedIn</a>
</div>
</div>
</footer>
</body></html>