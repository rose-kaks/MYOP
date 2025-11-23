// src/components/PortfolioGenerator.jsx
import { useEffect, useState } from 'react';
import html2canvas from 'html2canvas';

export default function PortfolioGenerator({ answers }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const utter = new SpeechSynthesisUtterance("Congratulations! Here is your stunning new portfolio!");
    window.speechSynthesis.speak(utter);
  }, []);

  const downloadPortfolio = () => {
    html2canvas(document.querySelector("#final-portfolio"), {
      scale: 2,
      useCORS: true,
      backgroundColor: '#0a0a1f'
    }).then(canvas => {
      const link = document.createElement('a');
      link.download = `${answers.whats_your_full_name || 'My'}-Portfolio.png`;
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const name = answers.whats_your_full_name || "Alex Rivera";
  const title = answers.what_do_you_do || "Full-Stack Developer";
  const bio = answers.tell_me_one_sentence_about_yourself || "I build beautiful, fast, and user-centered digital experiences.";
  const skills = answers.name_your_top_3_skills?.split(',').map(s => s.trim()).filter(Boolean) || ["React", "TypeScript", "UI/UX Design"];
  const project = answers.tell_me_about_your_best_project || "E-Commerce Platform – Built with React, Node.js & Stripe. Increased sales by 240%.";
  const link = answers.your_github_or_portfolio_link || "github.com/alexrivera";

  return (
    <div id="final-portfolio" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1f 0%, #1a1a3a 50%, #2a0a3a 100%)',
      color: '#e0e0ff',
      fontFamily: '"Space Grotesk", sans-serif',
      padding: '2rem 1rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)',
        pointerEvents: 'none'
      }}></div>

      <header style={{ textAlign: 'center', padding: '6rem 2rem 4rem', position: 'relative' }}>
        <h1 style={{
          fontSize: '5.5rem',
          fontWeight: '800',
          background: 'linear-gradient(90deg, #a78bfa, #ec4899)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: '0 0 1rem'
        }}>{name}</h1>
        <p style={{ fontSize: '2.2rem', opacity: 0.9, margin: '0.5rem 0' }}>{title}</p>
        <p style={{ fontSize: '1.4rem', maxWidth: '800px', margin: '2rem auto', opacity: 0.85, lineHeight: '1.7' }}>
          {bio}
        </p>
      </header>

      <section style={{ maxWidth: '1100px', margin: '0 auto 4rem', padding: '0 2rem' }}>
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '3rem', color: '#c4b5fd' }}>Skills</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          {skills.map((skill, i) => (
            <span key={i} style={{
              background: 'rgba(167, 139, 250, 0.2)',
              color: '#c4b5fd',
              padding: '0.8rem 2rem',
              borderRadius: '50px',
              fontWeight: '600',
              border: '1px solid #a78bfa',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s',
              cursor: 'default'
            }}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: '900px', margin: '0 auto 6rem', padding: '0 2rem' }}>
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '3rem', color: '#c4b5fd' }}>Featured Project</h2>
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          padding: '3rem',
          borderRadius: '24px',
          border: '1px solid rgba(167, 139, 250, 0.3)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
        }}>
          <p style={{ fontSize: '1.5rem', lineHeight: '1.8', textAlign: 'center' }}>
            <strong style={{ color: '#ec4899' }}>→</strong> {project}
          </p>
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <p style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Let's connect</p>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={link.startsWith('http') ? link : 'https://' + link} target="_blank" rel="noopener noreferrer"
            style={{ color: '#a78bfa', fontSize: '1.4rem', textDecoration: 'none', fontWeight: '600' }}>
            {link.replace('https://', '').replace('http://', '')}
          </a>
        </div>

        {/* Action Buttons */}
        <div style={{ marginTop: '4rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={downloadPortfolio} style={{
            padding: '1rem 2.5rem',
            fontSize: '1.2rem',
            background: '#ec4899',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4)'
          }}>
            Download as Image
          </button>
          <button onClick={copyLink} style={{
            padding: '1rem 2.5rem',
            fontSize: '1.2rem',
            background: copied ? '#34d399' : '#a78bfa',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            {copied ? 'Copied!' : 'Copy Share Link'}
          </button>
        </div>

        <p style={{ marginTop: '4rem', opacity: 0.7, fontSize: '1.1rem' }}>
          Made in seconds with <strong style={{ color: '#ec4899' }}>MYOP</strong> — Your Voice-Powered Portfolio Builder
        </p>
      </footer>
    </div>
  );
}