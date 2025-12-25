import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
    return (
        <div className="py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Contact</h2>
                        <h1 className="text-4xl md:text-6xl font-bold mb-8 italic">Let's build <span className="not-italic text-accent">something great</span> together.</h1>
                        <p className="text-secondary/60 text-xl mx-auto mb-12">
                            Have a project in mind or just want to chat? I'm always open to discussing new ideas, opportunities, and digital challenges.
                        </p>

                        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 mb-16">
                            <div className="flex flex-col items-center gap-4 group">
                                <div className="w-16 h-16 rounded-2xl bg-dark-lighter border border-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                                    <Mail size={24} />
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-secondary/40 font-bold uppercase tracking-widest mb-1">Email Me</p>
                                    <p className="text-xl font-bold">Naodmasresha1@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex flex-col items-center gap-4 group">
                                <div className="w-16 h-16 rounded-2xl bg-dark-lighter border border-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                                    <MessageSquare size={24} />
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-secondary/40 font-bold uppercase tracking-widest mb-1">Chat on WhatsApp</p>
                                    <p className="text-xl font-bold">+251 947 892 090</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center">
                            <p className="text-sm font-bold uppercase tracking-widest text-secondary/40 mb-6">Follow My Work</p>
                            <div className="flex flex-wrap justify-center gap-4">
                                {[
                                    { icon: Github, label: 'GitHub', href: 'https://github.com/NaodOg' },
                                    { icon: Linkedin, label: 'LinkedIn', href: '#' }
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        className="flex items-center gap-3 px-6 py-3 bg-dark-lighter border border-white/5 rounded-xl hover:border-accent/50 transition-all font-bold"
                                    >
                                        <social.icon size={20} />
                                        {social.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
