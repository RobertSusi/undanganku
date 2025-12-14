
import { useState, useEffect } from 'react';
import './App.css';

// Dummy Data
const EVENT_DETAILS = {
  hostName: "Isabella's",
  age: "21st",
  date: "2025-12-31T20:00:00",
  dateString: "New Year's Eve, Dec 31st, 2025",
  time: "8:00 PM",
  location: "Skyline Lounge, Metropolis",
  mapLink: "https://maps.google.com"
};

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [rsvpData, setRsvpData] = useState({ name: '', guests: 1, attending: 'yes' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  function calculateTimeLeft() {
    const difference = +new Date(EVENT_DETAILS.date) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft as { days: number, hours: number, minutes: number, seconds: number };
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  const handleOpen = () => {
    setIsOpen(true);
    // Play music here if requested, but avoiding for now to keep it less intrusive
  };

  const handleRsvpChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRsvpData(prev => ({ ...prev, [name]: value }));
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log("RSVP Submitted:", rsvpData);
    setIsSubmitted(true);
  };

  if (!isOpen) {
    return (
      <div className="landing-screen" onClick={handleOpen}>
        <div className="landing-content">
          <p className="pre-title">You are invited to</p>
          <h1 className="landing-title">{EVENT_DETAILS.hostName} <br /> {EVENT_DETAILS.age} Birthday</h1>
          <p className="click-instruction">Tap to Open</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container fade-in">
      <header className="hero">
        <div className="ornament-top"></div>
        <p className="sub-heading">Please join us for</p>
        <h1 className="main-title">{EVENT_DETAILS.hostName} {EVENT_DETAILS.age}</h1>
        <div className="divider"></div>
        <p className="celebration-text">A Night of Elegance & Celebration</p>
      </header>
      
      <section className="details">
        <div className="detail-item">
          <h3>When</h3>
          <p>{EVENT_DETAILS.dateString}</p>
          <p>{EVENT_DETAILS.time}</p>
        </div>
        <div className="detail-item">
          <h3>Where</h3>
          <p>{EVENT_DETAILS.location}</p>
          <a href={EVENT_DETAILS.mapLink} target="_blank" rel="noreferrer" className="map-link">View Map</a>
        </div>
      </section>

      <section className="countdown">
        <h2>Countdown to the Party</h2>
        <div className="timer">
          <div className="time-box"><span>{timeLeft.days || 0}</span><label>Days</label></div>
          <div className="time-box"><span>{timeLeft.hours || 0}</span><label>Hours</label></div>
          <div className="time-box"><span>{timeLeft.minutes || 0}</span><label>Mins</label></div>
          <div className="time-box"><span>{timeLeft.seconds || 0}</span><label>Secs</label></div>
        </div>
      </section>

      <section className="rsvp">
        <div className="rsvp-card">
          <h2>RSVP</h2>
          {!isSubmitted ? (
            <form onSubmit={handleRsvpSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={rsvpData.name} 
                  onChange={handleRsvpChange} 
                  required 
                  placeholder="Enter your full name" 
                />
              </div>
              <div className="form-group">
                <label>Number of Guests</label>
                <select name="guests" value={rsvpData.guests} onChange={handleRsvpChange}>
                  <option value="1">1 (Just me)</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </div>
              <div className="form-group">
                <label>Will you attend?</label>
                <div className="radio-group">
                  <label><input type="radio" name="attending" value="yes" checked={rsvpData.attending === 'yes'} onChange={handleRsvpChange} /> Joyfully</label>
                  <label><input type="radio" name="attending" value="no" checked={rsvpData.attending === 'no'} onChange={handleRsvpChange} /> Regretfully</label>
                </div>
              </div>
              <button type="submit" className="submit-btn">Send RSVP</button>
            </form>
          ) : (
            <div className="thank-you-message">
              <h3>Thank You!</h3>
              <p>Your response has been recorded. We can't wait to see you!</p>
            </div>
          )}
        </div>
      </section>
      
      <footer className="footer">
        <p>&copy; 2025 Celebration Inc.</p>
      </footer>
    </div>
  );
}

export default App;
