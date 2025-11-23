import { useEffect, useState, useRef } from 'react';

export default function QuestionScreen({ question, questionNumber, totalQuestions, onAnswer }) {
  const [isListening, setIsListening] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState(''); // Fresh per question!
  const recognitionRef = useRef(null);

  const speak = (text) => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    speak(question);
    setCurrentAnswer(''); // Clear previous answer
  }, [question]);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (e) => {
        const transcript = Array.from(e.results)
          .map(result => result[0].transcript)
          .join('');
        setCurrentAnswer(transcript);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      if (currentAnswer.trim()) {
        onAnswer(currentAnswer.trim());
      }
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    const handler = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        toggleListening();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isListening, currentAnswer]);

  const submitAnswer = () => {
    const final = currentAnswer.trim();
    if (final) onAnswer(final);
  };

  return (
    <div className="question-container">
      <div className="progress">Question {questionNumber} / {totalQuestions}</div>
      <h2>{question}</h2>

      <div className={`mic ${isListening ? 'active' : ''}`} onClick={toggleListening}>
        <div className="mic-icon">{isListening ? 'Recording' : 'Microphone'}</div>
        <p>{isListening ? 'Listening... Press SPACE to stop' : 'Press SPACE to speak'}</p>
      </div>

      {currentAnswer && (
        <div className="transcript">
          You said: <strong>{currentAnswer}</strong>
        </div>
      )}

      <div style={{ marginTop: '2rem', width: '80%', maxWidth: '600px' }}>
        <textarea
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Or type here if mic doesn't work..."
          rows={3}
          style={{
            width: '100%',
            padding: '1rem',
            fontSize: '1.2rem',
            borderRadius: '12px',
            border: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: 'white'
          }}
        />
        <button onClick={submitAnswer} style={{
          marginTop: '1rem',
          padding: '1rem 3rem',
          fontSize: '1.3rem',
          background: '#bb86fc',
          color: 'black',
          border: 'none',
          borderRadius: '12px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          Next →
        </button>
      </div>
    </div>
  );
}