import React, { useState, useEffect, useRef, useCallback } from 'react';

function FreeTalk({ onTranscript, onGenerate }) {
  const [isRecording, setIsRecording] = useState(false);
  const [text, setText] = useState('');
  const [liveInterim, setLiveInterim] = useState('');

  const recognitionRef = useRef(null);
  const baseTextLengthRef = useRef(0);

  // Initialize Speech Recognition API
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("Browser does not support speech recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true; 
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }

      const newText = currentTranscript.substring(baseTextLengthRef.current);
      setLiveInterim(newText);

      if (event.results[event.results.length - 1].isFinal) {
        const finalSegment = event.results[event.results.length - 1][0].transcript;
        setText(prev => prev + finalSegment + ' ');
        baseTextLengthRef.current += finalSegment.length;
        setLiveInterim('');
      }
    };

    recognition.onerror = (e) => {
      console.error("Speech error:", e.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      if(liveInterim.trim()) {
        setText(prev => prev + liveInterim + ' ');
      }
      setLiveInterim('');
      setIsRecording(false);
    };

    try {
      // Start then stop immediately to authorize mic and keep the listener active
      recognition.start();
      recognition.stop();
    } catch(e) {
      console.log("Recognition initialization error ignored:", e.message);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startRecording = useCallback(() => {
    if (isRecording) return;
    try {
      recognitionRef.current?.start();
      setIsRecording(true);
      baseTextLengthRef.current = (text + liveInterim).trim().length; 
    } catch(e) {
      console.log("Start recording error ignored:", e.message);
    }
  }, [isRecording, text, liveInterim]);

  const stopRecording = useCallback(() => {
    if (!isRecording) return;
    recognitionRef.current?.stop();
    setIsRecording(false);
  }, [isRecording]);

  // Keyboard controls (Space bar PTT)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && !isRecording) {
        e.preventDefault();
        startRecording();
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'Space' && isRecording) {
        e.preventDefault();
        stopRecording();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isRecording, startRecording, stopRecording]);

  const generate = () => {
    const finalTranscript = (text + liveInterim).trim();
    if (finalTranscript) {
      onTranscript(finalTranscript);
      onGenerate();
    }
  };

  const currentDisplay = (text + liveInterim).trim();

  return (
    <div className="screen bg-gray-900">
      <h1 className="text-5xl mt-12 mb-4 gradient-text">Hold SPACE and tell me your entire story</h1>
      <p className="text-xl max-w-3xl text-gray-300 mb-8">
        Your journey, projects, passions, struggles, dreams — speak freely.<br />
        <span className="font-semibold text-purple-400">Hold SPACE to talk • Release to pause</span>
      </p>

      <div className={`px-8 py-4 rounded-full font-bold text-lg transition duration-500 shadow-lg ${
        isRecording 
        ? 'bg-red-600 text-white mic-recording' 
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      }`}>
        {isRecording ? '● Recording… (release SPACE)' : 'Hold SPACE to speak'}
      </div>

      <div 
        className="mt-8 mb-8 p-6 sm:p-8 max-w-4xl w-full min-h-60 rounded-xl text-left shadow-inner overflow-y-auto border border-purple-medium"
        style={{ background: 'rgba(0,0,0,0.4)', fontSize: '1.2rem', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}
      >
        {currentDisplay || <span className="opacity-50">Your story will appear here as you speak...</span>}
      </div>

      <button
        onClick={generate}
        disabled={!currentDisplay}
        className={`btn-primary ${!currentDisplay ? 'btn-disabled' : ''}`}
      >
        {currentDisplay ? 'Generate My Portfolio →' : 'Speak first, then click'}
      </button>
    </div>
  );
}

export default FreeTalk;