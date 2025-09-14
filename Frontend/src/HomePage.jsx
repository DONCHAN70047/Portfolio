import React, { useState, useEffect } from 'react';
import myPhoto from './assets/MyImg.png'; 

function HomePage() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = window.document.documentElement; 

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 transition-colors duration-300">
      <header className="bg-slate-800 dark:bg-black text-white py-6 text-center shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold">Arpan Patra</h1>
          <p className="mt-2 text-lg text-slate-300">Machine Learning with AI | Full Stack Web Developer </p>
        </div>
      </header>

      <nav className="bg-slate-700 dark:bg-slate-800 py-3 sticky top-0 z-50 flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
        <a href="#about" className="text-white px-4 py-2 rounded-md transition hover:bg-slate-600 dark:hover:bg-slate-700">About Me</a>
        <a href="#projects" className="text-white px-4 py-2 rounded-md transition hover:bg-slate-600 dark:hover:bg-slate-700">Projects</a>
        <a href="#skills" className="text-white px-4 py-2 rounded-md transition hover:bg-slate-600 dark:hover:bg-slate-700">Skills</a>
        <a href="#contact" className="text-white px-4 py-2 rounded-md transition hover:bg-slate-600 dark:hover:bg-slate-700">Contact</a>
        <button onClick={toggleTheme} className="ml-4 bg-slate-100 text-slate-800 dark:bg-slate-600 dark:text-white px-4 py-2 rounded-full text-sm font-semibold">
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </nav>

      <main className="container mx-auto px-4">
        {/* About Me Section */}
        <section id="about" className="py-20 flex flex-col md:flex-row items-center gap-10 border-b border-slate-200 dark:border-slate-700">
          <img src={myPhoto} alt="A photo of Your Name" className="w-48 h-48 rounded-full object-cover border-4 border-slate-200 dark:border-slate-700 shadow-lg"/>
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">About Me</h2>
            <p className="text-lg leading-relaxed">
              I am a second-year B.Tech student at Haldia Institute of Technology, specializing in Artificial 
Intelligence and Machine Learning. With a strong passion for technology and problem-solving, I am 
keen on exploring how data drives impactful, real-world decisions. I have developed a solid 
foundation in programming with C and Python, and I possess hands-on experience in full-stack web 
development using HTML, CSS, JavaScript, and backend integration. 
Driven by curiosity and a commitment to continuous learning, I am enthusiastic about contributing to 
innovative projects that blend creativity with analytical thinking. I am actively seeking opportunities to 
apply my skills, gain practical experience, and grow within the dynamic fields of data science and 
software development. 
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900 dark:text-white">My Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card Example */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700 transition transform hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">AI Fire Detection System(Inter-College Hackathon, 2025)</h3>
              <p className="mt-2 mb-4">Developed Streamlit platform  <br /> real-time fire detection with Machine Learning <br />  Technologies: Streamlit, Python, Tensorflow </p>
              <a href="#" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 dark:text-blue-400 hover:underline">View Project</a>
            </div>
            {/* Repeat for other projects */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700 transition transform hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">AI Exam Preparation Platform (Inter-College Hackathon, 2025)</h3>
              <p className="mt-2 mb-4">AI-powered web app using HTML, CSS, JavaScript, and Node.js to generate study notes and answer  
                <br />Frontend : HTML, CSS using UI/UX, JavaScript        
                <br />Backend : Node.js
                 <br />Technologies: Node.js, HTML, CSS, Javascript, AI APIs</p>
              <a href="#" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 dark:text-blue-400 hover:underline">View Project</a>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700 transition transform hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">BAJAJ-Hackfest For BAJAJ Hakathon</h3>
              <p className="mt-2 mb-4">At BAJAJ-Hackfest, we built a full-stack NLP-powered web application focused on intelligent user interaction and seamless data processing. The frontend was crafted using Vite + React for lightning-fast performance and modular UI, while the backend leveraged Django to deliver robust APIs and secure data handling. Our solution showcases real-time NLP capabilities, intuitive design, and scalable architecture tailored for production-ready deployment.</p>
              <a href="#" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 dark:text-blue-400 hover:underline">View Project</a>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900 dark:text-white">Skills</h2>
          <ul className="flex flex-wrap justify-center gap-4">
            {['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Django', 'Flask', 'C', 'Java', 'Python', 'SQL', 'Git & GitHub', 'Fullstack Webdevolopment', 'Machine Learning with AI'].map(skill => (
              <li key={skill} className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold text-lg">{skill}</li>
            ))}
          </ul>
        </section>
        
        {/* Contact Section */}
        <section id="contact" className="py-20 text-center">
          <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">Contact</h2>
          <p className="text-lg mb-4">Let’s connect — open to collaboration, opportunities, and tech-driven conversations.</p>
          <p className="text-lg"><strong>Email:</strong> <a href="arpanpatra800188500@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">arpanpatra800188500@gmail.com</a></p>
          <p className="text-lg"><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/arpan-patra-6b0a37291/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">https://www.linkedin.com/in/arpan-patra-6b0a37291/</a></p>
        </section>
      </main>

      <footer className="bg-slate-800 dark:bg-black text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} Your Name. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default HomePage;