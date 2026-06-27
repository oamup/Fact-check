import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import './FactChecker.css';

export default function FactChecker({ onFactCheck, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onFactCheck(text);
    }
  };

  return (
    <div className="fact-checker glass-container animate-fade-in">
      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a claim here to fact-check..."
            className="text-input"
            disabled={isLoading}
          />
        </div>
        <div className="action-row">
          <button
            type="submit"
            className={`submit-btn ${isLoading ? 'loading' : ''}`}
            disabled={!text.trim() || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="icon spin" size={20} />
                Analyzing Claim...
              </>
            ) : (
              <>
                <Search className="icon" size={20} />
                Verify Truth
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
