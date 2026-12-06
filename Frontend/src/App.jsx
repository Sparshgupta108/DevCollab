import { useState } from 'react';
import './App.css';

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleReview() {
    if (!code.trim()) {
      setError('Please paste your code first.');
      return;
    }

    setLoading(true);
    setError('');
    setReview('');

    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/ai/get-review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language }),
      });

      const result = await response.text();
      if (!response.ok) throw new Error(result || 'Code review failed.');
      setReview(result);
    } catch (err) {
      console.error('Review error:', err);
      setError(err.message || 'Unable to process the review. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Clipboard error:', err);
      setError('Clipboard access is unavailable in this browser.');
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <span>Dev<span className="accent">Collab</span></span>
        </div>
        <span className="nav-tag">AI CODE REVIEWER</span>
        <div className="status"><span className="status-dot"></span>AI Assistant</div>
      </header>

      <main className="main-container">
        <section className="hero">
          <span className="eyebrow">YOUR AI-POWERED CODE ASSISTANT</span>
          <h1>Write better code.<br /><span className="gradient-text">Ship with confidence.</span></h1>
          <p>Get instant feedback, identify bugs, and improve your code with AI.</p>
        </section>

        <section className="workspace">
          <div className="panel editor-panel">
            <div className="panel-header">
              <div>
                <span className="panel-title">Code Editor</span>
                <span className="panel-subtitle">Paste your code below</span>
              </div>
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </div>

            <textarea
              className="code-input"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your code here..."
              spellCheck="false"
            />

            <div className="editor-footer">
              <span>{code.split('\n').length} lines</span>
              <div className="editor-actions">
                <button className="clear-button" onClick={() => { setCode(''); setReview(''); setError(''); }}>Clear code</button>
                <button className="clear-button" onClick={() => copyText(code)} disabled={!code}>Copy code</button>
              </div>
            </div>

            <button className="review-button" onClick={handleReview} disabled={loading}>
              {loading ? 'Analyzing your code...' : '✦ Review My Code'}
            </button>
          </div>

          <div className="panel result-panel">
            <div className="panel-header">
              <div>
                <span className="panel-title">AI Code Review</span>
                <span className="panel-subtitle">Your intelligent code assistant</span>
              </div>
              <span className="ai-badge">✦ AI</span>
            </div>

            <div className="review-content">
              {loading ? (
                <div className="empty-state"><div className="loader"></div><h3>Analyzing your code...</h3><p>Finding bugs and improvements.</p></div>
              ) : error ? (
                <div className="error-message">{error}</div>
              ) : review ? (
                <div className="report">
                  <div className="report-section">
                    <div className="section-heading">
                      <h3>Code Review Result</h3>
                      <button className="clear-button" onClick={() => copyText(review)}>Copy Review</button>
                    </div>
                    <div className="report-description review-text">{review}</div>
                  </div>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">✦</div>
                  <h3>Your review will appear here</h3>
                  <p>Paste your code and click Review My Code to get your AI-powered review.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <footer>DevCollab · Built for developers, powered by AI.</footer>
      </main>
    </div>
  );
}

export default App;
