import React, { useState, useEffect } from 'react';
import emailjs from "emailjs-com";
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Palette, Database, ChevronDown, Send, Code2, Globe, Cpu, Sparkles, Zap, Layers, Briefcase, GraduationCap, TrendingUp, Award, MapPin } from 'lucide-react';
import profilepic from "../assets/profilepic.png";
import parkbaycover from "../assets/parkbaycover.jpeg";
import Autohirecover from "../assets/Autohirecover.jpeg";
import mixifycover from "../assets/mixifycover.png";
import skycastcover from "../assets/skycastcover.png";
import corehrcover from "../assets/corehrcover.jpeg";
import portfoliocover from "../assets/portfoliocover.png";
import mixifycover2 from "../assets/mixifycover2.png";
import habbitflowcover from "../assets/habbitflowcover.jpeg";
import projectocover from "../assets/projectocover.png";


export default function Portfolio() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [activeTab, setActiveTab] = useState('all');
    const [hoveredSkill, setHoveredSkill] = useState(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const skills = [
        { name: 'React', level: 95, icon: '⚛️' },
        { name: 'Node.js', level: 90, icon: '🟢' },
        { name: 'MongoDB', level: 85, icon: '🍃' },
        { name: 'UI/UX Design', level: 92, icon: '🎨' },
        { name: 'Tailwind CSS', level: 95, icon: '💨' },
        { name: 'Data Analysis', level: 88, icon: '📊' }
    ];

    const projects = [
        {
            title: 'ParkBay - Smart Parking Mangement System',
            desc: 'Full-stack MERN application with payment integration',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
            gradient: 'from-purple-600 to-blue-600',
            repo: "https://github.com/Amiz001/parking-management-system.git",
            image: parkbaycover,
        },
        {
            title: 'Portfolio Website',
            desc: 'Full-stack React & Tailwind portfolio showcasing my projects and skills',
            tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
            gradient: 'from-blue-600 to-cyan-600',
            repo: "https://github.com/ksandamil/Portfolio.git",
            image: portfoliocover,
        },
        {
            title: 'CoreHr - Online Employee Management System',
            desc: 'Web application developed using Java Servlets and Bootstrap to manage employee records, roles, and performance, featuring a responsive dashboard with full CRUD functionality.',
            tags: ['Java servlet', 'Bootstrap(Framework)', 'JavaScript'],
            gradient: 'from-purple-600 to-pink-600',
            repo: "https://github.com/Amiz001/Employee-Management-System.git",
            image: corehrcover,
        },
        {
            title: 'MIXify - Virtual Karoke platform ',
            desc: 'UI/UX design concept for a virtual karaoke platform, created in Figma, showcasing interactive features, intuitive navigation, and modern visuals for a seamless user experience.',
            tags: ['Figma', 'UI/UX Design', 'Prototyping'],
            gradient: 'from-purple-600 to-blue-600',
            repo: "https://github.com/ksandamil/MIXify.git",
            image: mixifycover2,
        },
        {
            title: 'SkyCast - Weather Forecasting App',
            desc: 'React app fetching real-time weather data with OpenWeatherMap API.',
            tags: ['JavaScript', 'weather API'],
            gradient: 'from-purple-600 to-blue-600',
            repo: "https://github.com/ksandamil/Weather-App.git",
            image: skycastcover,
        },
        {
            title: 'AutoHire - Vehicle Rental System',
            desc: 'Web application developed using PHP and MySQL to manage vehicle rentals, customer bookings, and inventory, featuring a user-friendly interface and secure data management.',
            tags: ['JavScript', 'PHP', 'MySQL'],
            gradient: 'from-purple-600 to-pink-600',
            repo: "https://github.com/Amiz001/Vehicle-Rental-System.git",
            image: Autohirecover,
        },
        {
            title: 'HabbitFlow - Personal wellness and habit tracking mobile application',
            desc: 'HabitFlow is a Kotlin-based wellness app for habit tracking and mood monitoring with local storage.',
            tags: ['Kotlin'],
            gradient: 'from-purple-600 to-pink-600',
            repo: "https://github.com/ksandamil/HabbitFlow-Android-App.git",
            image: habbitflowcover,
        },
        {
            title: 'Projecto - Task management mobile application',
            desc: 'Projecto is a task management mobile application created in Android Studio meant to assist individual and collaborative efforts to achieve daily goals.',
            tags: ['Kotlin'],
            gradient: 'from-purple-600 to-pink-600',
            repo: "https://github.com/ksandamil/Projecto-Task-management-mobile-application.git",
            image: projectocover,
        },


    ];


    const expertise = [
        {
            icon: <Code size={22} />,
            title: "Full Stack Development",
            desc: "Expert in MERN stack, building scalable web applications with clean architecture"
        },
        {
            icon: <Palette size={22} />,
            title: "UI/UX Design",
            desc: "Creating intuitive interfaces with focus on user experience and modern design principles"
        },
        {
            icon: <Database size={22} />,
            title: "Data Engineering",
            desc: "Transforming complex data into actionable insights through analytics and visualization"
        },
        {
            icon: <Zap size={22} />,
            title: "Performance Optimization",
            desc: "Ensuring lightning-fast applications with best practices and efficient code"
        }
    ];

    const experiences = [
        {
    company: "Sri Lanka Institute of Information Technology (SLIIT)",
    role: "BSc (Hons) in Information Technology – Specializing in Data Science",
    location: "Malabe, Sri Lanka",
    year: "2023 – 2027 (Expected)",
    achievements: [
      "Currently in Third Year – First Semester",
      "Specializing in Data Science with focus on Machine Learning and Data Analytics",
      "Engaged in academic and project-based learning in AI, statistics, and software development",
      "Expected to graduate in 2027"
    ]
  },
        {

            role: "AI/ML Engineer -Stage 2 Certificate",
            year: "2026",
            location: "SLIIT",

            achievements: [
                "Machine Learning & Predictive Modeling",
                "Data Analysis & Visualization",
                "Python programming for AI applications",
                "Algorithm Implementation and Optimization"
            ]
        },
        {
            role: "AI/ML Engineer -Stage 1 Certificate",
            year: "2026",
            location: "SLIIT",


            achievements: [
                "AI & ML Industry Techniques",
                "Hands-on Machine Learning Projects",
                "Working with TensorFlow & PyTorch"

            ]
        },
        
    ];



    const stats = [
        { value: "6+", label: "Years Experience" },
        { value: "50+", label: "Projects Completed" },
        { value: "30+", label: "Happy Clients" },
        { value: "15+", label: "Awards Won" }
    ];



    const services = [
        { icon: <Code className="w-8 h-8" />, title: 'Full Stack Dev', desc: 'MERN stack applications with scalable architecture' },
        { icon: <Palette className="w-8 h-8" />, title: 'UI/UX Design', desc: 'Beautiful, intuitive interfaces that users love' },
        { icon: <Database className="w-8 h-8" />, title: 'Data Analytics', desc: 'Transform data into actionable insights' }
    ];

    const titles = [
        "Full Stack Developer",
        "Data Science Enthusiast",
        "Creative Problem Solver",
        "Frontend Developer ",
        "Tech Explorer"
    ];

    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [blink, setBlink] = useState(true);

    useEffect(() => {
        // if done typing the current title
        if (subIndex === titles[index].length) {
            // wait 1.5s before typing next title
            setTimeout(() => {
                setIndex((prev) => (prev + 1) % titles.length);
                setSubIndex(0);
            }, 1500);
            return;
        }

        // type next letter
        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + 1);
        }, 100); // typing speed (ms per letter)

        return () => clearTimeout(timeout);
    }, [subIndex, index]);

    // blinking cursor animation
    useEffect(() => {
        const blinkInterval = setInterval(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearInterval(blinkInterval);
    }, []);



    const skillCategories = {
        languages: [
            { name: 'Python', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', color: 'from-blue-400 to-yellow-400', level: 95, category: 'Language' },
            { name: 'JavaScript', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', color: 'from-yellow-400 to-yellow-600', level: 90, category: 'Language' },
            { name: 'Java', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', color: 'from-orange-500 to-red-600', level: 85, category: 'Language' },
            { name: 'C++', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', color: 'from-blue-500 to-blue-700', level: 80, category: 'Language' },
            { name: 'Kotlin', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg', color: 'from-purple-500 to-pink-500', level: 75, category: 'Language' },
            { name: 'R', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', color: 'from-blue-400 to-cyan-500', level: 70, category: 'Language' }
        ],
        frontend: [
            { name: 'HTML5', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', color: 'from-orange-500 to-red-500', level: 95, category: 'Frontend' },
            { name: 'CSS3', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', color: 'from-blue-500 to-purple-500', level: 90, category: 'Frontend' },
            { name: 'React', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: 'from-cyan-400 to-blue-500', level: 92, category: 'Frontend' },
            { name: 'Next.js', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', color: 'from-gray-600 to-gray-900', level: 88, category: 'Frontend' }
        ],
        backend: [
            { name: 'Node.js', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', color: 'from-green-500 to-green-700', level: 85, category: 'Backend' },
            { name: 'MongoDB', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', color: 'from-green-500 to-green-700', level: 85, category: 'Backend' },
            { name: 'SQL', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', color: 'from-blue-600 to-indigo-600', level: 88, category: 'Backend' }
        ],
        tools: [
            { name: 'Git', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', color: 'from-orange-600 to-red-600', level: 90, category: 'Tools' },
            { name: 'GitHub', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', color: 'from-gray-700 to-gray-900', level: 92, category: 'Tools' },
            { name: 'Google Colab', svg: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg', color: 'from-yellow-500 to-orange-500', level: 85, category: 'Tools' }
        ]
    };

    const allSkills = Object.values(skillCategories).flat();
    const displaySkills = activeTab === 'all' ? allSkills : skillCategories[activeTab] || [];

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs.send(
            "service_m1uw756",     // replace with your EmailJS service ID
            "template_p78vj69",    // replace with your EmailJS template ID
            formData,
            "Sm1bgDSQ0eZEx_Ya6"      // replace with your EmailJS public key
        )
            .then(
                (result) => {
                    alert("Message sent successfully!");
                    setFormData({ name: "", email: "", subject: "", message: "" });
                },
                (error) => {
                    alert("Failed to send message. Try again later.");
                    console.error(error.text);
                }
            );
    };


    return (
        <div className="bg-black text-white min-h-screen overflow-x-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20"></div>
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-800/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Navigation */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg py-4 border-b border-purple-500/20' : 'py-6'}`}>
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
                        ksand_mil
                    </div>

                    <div className="hidden md:flex space-x-8">
                        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(item => (
                            <a key={item} href={`#${item.toLowerCase()}`}
                                className="hover:text-purple-400 transition-colors duration-300 relative group">
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                            </a>
                        ))}
                    </div>

                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden z-50">
                        {isMenuOpen ? <X className="text-purple-400" /> : <Menu />}
                    </button>
                </div>

                {isMenuOpen && (
                    <div className="md:hidden bg-black/95 backdrop-blur-lg border-b border-purple-500/20">
                        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(item => (
                            <a key={item} href={`#${item.toLowerCase()}`}
                                className="block px-6 py-3 hover:bg-purple-900/20 hover:text-purple-400 transition-all border-l-2 border-transparent hover:border-purple-500"
                                onClick={() => setIsMenuOpen(false)}>
                                {item}
                            </a>
                        ))}
                    </div>
                )}
            </nav>
            {/* Hero Section */}
            <section id="home" className="relative w-screen h-screen flex items-center justify-center">

                {/* Animated Network Background */}
                <div className="absolute inset-0 z-0">
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        {/* Animated Lines */}
                        {[...Array(15)].map((_, i) => (
                            <g key={i}>
                                <line
                                    x1={`${Math.random() * 100}%`}
                                    y1={`${Math.random() * 100}%`}
                                    x2={`${Math.random() * 100}%`}
                                    y2={`${Math.random() * 100}%`}
                                    stroke="rgba(139, 92, 246, 0.4)"   // 🔥 was 0.1 → now 0.25
                                    strokeWidth="1"
                                    className="animate-pulse"
                                    style={{ animationDelay: `${i * 0.2}s` }}
                                />
                                <circle
                                    cx={`${Math.random() * 100}%`}
                                    cy={`${Math.random() * 100}%`}
                                    r="2"
                                    fill="rgba(139, 92, 246, 0.5)"   // 🔥 was 0.5 → now 0.8
                                    filter="url(#glow)"
                                    className="animate-pulse"
                                    style={{ animationDelay: `${i * 0.3}s` }}
                                />
                            </g>
                        ))}
                    </svg>
                </div>

                <div className="absolute top-20 left-10 w-64 h-64 border border-purple-500/25 rounded-full animate-spin-slow"></div>
                <div className="absolute bottom-20 right-10 w-72 h-72 border border-blue-500/90 rotate-45 animate-spin-reverse"></div>
                <div className="absolute top-1/3 right-1/4 w-48 h-48 border border-purple-500/300 rotate-12 animate-float-geometric"></div>

                {/* Floating Bubbles */}
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-purple-500/100 animate-float-up"   // 🔥 was /40 → now /70
                        style={{
                            left: `${10 + (i * 4.5)}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${15 + Math.random() * 10}s`
                        }}
                    />
                ))}

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center z-10 w-full">
                    {/* Left Content */}
                    <div className="space-y-6 text-left">
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
                                <span className="text-white">I Am </span>
                                <span
                                    className="bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 bg-clip-text text-transparent will-change-transform"
                                    style={{ display: "inline-block" }}
                                >
                                    {titles[index].substring(0, subIndex)}
                                </span>
                                <span className={`text-purple-400 ${blink ? "opacity-100" : "opacity-0"}`}>|</span>
                            </h1>

                            <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
                                I’m a third-year undergraduate student specializing in Data Science, with a strong passion for Full Stack Web Development. I enjoy building modern, responsive web applications that combine clean design with data-driven functionality.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 space-x-4 y-4 mb-12">
                            <button
                                onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}
                                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
                            >
                                View Work
                            </button>
                            <button
                                onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
                                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
                            >
                                Contact Me
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-4 space-x-6">
                            {[
                                { Icon: Github, link: "https://github.com/ksandamil" },
                                { Icon: Linkedin, link: "https://www.linkedin.com/in/kulani-sandamila/" },
                                { Icon: Mail, link: "mailto:kulanisandamila1111@gmail.com" },
                            ].map(({ Icon, link }, i) => (
                                <a
                                    key={i}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 border border-purple-500/30 rounded-full hover:bg-purple-500/20 hover:scale-110 transform transition-all duration-300"
                                >
                                    <Icon className="w-6 h-6" />
                                </a>
                            ))}
                        </div>

                    </div>

                    {/* Right Image */}
                    <div className="relative flex justify-center md:justify-end animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30 blur-3xl rounded-full"></div>

                            <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl shadow-purple-500/20">
                                <img
                                    src={profilepic}
                                    alt="Your Name"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="absolute inset-0 border-2 border-purple-500/20 rounded-full animate-ping-slow"></div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <ChevronDown className="w-8 h-8 text-purple-500" />
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="relative py-4 px-6 bg-black overflow-hidden">
                {/* Animated Background */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20"></div>
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-800/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>
                {/* Minimal background effects */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Premium Section Header */}
                    <div className="text-center mb-20 opacity-0" style={{ animation: 'fadeInUp 0.8s ease-out forwards' }}>
                        <div className="inline-flex items-center gap-3 mb-6 mt--4">
                            <div className="h-px w-16 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>

                            <div className="h-px w-16 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
                        </div>
                        <h2 className="text-6xl font-black mb--2 leading-tight">
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                                About Me
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                            Crafting digital experiences at the intersection of design, development, and data
                        </p>
                    </div>


                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-5 gap-12 mb-20">
                        {/* Left Column - Introduction & Expertise */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Bio Card */}
                            <div
                                className="opacity-0"
                                style={{ animation: 'fadeInLeft 0.8s ease-out 0.3s forwards' }}
                            >
                                <div className="relative group">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                                    <div className="relative bg-black border border-white/10 rounded-2xl p-8">
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                                                <GraduationCap className="text-purple-400" size={28} />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-white mb-2">Who I Am</h3>
                                                <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                                            </div>
                                        </div>

                                        <div className="space-y-4 text-gray-300 leading-relaxed">
                                            <p>
                                                I'm Kulani Sandamila, a third-year undergraduate student at SLIIT, specializing in Data Science. I’m also a passionate <span className="text-purple-400 font-semibold">Full Stack Developer</span> and{" "}
                                                <span className="text-blue-400 font-semibold">Data Science Enthusiast,</span> experienced in building modern, responsive web applications using the MERN stack and creating intuitive user experiences with clean UI/UX design.
                                            </p>
                                            <p className="text-gray-400">
                                                I enjoy combining creativity, technology, and data to solve real-world problems and deliver impactful digital solutions. I’m constantly exploring new tools, frameworks, and approaches to enhance my skills and bring innovative ideas to life.
                                            </p>

                                        </div>

                                        {/* Contact info */}
                                        <div className="mt-8 pt-6 border-t border-white/10">
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-colors duration-300">
                                                    <MapPin size={16} />
                                                    <span className="text-sm">Horana, Sri lanka</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-colors duration-300">
                                                    <Mail size={16} />
                                                    <span className="text-sm">kulanisandamila1111@gmail.com</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Core Expertise */}
                            <div
                                className="opacity-0"
                                style={{ animation: 'fadeInLeft 0.8s ease-out 0.4s forwards' }}
                            >
                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold text-white mb-2">Core Expertise</h3>
                                    <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                                </div>

                                <div className="space-y-4">
                                    {expertise.map((item, i) => (
                                        <div
                                            key={i}
                                            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300"
                                        >
                                            <div className="flex gap-4">
                                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:border-purple-500/40 transition-all duration-300">
                                                    <div className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                                                        {item.icon}
                                                    </div>
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-white font-semibold mb-1 group-hover:text-purple-300 transition-colors duration-300">
                                                        {item.title}
                                                    </h4>
                                                    <p className="text-gray-400 text-sm leading-relaxed">
                                                        {item.desc}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Educational Background */}
                        <div className="lg:col-span-3">
                            <div
                                className="opacity-0"
                                style={{ animation: 'fadeInRight 0.8s ease-out 0.3s forwards' }}
                            >
                                {/* Experience Header */}
                                <div className="flex items-center justify-between mb-10">
                                    <div>
                                        <h3 className="text-3xl font-bold text-white mb-2">Educational Background</h3>
                                        <div className="h-1 w-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                                    </div>

                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                                        <GraduationCap className="text-purple-400" size={28} />
                                    </div>

                                </div>

                                {/* Timeline */}
                                <div className="relative space-y-8">
                                    {/* Vertical connecting line */}
                                    <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-purple-600/30 via-purple-600/50 to-purple-600/30 hidden md:block"></div>

                                    {experiences.map((exp, i) => (
                                        <div
                                            key={i}
                                            className="relative opacity-0"
                                            style={{ animation: `fadeInRight 0.6s ease-out ${0.5 + i * 0.1}s forwards` }}
                                        >
                                            {/* Experience Card */}
                                            <div className="md:pl-20 relative group">
                                                {/* Timeline dot */}
                                                <div className="absolute left-3.5 top-6 hidden md:block">
                                                    <div className="relative">
                                                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 border-4 border-black group-hover:scale-125 transition-all duration-300 shadow-lg shadow-purple-500/50"></div>
                                                        <div className="absolute inset-0 rounded-full bg-purple-600 opacity-50 group-hover:animate-ping"></div>
                                                    </div>
                                                </div>

                                                {/* Card */}
                                                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-500/30 hover:bg-white/8 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-purple-500/10">
                                                    {/* Animated background gradient */}
                                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-blue-600/0 to-purple-600/0 group-hover:from-purple-600/5 group-hover:via-blue-600/5 group-hover:to-purple-600/5 rounded-2xl transition-all duration-700"></div>

                                                    <div className="relative">
                                                        {/* Header */}
                                                        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                                                            <div className="flex-1 min-w-[200px]">
                                                                <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-blue-300 transition-all duration-300">
                                                                    {exp.company}
                                                                </h4>
                                                                <div className="flex flex-wrap items-center gap-3 text-purple-400 mb-2">
                                                                    <div className="flex items-center gap-2">
                                                                        <Award size={16} />
                                                                        <span className="font-semibold">{exp.role}</span>
                                                                    </div>
                                                                    <span className="text-gray-500">•</span>
                                                                    <div className="flex items-center gap-2 text-gray-400">
                                                                        <MapPin size={14} />
                                                                        <span className="text-sm">{exp.location}</span>
                                                                    </div>


                                                                </div>
                                                            </div>

                                                            {/* Year badge */}
                                                            <div className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-full">
                                                                <span className="text-sm font-semibold text-purple-300">{exp.year}</span>
                                                            </div>
                                                        </div>

                                                        {/* Achievements */}
                                                        <div className="space-y-2">
                                                            <h5 className="text-sm font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                                                                <TrendingUp size={14} />
                                                                Key Achievements
                                                            </h5>
                                                            <ul className="space-y-2">
                                                                {exp.achievements.map((achievement, j) => (
                                                                    <li key={j} className="flex items-start gap-3 text-gray-400 group/item hover:text-gray-300 transition-colors duration-300">
                                                                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                                                                        <span className="text-sm leading-relaxed">{achievement}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Ready to collaborate button */}
                                <div
                                    className="mt-10 opacity-0"
                                    style={{ animation: 'fadeInUp 0.6s ease-out 1.3s forwards' }}
                                >
                                    <div className="bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-purple-600/10 border border-purple-500/20 rounded-2xl p-6 backdrop-blur-sm">
                                        <div className="flex flex-wrap items-center justify-between gap-4">
                                            <div>
                                                <h4 className="text-white font-semibold mb-1">Ready to collaborate?</h4>
                                                <p className="text-gray-400 text-sm">Let's create something amazing together</p>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    document.getElementById("contact").scrollIntoView({ behavior: "smooth" })
                                                }
                                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
                                            >
                                                Get In Touch
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>

                <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
            </section>



            {/* skills section */}
            <section id="skills" className="relative py-15 px-6 overflow-hidden bg-gradient-to-b from-gray-950 via-black to-gray-950">
                {/* Premium Background Effects */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
                    <div className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                    <div className="absolute w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '3s' }}></div>

                    {/* Grid Pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Premium Header */}
                    <div className="text-center mb--2">

                        <h2 className="text-6xl font-black mb--2 leading-tight">
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                                Skills & Expertise
                            </span>
                        </h2>
                        <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
                            Crafting exceptional digital experiences with cutting-edge technologies and industry-leading tools
                        </p>
                    </div>

                    {/* Premium Infinite Scrolling Marquee – Full Width */}
                    <div className="relative w-screen left-1/2 right-1/2 -translate-x-1/2 mb-24 py-16 overflow-hidden">
                        {/* Left Gradient Fade */}
                        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent z-30 pointer-events-none"></div>
                        {/* Right Gradient Fade */}
                        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-gray-950 via-gray-950/80 to-transparent z-30 pointer-events-none"></div>

                        {/* Left Corner Grid */}
                        <div className="absolute top-0 left-0 w-[400px] h-full z-20 pointer-events-none 
    bg-[linear-gradient(rgba(139,92,246,0.06)_1px,transparent_1px),
    linear-gradient(90deg,rgba(139,92,246,0.06)_1px,transparent_1px)]
    bg-[size:48px_48px] opacity-40 animate-pulse-slow blur-[1px]"></div>

                        {/* Right Corner Grid */}
                        <div className="absolute top-0 right-0 w-[400px] h-full z-20 pointer-events-none 
    bg-[linear-gradient(rgba(139,92,246,0.06)_1px,transparent_1px),
    linear-gradient(90deg,rgba(139,92,246,0.06)_1px,transparent_1px)]
    bg-[size:48px_48px] opacity-40 animate-pulse-slow blur-[1px]"></div>

                        {/* First Row */}
                        <div className="flex gap-8 mb-8 animate-scroll-right">
                            {[...allSkills, ...allSkills].map((skill, i) => (
                                <div
                                    key={`row1-${i}`}
                                    className="flex-shrink-0 group cursor-pointer"
                                    onMouseEnter={() => setHoveredSkill(`row1-${i}`)}
                                    onMouseLeave={() => setHoveredSkill(null)}
                                >
                                    <div
                                        className={`relative w-24 h-24 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-700/50 flex items-center justify-center transform transition-all duration-500 ${hoveredSkill === `row1-${i}`
                                            ? 'scale-125 -rotate-6 border-purple-500/50 shadow-2xl shadow-purple-500/20'
                                            : 'hover:scale-110'
                                            }`}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                        <img
                                            src={skill.svg}
                                            alt={skill.name}
                                            className="w-14 h-14 object-contain relative z-10 transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div
                                            className={`absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gradient-to-r ${skill.color} px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg transition-all duration-300 ${hoveredSkill === `row1-${i}`
                                                ? 'opacity-100 translate-y-0'
                                                : 'opacity-0 translate-y-2'
                                                }`}
                                        >
                                            {skill.name}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Second Row – Reverse Direction */}
                        <div className="flex gap-8 animate-scroll-left">
                            {[...allSkills.slice().reverse(), ...allSkills.slice().reverse()].map(
                                (skill, i) => (
                                    <div
                                        key={`row2-${i}`}
                                        className="flex-shrink-0 group cursor-pointer"
                                        onMouseEnter={() => setHoveredSkill(`row2-${i}`)}
                                        onMouseLeave={() => setHoveredSkill(null)}
                                    >
                                        <div
                                            className={`relative w-24 h-24 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-700/50 flex items-center justify-center transform transition-all duration-500 ${hoveredSkill === `row2-${i}`
                                                ? 'scale-125 rotate-6 border-blue-500/50 shadow-2xl shadow-blue-500/20'
                                                : 'hover:scale-110'
                                                }`}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                            <img
                                                src={skill.svg}
                                                alt={skill.name}
                                                className="w-14 h-14 object-contain relative z-10 transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div
                                                className={`absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gradient-to-r ${skill.color} px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg transition-all duration-300 ${hoveredSkill === `row2-${i}`
                                                    ? 'opacity-100 translate-y-0'
                                                    : 'opacity-0 translate-y-2'
                                                    }`}
                                            >
                                                {skill.name}
                                            </div>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </div>


                    {/* Premium Category Filter */}
                    <div className="flex justify-center gap-4 mb-16 mt--4 flex-wrap">
                        {[
                            { key: 'all', label: 'All Skills', icon: Layers },
                            { key: 'languages', label: 'Languages', icon: Code2 },
                            { key: 'frontend', label: 'Frontend', icon: Globe },
                            { key: 'backend', label: 'Backend', icon: Database },
                            { key: 'tools', label: 'Tools', icon: Cpu }
                        ].map(({ key, label, icon: Icon }) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`group relative px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${activeTab === key
                                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl shadow-purple-500/30 scale-105'
                                    : 'bg-gray-800/30 text-gray-400 hover:bg-gray-800/50 hover:text-white border border-gray-700/50'
                                    }`}
                            >
                                {activeTab === key && (
                                    <>
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 animate-pulse opacity-20"></div>
                                        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 blur-sm opacity-30 group-hover:opacity-50 transition-opacity"></div>
                                    </>
                                )}
                                <span className="relative flex items-center gap-2">
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Compact Premium Skills Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-16">
                        {displaySkills.map((skill, i) => (
                            <div
                                key={i}
                                className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-4 hover:border-purple-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-1 cursor-pointer"
                                style={{
                                    animation: `fadeInUp 0.5s ease-out ${i * 0.03}s both`
                                }}
                            >
                                {/* Glow Effect */}
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

                                <div className="relative z-10 text-center">
                                    {/* Icon Container */}
                                    <div className="relative mx-auto w-14 h-14 mb-3 bg-gradient-to-br from-gray-700/40 to-gray-800/40 rounded-xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                                        <img
                                            src={skill.svg}
                                            alt={skill.name}
                                            className="w-8 h-8 object-contain transition-all duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                            }}
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-500`}></div>
                                    </div>

                                    {/* Skill Name */}
                                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300 truncate">
                                        {skill.name}
                                    </h3>

                                    {/* Skill Level */}
                                    <div className="flex items-center justify-center gap-1 mb-2">
                                        <span className="text-xs font-black bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                            {skill.level}%
                                        </span>
                                    </div>

                                    {/* Compact Progress Bar */}
                                    <div className="relative h-1.5 bg-gray-700/40 rounded-full overflow-hidden">
                                        <div
                                            className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                                            style={{
                                                width: `${skill.level}%`,
                                                animation: `expandWidth 1.2s ease-out ${i * 0.03}s both`
                                            }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                <style>{`
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0) rotate(-180deg);
          }
          60% {
            transform: scale(1.2) rotate(10deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        @keyframes scroll-right {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes scroll-left {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }

        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }

        .animate-scroll-right:hover,
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 4s ease infinite;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes expandWidth {
          from { width: 0%; }
        }
      `}</style>

            </section>

            {/* Projects Section */}
            <section id="projects" className="relative py-17 px-6 border-t border-purple-500/10">
                <div className="max-w-7xl mx-auto z-10 relative ">
                    <h2 className="text-6xl text-center font-black mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                            Featured Projects
                        </span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {projects.map((project, i) => (
                            <div key={i}
                                className="group relative bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
                                {/* Project Thumbnail */}
                                <div className="h-48 relative overflow-hidden rounded-t-2xl">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute top-4 right-4 w-12 h-12 border-2 border-white/50 rounded-full animate-ping"></div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                                    <p className="text-gray-400 mb-4 text-sm">{project.desc}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag, j) => (
                                            <span key={j} className="px-3 py-1 bg-purple-900/30 border border-purple-500/30 rounded-full text-xs text-purple-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => window.open(project.repo, "_blank")} // opens in new tab
                                        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors group/btn"
                                    >
                                        View Project
                                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="relative py-20 px-6 border-t border-purple-500/10">
                <div className="max-w-4xl mx-auto z-10 relative">
                    <h2 className="text-6xl text-center font-black mb-4 leading-tight">
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                            Let's work together
                        </span>
                    </h2>
                    <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-8 border border-purple-500/20 backdrop-blur-sm">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                                    required
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                                required
                            />
                            <textarea
                                placeholder="Your Message"
                                rows="6"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
                                required
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
                            >
                                Send Message
                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
            {/* Footer */}
            <footer className="relative py-8 px-6 border-t border-purple-500/20">
                <div className="max-w-7xl mx-auto text-center z-10 relative">
                    <p className="text-gray-400">© 2025 ksand_mil Portfolio.Kulani Sandamila Hettiarachchi.kulanisandamia1111@gmail.com </p>
                </div>
            </footer>

            <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
        @keyframes ping-slow {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 0.4; }
        }
        .animate-ping-slow {
          animation: ping-slow 3s ease-in-out infinite;
        }



        @keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spin-slow 30s linear infinite;
}

@keyframes spin-reverse {
  from { transform: rotate(45deg); }
  to { transform: rotate(405deg); }
}
.animate-spin-reverse {
  animation: spin-reverse 25s linear infinite;
}

@keyframes float-geometric {
  0%, 100% { transform: rotate(12deg) translateY(0); }
  50% { transform: rotate(12deg) translateY(-30px); }
}
.animate-float-geometric {
  animation: float-geometric 8s ease-in-out infinite;
}
  @keyframes float-up {
  0% { 
    bottom: -10%; 
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% { 
    bottom: 110%; 
    opacity: 0;
  }
}
.animate-float-up {
  animation: float-up 20s ease-in infinite;
  position: absolute;
  bottom: -10%;
}
      `}</style>
        </div>
    );
}