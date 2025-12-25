import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, Blocks, Smartphone, PenTool, GitBranch, Figma, Monitor } from 'lucide-react';

const Skills = () => {
    const technicalSkills = [
        { name: 'Full-Stack (MERN)', level: 95, icon: <Blocks size={24} />, color: 'text-blue-400' },
        { name: 'Node.js & Express', level: 90, icon: <Terminal size={24} />, color: 'text-green-400' },
        { name: 'Database Architecture', level: 88, icon: <Database size={24} />, color: 'text-yellow-400' },
        { name: 'React & Redux', level: 95, icon: <Smartphone size={24} />, color: 'text-cyan-400' },
        { name: 'API Security (JWT)', level: 85, icon: <Cpu size={24} />, color: 'text-red-400' },
        { name: 'Cloud Deployment', level: 80, icon: <Monitor size={24} />, color: 'text-purple-400' }
    ];

    const tools = [
        { name: 'Git & GitHub', icon: <GitBranch size={20} /> },
        { name: 'Docker & Kubernetes', icon: <Blocks size={20} /> },
        { name: 'Postman & Insomnia', icon: <Database size={20} /> },
        { name: 'AWS & Heroku', icon: <Terminal size={20} /> },
        { name: 'Redis & Caching', icon: <Cpu size={20} /> },
        { name: 'CI/CD Pipelines', icon: <Blocks size={20} /> }
    ];

    return (
        <div className="py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <header className="mb-20">
                    <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Core Competencies</h2>
                    <h1 className="text-4xl md:text-5xl font-bold">Technical Skillset</h1>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Main Skills */}
                    <div>
                        <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">1</span>
                            Core Technical Proficiencies
                        </h3>
                        <div className="space-y-8">
                            {technicalSkills.map((skill, idx) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-3">
                                            <span className={skill.color}>{skill.icon}</span>
                                            <span className="font-bold text-lg">{skill.name}</span>
                                        </div>
                                        <span className="text-secondary/40 font-medium">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className={`h-full rounded-full bg-gradient-to-r from-accent to-pink-400`}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Tools & Workflow */}
                    <div>
                        <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">2</span>
                            Tools & Workflow
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={tool.name}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="p-6 bg-dark-lighter border border-white/5 rounded-2xl flex items-center gap-4 group hover:border-accent/30 transition-all hover:bg-accent/5"
                                >
                                    <div className="text-secondary/40 group-hover:text-accent transition-colors">
                                        {tool.icon}
                                    </div>
                                    <span className="font-medium text-secondary/70 group-hover:text-white">{tool.name}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-12 p-8 rounded-3xl bg-accent/5 border border-accent/10">
                            <h4 className="font-bold mb-4 flex items-center gap-2">
                                <Database size={20} className="text-accent" />
                                Learning Path
                            </h4>
                            <p className="text-secondary/60 text-sm leading-relaxed italic">
                                "Currently deepening my expertise in Next.js 15, TypeScript, and AWS Cloud services to provide more comprehensive full-stack solutions."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skills;
