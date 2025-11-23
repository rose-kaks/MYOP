import React from 'react';

function IntroScreen({ onStart }) {
  return (
    <div className="screen bg-gray-900">
      <div className="flex-grow flex flex-col justify-center">
        <h1 className="text-6xl font-extrabold mb-4 gradient-text">
          MYOP: Make Your Own Portfolio
        </h1>
        <p className="text-xl mb-10 max-w-2xl text-gray-300">
          Tell your story, projects, and skills to Gemini, and instantly generate a beautiful personal portfolio page.
        </p>
        <button
          onClick={onStart}
          className="btn-primary"
        >
          Start My Voice Portfolio →
        </button>
      </div>
      <p className="text-sm opacity-70 mt-8">Powered by Gemini & Web Speech API</p>
    </div>
  );
}

export default IntroScreen;