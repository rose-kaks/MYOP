import React, { useEffect } from 'react';

function FinalPortfolio({ user, ai }) {
  useEffect(() => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance("Your portfolio is ready! It's stunning!");
      window.speechSynthesis.speak(msg);
    }
  }, []);

  const generatePortfolioHTML = () => {
    const portfolioHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${user.name} - Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <style>
        :root {
            --bg: #0d0f18;
            --surface: rgba(20, 23, 40, 0.6);
            --text: #e2e8f0;
            --text-dim: #94a3b8;
            --primary: #a78bfa;
            --secondary: #ec4899;
            --accent: #10b981;
            --glow: 0 0 20px rgba(167, 139, 250, 0.4);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Inter', sans-serif;
            background: var(--bg);
            color: var(--text);
            background-image: 
                radial-gradient(circle at 10% 20%, rgba(167, 139, 250, 0.15) 0%, transparent 20%),
                radial-gradient(circle at 90% 80%, rgba(236, 72, 153, 0.15) 0%, transparent 20%);
            min-height: 100vh;
            overflow-x: hidden;
            position: relative;
        }

        body::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%230d0f18"/><circle cx="20" cy="20" r="1" fill="%23a78bfa20"/><circle cx="80" cy="80" r="1" fill="%23ec489920"/></svg>');
            pointer-events: none;
            opacity: 0.3;
        }

        .container { max-width: 1300px; margin: 0 auto; padding: 0 20px; }

        /* Hero */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .hero::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(167,139,250,0.1), rgba(236,72,153,0.1));
            backdrop-filter: blur(10px);
        }

        .hero-content {
            position: relative;
            z-index: 2;
        }

        .terminal-line {
            font-family: 'JetBrains Mono', monospace;
            font-size: 1.2rem;
            color: var(--accent);
            margin-bottom: 1rem;
            opacity: 0;
            animation: fadeIn 1s forwards;
        }

        .typing {
            overflow: hidden;
            border-right: 3px solid var(--accent);
            white-space: nowrap;
            animation: typing 3.5s steps(40, end) forwards, blink 0.8s infinite;
        }

        @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
        }

        @keyframes blink {
            50% { border-color: transparent; }
        }

        .hero h1 {
            font-size: 5.5rem;
            font-weight: 800;
            background: linear-gradient(90deg, #a78bfa, #ec4899, #10b981);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            margin: 20px 0;
            text-shadow: var(--glow);
        }

        .hero .title {
            font-size: 2.2rem;
            color: var(--text-dim);
            margin-bottom: 30px;
        }

        .glow-btn {
            background: rgba(167,139,250,0.15);
            color: #a78bfa;
            border: 1px solid rgba(167,139,250,0.4);
            padding: 14px 32px;
            border-radius: 50px;
            font-weight: 600;
            text-decoration: none;
            display: inline-block;
            transition: all 0.4s ease;
            backdrop-filter: blur(10px);
        }

        .glow-btn:hover {
            background: #a78bfa;
            color: #0d0f18;
            box-shadow: 0 0 30px rgba(167,139,250,0.6);
            transform: translateY(-3px);
        }

        /* Sections */
        .section {
            padding: 120px 0;
            position: relative;
        }

        .section-title {
            font-family: 'JetBrains Mono', monospace;
            font-size: 3rem;
            text-align: center;
            margin-bottom: 80px;
            color: var(--primary);
            position: relative;
        }

        .section-title::before {
            content: '// ';
            color: var(--accent);
        }

        .section-title::after {
            content: '';
            position: absolute;
            bottom: -15px;
            left: 50%;
            transform: translateX(-50%);
            width: 120px;
            height: 4px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            border-radius: 2px;
            box-shadow: var(--glow);
        }

        /* Glass Cards */
        .glass-card {
            background: var(--surface);
            border-radius: 20px;
            padding: 40px;
            border: 1px solid rgba(255,255,255,0.1);
            backdrop-filter: blur(16px);
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
        }

        .glass-card:hover {
            transform: translateY(-12px);
            box-shadow: 0 20px 40px rgba(167,139,250,0.2);
            border-color: var(--primary);
        }

        .glass-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
        }

        /* Bio */
        .bio-text {
            font-size: 1.5rem;
            line-height: 1.8;
            text-align: center;
            font-style: italic;
            background: linear-gradient(90deg, #e2e8f0, #a78bfa);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        /* Skills */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 20px;
            margin-top: 40px;
        }

        .skill-pill {
            background: rgba(167,139,250,0.1);
            border: 1px solid rgba(167,139,250,0.3);
            color: #d8b4fe;
            padding: 16px 24px;
            border-radius: 50px;
            text-align: center;
            font-weight: 600;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
        }

        .skill-pill:hover {
            background: rgba(167,139,250,0.25);
            transform: translateY(-8px) scale(1.05);
            box-shadow: 0 10px 25px rgba(167,139,250,0.3);
        }

        .skill-pill::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: rgba(167,139,250,0.4);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
        }

        .skill-pill:hover::after {
            width: 300px;
            height: 300px;
        }

        /* Projects */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
            gap: 30px;
            margin-top: 50px;
        }

        .project-card {
            background: var(--surface);
            border-radius: 20px;
            overflow: hidden;
            border: 1px solid rgba(255,255,255,0.08);
            transition: all 0.5s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .project-card:hover {
            transform: translateY(-15px);
            box-shadow: 0 25px 50px rgba(167,139,250,0.25);
        }

        .project-img {
            height: 200px;
            background: linear-gradient(45deg, #1e1b4b, #ec4899);
            position: relative;
            overflow: hidden;
        }

        .project-img::before {
            content: '></>';
            font-family: 'JetBrains Mono', monospace;
            font-size: 4rem;
            color: rgba(255,255,255,0.1);
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }

        .project-body {
            padding: 30px;
        }

        .project-title {
            font-size: 1.6rem;
            font-weight: 700;
            margin-bottom: 15px;
            color: var(--text);
        }

        .project-desc {
            color: var(--text-dim);
            line-height: 1.7;
        }

        /* Text Sections */
        .text-block {
            font-size: 1.2rem;
            line-height: 1.9;
            color: var(--text-dim);
        }

        .text-block strong {
            color: var(--primary);
        }

        /* Footer */
        .footer {
            padding: 100px 0 50px;
            text-align: center;
            background: rgba(13,15,24,0.8);
            backdrop-filter: blur(10px);
            margin-top: 100px;
        }

        .social-links a {
            display: inline-block;
            margin: 0 15px;
            padding: 12px 28px;
            background: rgba(167,139,250,0.15);
            color: #a78bfa;
            text-decoration: none;
            border-radius: 50px;
            border: 1px solid rgba(167,139,250,0.4);
            font-weight: 600;
            transition: all 0.4s;
        }

        .social-links a:hover {
            background: #a78bfa;
            color: #0d0f18;
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(167,139,250,0.4);
        }

        .made-with {
            margin-top: 40px;
            color: var(--text-dim);
            font-size: 0.95rem;
        }

        /* Animations */
        @keyframes fadeIn {
            to { opacity: 1; }
        }

        .fade-in {
            opacity: 0;
            animation: fadeIn 1.2s ease-out forwards;
        }

        @media (max-width: 768px) {
            .hero h1 { font-size: 3.5rem; }
            .section-title { font-size: 2.2rem; }
            .projects-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>

    <!-- Hero -->
    <header class="hero">
        <div class="container">
            <div class="hero-content">
                <p class="terminal-line fade-in" style="animation-delay: 0.5s">
                    <i class="fas fa-terminal"></i> Initializing portfolio.exe...
                </p>
                <p class="terminal-line fade-in typing" style="animation-delay: 1.5s; width: 0;">
                    const developer = "${user.name}";
                </p>
                <h1 class="fade-in" style="animation-delay: 3s;">${user.name}</h1>
                <p class="title fade-in" style="animation-delay: 3.5s;">${user.profession}</p>
                <a href="#projects" class="glow-btn fade-in" style="animation-delay: 4s;">Explore My Work →</a>
            </div>
        </div>
    </header>

    <!-- Bio -->
    <section class="section" id="about">
        <div class="container">
            <div class="glass-card fade-in">
                <p class="bio-text">"${ai?.bio || "Building the future, one line of code at a time."}"</p>
            </div>
        </div>
    </section>

    <!-- Skills -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">core.stack()</h2>
            <div class="skills-grid">
                ${ai?.skills?.map(skill => `
                    <div class="skill-pill fade-in">${skill}</div>
                `).join('') || '<div class="skill-pill">React</div><div class="skill-pill">TypeScript</div><div class="skill-pill">Node.js</div>'}
            </div>
        </div>
    </section>

    <!-- Projects -->
    <section class="section" id="projects">
        <div class="container">
            <h2 class="section-title">featured.projects</h2>
            <div class="projects-grid">
                ${ai?.projects?.map(project => `
                    <div class="project-card fade-in">
                        <div class="project-img"></div>
                        <div class="project-body">
                            <h3 class="project-title">${project.title}</h3>
                            <p class="project-desc">${project.desc}</p>
                        </div>
                    </div>
                `).join('') || `
                    <div class="project-card"><div class="project-img"></div><div class="project-body"><h3 class="project-title">Amazing Project</h3><p class="project-desc">Revolutionary app built with cutting-edge tech.</p></div></div>
                    <div class="project-card"><div class="project-img"></div><div class="project-body"><h3 class="project-title">Next-Gen Platform</h3><p class="project-desc">Scalable, performant, and beautiful.</p></div></div>
                `}
            </div>
        </div>
    </section>

    <!-- Passion -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">why.iCode()</h2>
            <div class="glass-card fade-in">
                <p class="text-block">
                    ${ai?.passion || "I don't just write code — I craft digital experiences that push boundaries, solve real problems, and inspire the next generation of builders. Every pixel, every line, every interaction is an opportunity to create something <strong>truly remarkable</strong>."}
                </p>
            </div>
        </div>
    </section>

    <!-- Journey -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">my.journey()</h2>
            <div class="glass-card fade-in">
                <p class="text-block">
                    ${ai?.journey || "From late-night debugging sessions to shipping production apps used by thousands — every challenge has been a lesson, every failure a setup for a stronger comeback. This isn't just a career. It's evolution."}
                </p>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="social-links">
                ${user.github ? `<a href="${user.github}" target="_blank">GitHub</a>` : ''}
                <a href="#hero">Back to Top</a>
            </div>
            <p class="made-with">
                Built with <i class="fas fa-heart text-pink-500"></i> using MYOP — Your voice. Your code. Your legacy.
            </p>
        </div>
    </footer>

    <script>
        // Trigger animations on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in').forEach(el => {
            el.style.opacity = 0;
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s ease';
            observer.observe(el);
        });
    </script>
</body>
</html>`;
    return portfolioHTML;
  };

  // === ALL YOUR ORIGINAL FUNCTIONS UNCHANGED ===
  const downloadPortfolio = () => {
    const html = generatePortfolioHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${user.name.toLowerCase().replace(/\s/g, '-')}-portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const openInNewTab = () => {
    const html = generatePortfolioHTML();
    const newWindow = window.open('', '_blank');
    newWindow.document.write(html);
    newWindow.document.close();
  };

  const deployToNetlify = () => {
    const html = generatePortfolioHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://app.netlify.com/drop';
    form.enctype = 'multipart/form-data';
    form.target = '_blank';
    const input = document.createElement('input');
    input.type = 'file';
    input.name = 'file';
    const file = new File([blob], `${user.name.toLowerCase().replace(/\s/g, '-')}-portfolio.html`, { type: 'text/html' });
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    input.files = dataTransfer.files;
    form.appendChild(input);
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  };

  return (
    <div className="screen bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-6xl font-extrabold mb-6 gradient-text">
          Your Portfolio is Ready! 
        </h1>
        
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Your beautiful, responsive portfolio website has been generated. Choose how you'd like to use it:
        </p>

        <div className="space-y-4 mb-8">
          <button onClick={downloadPortfolio} className="btn-primary w-full max-w-md mx-auto block">
            Download HTML File
          </button>
          <button onClick={openInNewTab} className="btn-secondary w-full max-w-md mx-auto block">
            Open in New Tab
          </button>
          <button onClick={deployToNetlify} className="w-full max-w-md mx-auto block px-8 py-4 text-xl font-bold rounded-full transition duration-300 transform bg-green-600 text-white hover:bg-green-700 shadow-lg">
            Deploy to Netlify (Free Hosting)
          </button>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-purple-medium max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-purple-300 mb-4">Deployment Instructions:</h3>
          <div className="text-left space-y-3 text-gray-300">
            <p><strong>Option 1 - Netlify Drop:</strong> Click "Deploy to Netlify" above for instant free hosting</p>
            <p><strong>Option 2 - Manual Upload:</strong> Download the HTML file and drag it to <a href="https://app.netlify.com/drop" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-pink-400">Netlify Drop</a></p>
            <p><strong>Option 3 - GitHub Pages:</strong> Upload to a GitHub repository and enable GitHub Pages</p>
            <p><strong>Option 4 - Any Web Host:</strong> Upload the HTML file to any web hosting service</p>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-3xl font-bold text-purple-300 mb-6">Live Preview</h3>
          <div className="border-4 border-purple-500 rounded-xl overflow-hidden shadow-2xl">
            <iframe
              srcDoc={generatePortfolioHTML()}
              style={{ width: '100%', height: '700px', border: 'none' }}
              title="Portfolio Live Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinalPortfolio;