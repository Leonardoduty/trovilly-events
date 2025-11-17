import React, { useState } from 'react';
import { Calendar, DollarSign, Gift, Trophy, Users, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import './App.css';

export default function EventsPage() {
  const [expandedCard, setExpandedCard] = useState(null);

  const featuredEvent = {
    id: 1,
    name: "1st Trovilly Global Grand Prix",
    tagline: "30 Days. 7 Formats. Unlimited Excitement.",
    date: "1st April - 30th April 2026",
    mode: "Virtual",
    fees: "FREE",
    description: "A pure league-based format with a proper Global Points Table. 30-Days wide tournament with not 1, not 2, but 7 different debating formats! Some of them which you haven't even heard of! Testing Versatility, creativity, and argument creation!",
    perks: [
      "7 different unique debate formats",
      "League-style points table system",
      "Global recognition and rankings",
      "Full training sessions included",
      "Practice mocks before each round",
      "Cash prizes for top performers",
      "Letters of Recommendation (LORs)",
      "Skill development courses",
      "Networking with global debaters",
      "SURPRISE gift for ALL participants"
    ],
    amenities: [
      "AI-powered unbiased judging",
      "Double-blind evaluation system",
      "Real-time leaderboard updates",
      "Professional feedback on every debate",
      "24/7 support throughout the event",
      "Recordings of your debates",
      "Certificate of participation",
      "Community access post-event"
    ],
    suitable: "Whether you are an experienced pro, a beginner, or a working professional, a challenge is guaranteed!",
    featured: true
  };

  const upcomingEvents = [
    { id: 2, name: "Coming Soon", status: "upcoming" },
    { id: 3, name: "Coming Soon", status: "upcoming" },
    { id: 4, name: "Coming Soon", status: "upcoming" }
  ];

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="events-page">

      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Trovilly</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#events" className="active">Events</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>


      <div className="main-content">
        <div className="container">

          <div className="page-header">
            <h1 className="page-title">Our Events</h1>
            <p className="page-subtitle">
              Join the most exciting debate tournaments globally
            </p>
          </div>


          <div className="featured-section">
            <div className="section-header">
              <Trophy className="section-icon" size={32} />
              <h2>Featured Event</h2>
            </div>


            <div className="featured-card-wrapper">
              <div className="featured-card-glow"></div>
              <div className="featured-card">

                <div className="featured-badge">
                  🌟 FEATURED
                </div>

 
                <div className="card-header">
                  <h3 className="event-title">{featuredEvent.name}</h3>
                  <p className="event-tagline">{featuredEvent.tagline}</p>
                </div>

 
                <div className="info-grid">
                  <div className="info-card">
                    <Calendar className="info-icon" size={24} />
                    <div>
                      <p className="info-label">Date</p>
                      <p className="info-value">{featuredEvent.date}</p>
                    </div>
                  </div>
                  <div className="info-card">
                    <Zap className="info-icon info-icon-green" size={24} />
                    <div>
                      <p className="info-label">Mode</p>
                      <p className="info-value">{featuredEvent.mode}</p>
                    </div>
                  </div>
                  <div className="info-card">
                    <DollarSign className="info-icon info-icon-yellow" size={24} />
                    <div>
                      <p className="info-label">Fees</p>
                      <p className="info-value-free">{featuredEvent.fees}</p>
                    </div>
                  </div>
                </div>


                <p className="event-description">
                  {featuredEvent.description}
                </p>


                <div className={`expandable-section ${expandedCard === featuredEvent.id ? 'expanded' : ''}`}>
                  <div className="expandable-content">
 
                    <div className="detail-section">
                      <div className="detail-header">
                        <Gift className="detail-icon" size={24} />
                        <h4>What You Get</h4>
                      </div>
                      <div className="detail-grid">
                        {featuredEvent.perks.map((perk, idx) => (
                          <div key={idx} className="detail-item detail-item-pink">
                            <div className="bullet"></div>
                            <p>{perk}</p>
                          </div>
                        ))}
                      </div>
                    </div>

   
                    <div className="detail-section">
                      <div className="detail-header">
                        <Users className="detail-icon detail-icon-blue" size={24} />
                        <h4>Event Features</h4>
                      </div>
                      <div className="detail-grid">
                        {featuredEvent.amenities.map((amenity, idx) => (
                          <div key={idx} className="detail-item detail-item-blue">
                            <div className="bullet bullet-blue"></div>
                            <p>{amenity}</p>
                          </div>
                        ))}
                      </div>
                    </div>

             
                    <div className="suitable-box">
                      <p>💡 {featuredEvent.suitable}</p>
                    </div>
                  </div>
                </div>

                
                <div className="action-buttons">
                  <button
                    onClick={() => toggleCard(featuredEvent.id)}
                    className="btn-secondary"
                  >
                    {expandedCard === featuredEvent.id ? (
                      <>
                        <ChevronUp size={20} />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown size={20} />
                        View Full Details
                      </>
                    )}
                  </button>
                  <button className="btn-primary">
                    Register Now! 🚀
                  </button>
                </div>
              </div>
            </div>
          </div>

        
          <div className="upcoming-section">
            <h2 className="section-title">Upcoming Events</h2>
            <div className="upcoming-grid">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="upcoming-card-wrapper">
                  <div className="upcoming-card-glow"></div>
                  <div className="upcoming-card">
                    <div className="upcoming-icon">
                      <Trophy size={40} />
                    </div>
                    <h3 className="upcoming-title">{event.name}</h3>
                    <p className="upcoming-text">Stay tuned for announcements!</p>
                    <div className="upcoming-badge">TBA</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

         
          <div className="cta-section">
            <div className="cta-box">
              <p className="cta-title">
                Don't miss out on the debate revolution!
              </p>
              <p className="cta-text">
                Be the first to know about new events and exclusive opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}