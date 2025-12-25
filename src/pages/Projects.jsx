import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
    const allProjects = [
        {
            id: 'teamsabadoorfx',
            name: 'TeamSabadoorFX',
            industry: 'Event & Concert Equipment',
            desc: 'A robust equipment rental platform featuring a massive inventory showcase, dynamic service sections, and high-impact visual layouts designed for the event industry.',
            features: ['Product showcase', 'Service sections', 'Equipment categories', 'High-impact visuals'],
            stack: ['React', 'Tailwind CSS', 'Vite'],
            color: 'bg-yellow-500/10',
            accent: 'text-yellow-500',
            image: '/sabadoor2.png',
            link: 'https://teamsabadoorfx.store',
            github: 'https://github.com/NaodOg/sabador-fx'
        },
        {
            id: 'ethiosabadoor',
            name: 'EthioSabadoor Security',
            industry: 'Security & Surveillance',
            desc: 'An authoritative corporate website for a security firm. Focuses on building trust through structured content, professional service listings, and detailed equipment specifications.',
            features: ['Service listings', 'Equipment gallery', 'Trust-based UI', 'Contact automation'],
            stack: ['React', 'Tailwind CSS', 'Framer Motion'],
            color: 'bg-blue-600/10',
            accent: 'text-blue-500',
            image: '/sabadoor1.png',
            link: 'https://ethiosabadoor.com/',
            github: 'https://github.com/NaodOg/Ethiosabadoor'
        },
        {
            id: 'afroheat',
            name: 'AfroHeat Fitness Center',
            industry: 'Women’s Fitness',
            desc: 'An empowering, high-energy platform for a women-only gym. Features program highlights, membership galleries, and a clear call-to-action focused user interface.',
            features: ['Fitness programs', 'Member gallery', 'Mobile-first design', 'Booking integration'],
            stack: ['React', 'Tailwind CSS', 'Context API'],
            color: 'bg-red-500/10',
            accent: 'text-red-500',
            image: '/Afroheat.png',
            link: 'https://www.afroheatfitness.com/'
        }
    ];

    return (
        <div className="py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <header className="mb-20 text-center max-w-3xl mx-auto">
                    <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Portfolio</h2>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Real Projects for Real Businesses</h1>
                    <p className="text-secondary/60 text-lg">
                        A selection of my recent works that demonstrate technical skill, business value, and attention to detail.
                    </p>
                </header>

                <div className="space-y-32">
                    {allProjects.map((project, idx) => (
                        <motion.section
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
                        >
                            {/* Image Side */}
                            <div className="flex-1 w-full order-1 lg:order-none">
                                <div className={`relative group rounded-3xl overflow-hidden aspect-video border border-white/10 ${project.color}`}>
                                    <img
                                        src={project.image}
                                        alt={project.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/10 transition-colors duration-500" />

                                    {/* Project Label */}
                                    <div className="absolute bottom-6 left-6 z-10 flex gap-2">
                                        <span className="px-4 py-2 bg-primary/80 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">CASE STUDY</span>
                                    </div>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="flex-1 space-y-8">
                                <div>
                                    <h3 className={`text-sm font-black uppercase tracking-widest mb-2 ${project.accent}`}>
                                        {project.industry}
                                    </h3>
                                    <h2 className="text-4xl font-bold mb-4">{project.name}</h2>
                                    <p className="text-secondary/70 text-lg leading-relaxed">
                                        {project.desc}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {project.features.map(feature => (
                                        <div key={feature} className="flex items-center gap-2 text-secondary/60 text-sm">
                                            <div className={`w-1.5 h-1.5 rounded-full ${project.accent.replace('text', 'bg')}`} />
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {project.stack.map(tech => (
                                        <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-secondary/40">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="pt-4 flex gap-6">
                                    <a
                                        href={project.link || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-white font-bold hover:text-accent transition-colors group"
                                    >
                                        Live Project <ExternalLink size={18} />
                                    </a>
                                    <a
                                        href={project.github || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-secondary/60 font-bold hover:text-white transition-colors"
                                    >
                                        View Code <Github size={18} />
                                    </a>
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="mt-40 p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-dark-lighter to-primary border border-white/5 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to build your next big project?</h2>
                        <p className="text-secondary/60 mb-10 max-w-xl mx-auto text-lg">
                            Let's collaborate to create a powerful digital presence for your business that converts visitors into customers.
                        </p>
                        <a href="#contact" className="inline-flex items-center gap-3 px-10 py-5 bg-accent hover:bg-accent-hover text-white rounded-2xl font-bold text-lg transition-all transform hover:scale-105">
                            Start a Conversation <ArrowRight size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
