import {
    Mail, Briefcase,
    BookOpen,
    Terminal,
    GraduationCap,
    LibraryBig
} from "lucide-react";

export default function Portfolio() {
    const data = {
        name: "Elangovan S",
        role: "Full Stack Developer",
        status: "B.E. CSE '27",
        location: "Tamil Nadu, India",
        about: "Final year Computer Science and Engineering student aspiring to become a Full Stack Developer with a focus on Computer Vision and innovative solution development. Passionate about solving complex problems and building user-friendly applications.",
        email: "elangovans008@gmail.com",
        github: "https://github.com/Elangovan-08",
        linkedin: "https://www.linkedin.com/in/elangovan-s08",
        leetcode: "https://leetcode.com/u/Elangovan_S/",
        education: {
            college: "Nandha Engineering College",
            degree: "B.E. Computer Science and Engineering",
            cgpa: "8.45 CGPA",
            year: "2023 - 2027",
        },
        skills: {
            "Languages & Core": ["Java", "SQL", "Data Structures & Algorithms"],
            "Web Development": ["HTML", "CSS", "JavaScript", "Java Servlet", "JSP", "MySQL", "JDBC"],
            "AI & Concepts": ["Machine Learning", "Computer Vision", "Random Forest"],
        },
        experience: {
            role: "AI Intern",
            company: "Shellkode",
            date: "(January 2026 - February 2026)",
            description:
                "Worked on AI-driven solutions with hands-on experience in Machine Learning and Computer Vision. Gained practical exposure to real-world problem solving by contributing to applied AI projects.",
            tech: ["Machine Learning", "Computer Vision", "Python"],
        },
        projects: [
            {
                title: "Worker Hiring Web Application",
                description: [
                    "Built a user-friendly web application using Java Servlets, JSP, and MySQL to connect users with workers like drivers, electricians, and painters.",
                    "Enabled users to post job requirements, view requests, search by location, and delete posts.",
                    "Implemented secure login/signup features and handled data storage using JDBC."
                ],
                link: "#",
                tech: ["Java Servlets", "JSP", "MySQL", "JDBC"],
                theme: "group-hover:bg-blue-50/60 group-hover:border-blue-200 group-hover:shadow-sm",
                badge: "bg-blue-50 text-blue-700 border-blue-100",
            },
            {
                title: "URL Scam Detection Bot",
                description: [
                    "Developed a real-time URL detection Telegram bot using Random Forest to analyze and catch suspicious patterns.",
                    "Integrated a robust feature extraction pipeline to evaluate URLs instantly.",
                    "Deployed using the Python Bot API to deliver user-friendly security against online threats."
                ],
                link: "#",
                tech: ["Python", "Random Forest", "Telegram API"],
                theme: "group-hover:bg-orange-50/60 group-hover:border-orange-200 group-hover:shadow-sm",
                badge: "bg-orange-50 text-orange-700 border-orange-100",
            },
        ],
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center p-4 md:p-8 relative selection:bg-indigo-100 selection:text-indigo-900"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/70 via-white to-orange-50/40 -z-10" />

            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 my-8">
                {/* 1. Header & About */}
                <section className="lg:col-span-2 bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(6,81,237,0.05)] flex flex-col justify-between">
                    <div>
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                            {data.name}
                        </h1>
                        <h2 className="mt-3 text-2xl font-medium text-indigo-500">
                            {data.role}
                        </h2>
                        <p className="mt-8 text-slate-600 leading-relaxed text-base md:text-lg max-w-2xl">
                            {data.about}
                        </p>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
                        {/* Links Container */}
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={`mailto:${data.email}`}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all"
                            >
                                <Mail size={18} className="text-blue-500" />{" "}
                                Email
                            </a>
                            <a
                                href={data.github}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300 transition-all"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                >
                                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                                </svg>
                                GitHub
                            </a>
                            <a
                                href={data.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 transition-all"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="text-sky-600"
                                >
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                </svg>
                                LinkedIn
                            </a>
                            <a
                                href={data.leetcode}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 transition-all"
                            >
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="18" 
                                    height="18" 
                                    viewBox="0 0 24 24" 
                                    fill="currentColor"
                                    className="text-orange-500"
                                >
                                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.411L7.116 5.826a1.257 1.257 0 0 0-.361.85c-.004.43.215.826.57 1.042a1.2 1.2 0 0 0 1.217-.008l3.962-2.543a.129.129 0 0 1 .157.018l4.842 4.842a.12.12 0 0 1 0 .17L14 13.924a.121.121 0 0 1-.17 0l-1.93-1.933a.246.246 0 0 0-.344 0l-2.819 2.823a.246.246 0 0 0 0 .344l2.819 2.822c.045.045.107.07.172.07h.003a.246.246 0 0 0 .172-.072l1.93-1.93a1.206 1.206 0 0 1 1.7 0l4.843 4.843a.12.12 0 0 1 0 .17l-5.679 5.679a1.375 1.375 0 0 1-1.943 0l-8.916-8.916a1.375 1.375 0 0 1 0-1.943L11.66.411A1.371 1.371 0 0 0 13.483 0zm-2.835 15.933l-1.41-1.413L7.828 15.93l1.41 1.413z"/>
                                </svg>
                                LeetCode
                            </a>
                        </div>
                    </div>
                </section>

                {/* 2. Experience */}
                <section className="lg:col-span-1 bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(6,81,237,0.05)] flex flex-col">
                    <div className="flex items-center gap-2.5 mb-8">
                        <Briefcase size={22} className="text-emerald-500" />
                        <h3 className="font-bold text-lg text-slate-900">
                            Experience
                        </h3>
                    </div>
                    <div className="flex flex-col h-full">
                        <h4 className="font-bold text-lg text-slate-900">
                            {data.experience.role}
                        </h4>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-2 mb-6 gap-2">
                            <span className="text-base font-medium text-slate-600">
                                {data.experience.company}
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-50 text-slate-500 rounded-md border border-slate-100 w-fit">
                                {data.experience.date}
                            </span>
                        </div>
                        <p className="text-base text-slate-600 leading-relaxed mb-8 flex-grow">
                            {data.experience.description}
                        </p>
                        <div className="flex flex-wrap gap-2.5 mt-auto">
                            {data.experience.tech.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border text-emerald-700 bg-emerald-50 border-emerald-100"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. Projects */}
                <section className="lg:col-span-2 bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(6,81,237,0.05)] flex flex-col h-fit">
                    <div className="flex items-center gap-2.5 mb-8">
                        <Terminal size={22} className="text-blue-500" />
                        <h3 className="font-bold text-lg text-slate-900">
                            Projects
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                        {data.projects.map((project, index) => (
                            <div
                                key={index}
                                className={`group flex flex-col p-6 bg-white border border-slate-100 rounded-2xl transition-all duration-300 ${project.theme}`}
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                                        {project.title}
                                    </h4>
                                </div>

                                <ul className="text-sm text-slate-600 leading-relaxed mb-5 list-disc list-outside mt-3.5 ml-4 space-y-3 flex-grow">
                                    {project.description.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2 mt-6">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${project.badge}`}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. Right Stack: Skills & Education */}
                <div className="lg:col-span-1 flex flex-col gap-6 md:gap-8">
                    {/* Education Card */}
                    <section className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(6,81,237,0.05)] flex-1">
                        <div className="flex items-center gap-2.5 mb-8">
                            <LibraryBig size={22} className="text-amber-500" />
                            <h3 className="font-bold text-lg text-slate-900">
                                Education
                            </h3>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 leading-snug">
                                {data.education.degree}
                            </h4>
                            <p className="text-slate-600 mt-2 font-medium">
                                {data.education.college}
                            </p>
                            <div className="flex items-center gap-3 mt-5">
                                <span className="px-3 py-1.5 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-100 rounded-lg">
                                    {data.education.cgpa}
                                </span>
                                <span className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                                    <GraduationCap size={16} />{" "}
                                    {data.education.year}
                                </span>
                            </div>
                        </div>
                        
                        {/* Achievements / LeetCode Stats nested into education/stats stack */}
                        <div className="mt-6 pt-6 border-t border-slate-100">
                            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                Achievements
                            </h4>
                            <ul className="text-sm text-slate-600 space-y-2 list-disc ml-4">
                                <li>Solved 450+ problems on LeetCode</li>
                                <li>Participated in 24-hour hackathon at Sengunthar Engineering College</li>
                                <li>NPTEL Cloud Computing Certification (Grade: Elite)</li>
                                <li>HackerRank Java Basics Certified</li>
                            </ul>
                        </div>
                    </section>

                    {/* Technical Skills Card */}
                    <section className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(6,81,237,0.05)] flex-1">
                        <div className="flex items-center gap-2.5 mb-6">
                            <BookOpen size={22} className="text-purple-500" />
                            <h3 className="font-bold text-lg text-slate-900">
                                Skills
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {Object.entries(data.skills).map(
                                ([category, items]) => (
                                    <div key={category}>
                                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                            {category}
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {items.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-100 rounded-lg"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ),
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}