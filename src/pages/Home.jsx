import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Shield, Zap, Heart } from 'lucide-react';


const Home = () => {
    const featuredProjects = [
        {
            id: 'teamsabadoorfx',
            name: 'TeamSabadoorFX',
            desc: 'Event & Concert Equipment Rental and Sales',
            stack: ['React', 'Tailwind CSS'],
            icon: Zap,
            iconClass: "text-yellow-400",
            color: 'from-yellow-400/20 to-orange-500/20',
            image: '/sabadoor2.png',
            link: 'https://teamsabadoorfx.store',
            github: 'https://github.com/NaodOg/sabador-fx'
        },
        {
            id: 'ethiosabadoor',
            name: 'EthioSabadoor Security',
            desc: 'Professional Security & Surveillance Solutions',
            stack: ['React', 'Framer Motion'],
            icon: Shield,
            iconClass: "text-blue-400",
            color: 'from-blue-400/20 to-indigo-500/20',
            image: '/sabadoor1.png',
            link: 'https://ethiosabadoor.com/',
            github: 'https://github.com/NaodOg/Ethiosabadoor'
        },
        {
            id: 'afroheat',
            name: 'AfroHeat Fitness',
            desc: 'Women-only Gym & Wellness Platform',
            stack: ['React', 'Tailwind', 'Motion'],
            icon: Heart,
            iconClass: "text-red-400",
            color: 'from-red-400/20 to-pink-500/20',
            image: '/Afroheat.png',
            link: 'https://www.afroheatfitness.com/'
        }
    ];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(196,181,253,0.08),transparent_50%)]" />
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            Available for new projects
                        </motion.div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            I Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-pink-300">Scalable Full-Stack</span> Solutions for Real Businesses
                        </h1>
                        <p className="text-xl text-secondary/60 mb-10 max-w-lg leading-relaxed">
                            Engineering high-performance web applications with robust backends and motion-driven UIs. I bridge the gap between complex business logic and exceptional user experiences.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#projects"
                                className="px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold transition-all transform hover:-translate-y-1 flex items-center gap-2"
                            >
                                View Projects <ArrowRight size={20} />
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all transform hover:-translate-y-1"
                            >
                                Contact Me
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="hidden lg:block relative"
                    >
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            {/* Abstract decorative elements */}
                            <div className="absolute inset-0 bg-accent/20 rounded-full blur-[100px] animate-pulse" />
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl" />

                            {/* Main Visual Card */}
                            <div className="relative z-10 w-full h-full border border-white/10 rounded-3xl bg-dark-lighter/50 backdrop-blur-xl p-8 shadow-2xl overflow-hidden group">
                                <div className="flex gap-2 mb-8">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-4 w-1/3 bg-white/10 rounded-full" />
                                    <div className="h-10 w-full bg-accent/10 rounded-xl border border-accent/20" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-24 bg-white/5 rounded-xl border border-white/10" />
                                        <div className="h-24 bg-white/5 rounded-xl border border-white/10" />
                                    </div>
                                    <div className="h-32 bg-white/5 rounded-xl border border-white/10" />
                                </div>
                                {/* Floating tags */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-1/2 -right-4 px-4 py-2 bg-accent rounded-full text-xs font-bold shadow-xl"
                                >
                                    React JS
                                </motion.div>
                                <motion.div
                                    animate={{ y: [0, 10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-1/4 -left-4 px-4 py-2 bg-dark-lighter border border-white/10 rounded-full text-xs font-bold shadow-xl"
                                >
                                    Framer Motion
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Projects Preview */}
            <section className="py-24 bg-dark">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                        <div>
                            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Portfolio</h2>
                            <h3 className="text-4xl md:text-5xl font-bold">Real-world Solutions</h3>
                        </div>
                        <a href="#projects" className="text-accent flex items-center gap-2 hover:gap-3 transition-all font-bold">
                            View all work <ExternalLink size={20} />
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredProjects.map((project, idx) => (
                            <motion.a
                                key={project.id}
                                href={project.link || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="group relative bg-dark-lighter border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 block"
                            >
                                <div className={`h-64 relative overflow-hidden`}>
                                    <img
                                        src={project.image}
                                        alt={project.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/10 transition-colors" />
                                    <div className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-dark/80 backdrop-blur-md flex items-center justify-center ${project.iconClass} border border-white/10 z-10`}>
                                        <project.icon size={20} />
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="flex gap-2 mb-4">
                                        {project.stack.map(s => (
                                            <span key={s} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/5 rounded-md text-secondary/50">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                    <h4 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{project.name}</h4>
                                    <p className="text-secondary/60 text-sm leading-relaxed">{project.desc}</p>
                                </div>
                                <div className="absolute bottom-4 right-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all">
                                    <ArrowRight className="text-accent" />
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Quote */}
            <section className="py-24 relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-medium leading-tight text-secondary/80 italic"
                    >
                        "Good design is not just what it looks like and feels like. Design is <span className="text-white font-bold not-italic">how it works</span> for your bottom line."
                    </motion.div>
                    <div className="mt-8 flex items-center justify-center gap-4">
                        <div className="w-12 h-[1px] bg-accent" />
                        <span className="font-bold tracking-widest uppercase text-sm text-accent">Business Focused Approach</span>
                        <div className="w-12 h-[1px] bg-accent" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
