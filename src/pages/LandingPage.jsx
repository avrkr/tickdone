import { motion } from 'framer-motion';
import { CheckCircle, Mic, Bell, MapPin, Shield, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

const LandingPage = () => {
    const features = [
        {
            icon: <Zap className="text-amber-500" />,
            title: "Smart Task Management",
            description: "Organize your workflow with priority-based task tracking and real-time status updates."
        },
        {
            icon: <Mic className="text-primary-500" />,
            title: "Voice Commands",
            description: "Add tasks effortlessly using our smart voice-to-text integration. Just speak, we'll listen."
        },
        {
            icon: <Bell className="text-rose-500" />,
            title: "Intelligent Notifications",
            description: "Never miss a deadline. Get browser notifications for upcoming and overdue tasks."
        },
        {
            icon: <MapPin className="text-accent-500" />,
            title: "Location Context",
            description: "Attach location data to your tasks to remember where things need to be done."
        },
        {
            icon: <Shield className="text-emerald-500" />,
            title: "Secure & Private",
            description: "Your data is encrypted and protected with industry-standard JWT authentication."
        },
        {
            icon: <Zap className="text-indigo-500" />,
            title: "Lightning Fast",
            description: "A high-performance interface designed for productivity without the lag."
        }
    ];

    return (
        <div className="bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <img src={logo} alt="TickDone Logo" className="w-20 h-20 mx-auto mb-8" />
                            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
                                Done is better than <span className="text-primary-600">Perfect.</span>
                            </h1>
                            <p className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                                TickDone is the modern task management platform that uses voice, location, and smart notifications to help you stay productive.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                                <Link to="/signup" className="btn btn-primary px-8 py-4 text-lg w-full sm:w-auto flex items-center justify-center space-x-2">
                                    <span>Get Started for Free</span>
                                    <ArrowRight size={20} />
                                </Link>
                                <Link to="/login" className="btn btn-outline px-8 py-4 text-lg w-full sm:w-auto">
                                    Login to Account
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Decorative background blur */}
                <div className="absolute top-0 -z-10 left-1/2 -translate-x-1/2 w-full max-w-4xl opacity-10 dark:opacity-20">
                    <div className="w-full aspect-square bg-primary-400 blur-[120px] rounded-full" />
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Built for modern productivity</h2>
                        <p className="mt-4 text-slate-600 dark:text-slate-400">Everything you need to manage your day, powered by AI and smart features.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors"
                            >
                                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary-600 dark:bg-primary-700 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to reclaim your time?</h2>
                            <p className="text-primary-100 text-lg mb-10 max-w-xl mx-auto">
                                Join thousands of users who are already using TickDone to manage their tasks effectively.
                            </p>
                            <Link to="/signup" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 transition-colors">
                                Create Account Now
                            </Link>
                        </div>

                        {/* Abstract background shapes */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-2 mb-4 md:mb-0">
                        <img src={logo} alt="TickDone" className="w-6 h-6" />
                        <span className="text-slate-900 dark:text-white font-bold">TickDone</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">© 2025 TickDone. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
