import { useState, useEffect } from 'react'
import './App.css'

const API_URL = "http://13.51.94.153:5000";

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [error, setError] = useState('');
  const [animate, setAnimate] = useState(false);
  const [visitors, setVisitors] = useState([]);
  const [showVisitors, setShowVisitors] = useState(false);

  // Fetch visitors
  const fetchVisitors = async () => {
    try {
      const res = await fetch(`${API_URL}/api/visitors`);
      const data = await res.json();
      setVisitors(data.visitors);
    } catch {
      console.log('Could not fetch visitors');
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  const handleGreet = async () => {
    if (!name.trim()) {
      setError('Please enter your name!');
      return;
    }
    setError('');
    setLoading(true);
    setGreeting('');
    setAnimate(false);

    try {
      const res = await fetch(`${API_URL}/api/greet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      setGreeting(data.greeting);
      setTime(data.time);
      setShowConfetti(true);
      setTimeout(() => setAnimate(true), 100);
      setTimeout(() => setShowConfetti(false), 3000);
      fetchVisitors(); // refresh visitors list
    } catch {
      setError('Could not connect to backend!');
    } finally {
      setLoading(false);
    }
  };

  const confettiPieces = Array.from({ length: 40 }, (_, i) => i);

  return (
    <div style={styles.container}>

      {/* Confetti */}
      {showConfetti && (
        <div style={styles.confettiContainer}>
          {confettiPieces.map(i => (
            <div key={i} style={{
              ...styles.confetti,
              left: `${Math.random() * 100}%`,
              backgroundColor: ['#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#ff6bff'][i % 5],
              animationDuration: `${0.8 + Math.random() * 1.5}s`,
              animationDelay: `${Math.random() * 0.5}s`,
              width: `${6 + Math.random() * 8}px`,
              height: `${6 + Math.random() * 8}px`,
            }} />
          ))}
        </div>
      )}

      {/* Main Card */}
      <div style={styles.card}>
        <h1 style={styles.title}>👋 Greeter App</h1>
        <p style={styles.subtitle}>Enter your name and get a special greeting!</p>

        <input
          style={styles.input}
          type="text"
          placeholder="Your name..."
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleGreet()}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          style={loading ? styles.buttonLoading : styles.button}
          onClick={handleGreet}
          disabled={loading}
        >
          {loading ? '✨ Greeting...' : '🎉 Greet Me!'}
        </button>

        {greeting && (
          <div style={{
            ...styles.greetingBox,
            opacity: animate ? 1 : 0,
            transform: animate ? 'translateY(0)' : 'translateY(20px)',
          }}>
            <p style={styles.greetingText}>{greeting}</p>
            <p style={styles.timeText}>⏰ Server time: {time}</p>
          </div>
        )}

        {/* Visitors Section */}
        <div style={styles.visitorsSection}>
          <button
            style={styles.toggleButton}
            onClick={() => setShowVisitors(!showVisitors)}
          >
            {showVisitors ? '🙈 Hide' : '👀 Show'} Visitors ({visitors.length})
          </button>

          {showVisitors && (
            <div style={styles.visitorsList}>
              {visitors.length === 0 ? (
                <p style={styles.noVisitors}>No visitors yet. Be the first! 🌟</p>
              ) : (
                [...visitors].reverse().map((v, i) => (
                  <div key={i} style={styles.visitorItem}>
                    <span style={styles.visitorName}>👤 {v.name}</span>
                    <span style={styles.visitorTime}>{v.date} {v.time}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', sans-serif",
    overflow: 'hidden',
    position: 'relative',
    padding: '20px',
    boxSizing: 'border-box',
  },
  card: {
    background: 'white',
    borderRadius: '24px',
    padding: '48px 40px',
    width: '100%',
    maxWidth: '440px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    textAlign: 'center',
    zIndex: 1,
  },
  title: {
    fontSize: '2.2rem',
    margin: '0 0 8px',
    color: '#333',
  },
  subtitle: {
    color: '#888',
    marginBottom: '32px',
    fontSize: '1rem',
  },
  input: {
    width: '100%',
    padding: '14px 18px',
    fontSize: '1rem',
    borderRadius: '12px',
    border: '2px solid #e0e0e0',
    outline: 'none',
    boxSizing: 'border-box',
    marginBottom: '12px',
  },
  button: {
    width: '100%',
    padding: '14px',
    fontSize: '1.1rem',
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '8px',
  },
  buttonLoading: {
    width: '100%',
    padding: '14px',
    fontSize: '1.1rem',
    borderRadius: '12px',
    border: 'none',
    background: '#ccc',
    color: 'white',
    cursor: 'not-allowed',
    fontWeight: 'bold',
    marginTop: '8px',
  },
  greetingBox: {
    marginTop: '28px',
    padding: '20px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, #f5f7fa, #e8ecf1)',
    transition: 'all 0.5s ease',
  },
  greetingText: {
    fontSize: '1.2rem',
    color: '#333',
    fontWeight: '600',
    margin: '0 0 8px',
  },
  timeText: {
    fontSize: '0.85rem',
    color: '#999',
    margin: 0,
  },
  error: {
    color: '#ff4444',
    fontSize: '0.9rem',
    margin: '4px 0 8px',
  },
  visitorsSection: {
    marginTop: '24px',
    borderTop: '1px solid #eee',
    paddingTop: '20px',
  },
  toggleButton: {
    background: 'none',
    border: '2px solid #667eea',
    color: '#667eea',
    borderRadius: '10px',
    padding: '8px 20px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  visitorsList: {
    marginTop: '16px',
    maxHeight: '200px',
    overflowY: 'auto',
    textAlign: 'left',
  },
  visitorItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    marginBottom: '8px',
    borderRadius: '10px',
    background: '#f9f9f9',
    border: '1px solid #eee',
  },
  visitorName: {
    fontWeight: '600',
    color: '#333',
  },
  visitorTime: {
    fontSize: '0.75rem',
    color: '#999',
  },
  noVisitors: {
    color: '#aaa',
    textAlign: 'center',
  },
  confettiContainer: {
    position: 'fixed',
    top: 0, left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 999,
  },
  confetti: {
    position: 'absolute',
    top: '-10px',
    borderRadius: '2px',
    animation: 'fall linear forwards',
  },
}

export default App