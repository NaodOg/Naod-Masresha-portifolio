import { motion } from 'framer-motion';
import { Layout, Palette, Briefcase, ChevronRight } from 'lucide-react';

const About = () => {
    const services = [
        {
            title: 'Full-Stack Development',
            desc: 'Seamlessly integrating powerful backends with responsive frontends for complete digital products.',
            icon: <Layout className="text-accent" size={32} />
        },
        {
            title: 'API & Database Design',
            desc: 'Architecting scalable SQL/NoSQL databases and secure RESTful/GraphQL APIs.',
            icon: <Palette className="text-secondary" size={32} />
        },
        {
            title: 'Cloud & Infrastructure',
            desc: 'Deploying robust systems on AWS/Azure with Docker and CI/CD automation.',
            icon: <Briefcase className="text-accent" size={32} />
        }
    ];

    return (
        <div className="py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                {/* Intro */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">About Me</h2>
                        <h3 className="text-4xl md:text-5xl font-bold mb-8">Architecting end-to-end digital ecosystems.</h3>
                        <div className="space-y-6 text-secondary/70 text-lg leading-relaxed">
                            <p>
                                I am a Full-Stack Developer dedicated to building high-performance, secure, and scalable web applications for real-world businesses. I don't just build pixels; I architect the entire system.
                            </p>
                            <p>
                                My expertise spans the entire development lifecycle, from designing intuitive user interfaces in React to architecting efficient database schemas and secure server-side logic in Django.
                            </p>
                            <p>
                                I believe that a great product is the result of technical excellence and a deep understanding of business goals. I focus on delivering code that is maintainable, scalable, and impactful.
                            </p>
                        </div>
                        <div className="mt-10 flex gap-12">
                            <div>
                                <div className="text-4xl font-bold text-white mb-1">6+</div>
                                <div className="text-sm text-accent font-bold uppercase tracking-wider">Projects Completed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-white mb-1">1+</div>
                                <div className="text-sm text-accent font-bold uppercase tracking-wider">Years Experience</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-dark-lighter border border-white/10 relative">
                            {/* Placeholder for professional photo */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent z-10" />
                            <div className="absolute bottom-8 left-8 z-20">
                                <div className="text-2xl font-bold">Based in Addis Ababa</div>
                                <div className="text-secondary/60">Working Remotely Worldwide</div>
                            </div>
                            <div className="w-full h-full bg-accent/5 flex items-center justify-center">
                                <Briefcase size={80} className="text-accent/20" />
                            </div>
                        </div>
                        {/* Decorative blob */}
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -z-10" />
                    </motion.div>
                </div>

                {/* What I Do */}
                <div>
                    <div className="text-center mb-16">
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">What I Do</h3>
                        <p className="text-secondary/60 max-w-2xl mx-auto">Focused on delivering high-quality digital products that meet business objectives and exceed expectations.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-2xl bg-dark-lighter border border-white/5 hover:border-accent/50 transition-all group"
                            >
                                <div className="mb-6 p-4 bg-primary rounded-xl inline-block group-hover:bg-accent/10 transition-colors">
                                    {service.icon}
                                </div>
                                <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                                <p className="text-secondary/60 leading-relaxed mb-6">
                                    {service.desc}
                                </p>
                                <div className="flex items-center gap-2 text-sm font-bold text-accent">
                                    LEARN MORE <ChevronRight size={16} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
