import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold mb-4 uppercase">Naod<span className="text-accent underline decoration-2 underline-offset-4 ml-2">Masresha</span></h3>
                        <p className="text-secondary/60 max-w-md mb-6">
                            Engineering scalable full-stack applications and robust digital ecosystems. Committed to technical excellence and business-driven solutions.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Github, href: "https://github.com/NaodOg" },
                                { icon: Linkedin, href: "#" },
                                { icon: Twitter, href: "#" },
                                { icon: Mail, href: "mailto:Naodmasresha1@gmail.com" },
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    whileHover={{ y: -3, color: '#8b5cf6' }}
                                    className="w-10 h-10 rounded-lg bg-dark-lighter flex items-center justify-center text-secondary/70 transition-colors"
                                >
                                    <social.icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">Navigation</h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="text-secondary/60 hover:text-white transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">Services</h4>
                        <ul className="space-y-4">
                            {['Full-Stack Development', 'API & Database Design', 'Cloud Infrastructure', 'Security & Optimization'].map((item) => (
                                <li key={item} className="text-secondary/60">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary/40">
                    <p>© {new Date().getFullYear()} Naod Masresha. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
