import React, { useState } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import FactChecker from './components/FactChecker'
import ResultDisplay from './components/ResultDisplay'
import { ShieldCheck, AlertCircle } from 'lucide-react'
import './App.css'


const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFactCheck = async (text) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      const prompt = `You are a professional fact-checker. Fact-check the following claim or text thoroughly.
      
      Return your response STRICTLY as a valid JSON object with NO markdown formatting, NO backticks, and NO extra text outside the JSON.
      
      The JSON object must have exactly these keys:
      - "truthfulness": Must be exactly one of "True", "False", or "Mixed".
      - "summary": A concise one-sentence summary of your finding.
      - "explanation": A detailed explanation of why it is true, false, or mixed, providing context and facts.
      - "sources": An array of strings representing reliable sources or reference points.

      Text to fact-check: "${text}"`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let textResponse = response.text();
      

      textResponse = textResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
      
      const parsedResult = JSON.parse(textResponse);
      setResult(parsedResult);
    } catch (err) {
      console.error('Error during fact check:', err);
      setError('An error occurred while verifying the claim. The API might be unavailable or the response was malformed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-wrapper animate-fade-in">
      <header className="header">
        <ShieldCheck size={48} color="#818cf8" style={{ marginBottom: '1rem' }} />
        <h1 className="title">Veritas AI</h1>
        <p className="subtitle">Instant fact-checking powered by Gemini</p>
      </header>

      <main className="main-content">
        <FactChecker onFactCheck={handleFactCheck} isLoading={isLoading} />
        
        {error && (
          <div className="error-banner glass-container">
            <AlertCircle color="#ef4444" />
            <p>{error}</p>
          </div>
        )}

        <ResultDisplay result={result} />
      </main>
    </div>
  )
}

export default App
