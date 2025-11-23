import React, { useState } from 'react';
import IntroScreen from './components/IntroScreen';
import DetailsForm from './components/DetailsForm';
import FreeTalk from './components/FreeTalk';
import Generating from './components/Generating';
import FinalPortfolio from './components/FinalPortfolio';

function App() {
  const [stage, setStage] = useState('intro');
  const [userData, setUserData] = useState({});
  const [spokenText, setSpokenText] = useState('');
  const [structuredData, setStructuredData] = useState(null);

  const go = (next, data) => {
    setUserData(prev => ({ ...prev, ...data }));
    setStage(next);
  };

  return (
    <div className="min-h-screen">
      {stage === 'intro' && <IntroScreen onStart={() => setStage('details')} />}
      {stage === 'details' && <DetailsForm onNext={(d) => go('freetalk', d)} />}
      {stage === 'freetalk' && (
        <FreeTalk
          onTranscript={setSpokenText}
          onGenerate={() => setStage('generating')}
        />
      )}
      {stage === 'generating' && (
        <Generating
          spokenText={spokenText}
          onComplete={(data) => {
            setStructuredData(data);
            setStage('portfolio');
          }}
        />
      )}
      {stage === 'portfolio' && (
        <FinalPortfolio user={userData} ai={structuredData} />
      )}
    </div>
  );
}

export default App;