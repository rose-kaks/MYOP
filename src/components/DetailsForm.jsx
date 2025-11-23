import React, { useState } from 'react';

function DetailsForm({ onNext }) {
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [github, setGithub] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ name, profession, github });
  };

  const isFormValid = name.trim() && profession.trim() && github.trim();

  return (
    <div className="screen bg-gray-900">
      <h1 className="text-5xl mt-12 mb-4 gradient-text">Tell Us About You</h1>
      <p className="text-xl max-w-2xl text-gray-300 mb-8">This information will be used for the page header and links.</p>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder="Your Name (e.g., Alex Johnson)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
            required
          />
          <input
            type="text"
            placeholder="Your Profession/Title (e.g., Senior Software Engineer)"
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className="form-input"
            required
          />
          <input
            type="url"
            placeholder="GitHub URL (e.g., https://github.com/yourhandle)"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="form-input"
            required
          />
          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full px-8 py-3 text-lg font-bold rounded-full transition duration-300 transform ${
              isFormValid ? 'btn-secondary' : 'btn-disabled'
            }`}
          >
            Next: Start Speaking →
          </button>
        </form>
      </div>
    </div>
  );
}

export default DetailsForm;