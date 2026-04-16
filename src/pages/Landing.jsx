import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { ArrowRight, Globe, ShieldCheck, HeartPulse } from 'lucide-react';

export const Landing = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content text-center">
          <h1 className="hero-title animate-fade-in-up">Connect. Volunteer. Impact.</h1>
          <p className="hero-subtitle text-muted mt-2 animate-fade-in-up delay-1">
            The platform bridging the gap between passionate volunteers and impactful NGOs. Find your next mission.
          </p>
          <div className="mt-4 flex justify-center gap-2 animate-fade-in-up delay-2">
            <Link to="/opportunities"><Button variant="primary">Explore Opportunities</Button></Link>
            <Link to="/login"><Button variant="outline">Join Now</Button></Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5 container">
        <h2 className="text-center mb-4">Why Choose VolunMatch?</h2>
        <div className="grid-3">
          <div className="card feature-card text-center">
            <Globe size={40} className="text-primary mb-2 mx-auto" />
            <h3>Global Reach</h3>
            <p className="text-muted">Find opportunities locally or contribute your skills remotely to NGOs worldwide.</p>
          </div>
          <div className="card feature-card text-center">
            <ShieldCheck size={40} className="text-primary mb-2 mx-auto" />
            <h3>Verified NGOs</h3>
            <p className="text-muted">We vet all organizations to ensure your time is spent making a genuine impact.</p>
          </div>
          <div className="card feature-card text-center">
            <HeartPulse size={40} className="text-primary mb-2 mx-auto" />
            <h3>Skill Matching</h3>
            <p className="text-muted">Our smart algorithm pairs your unique skills with the organizations that need them most.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5 bg-glass">
        <div className="container grid-3 text-center">
          <div><h2 className="text-gradient">10k+</h2><p>Volunteers</p></div>
          <div><h2 className="text-gradient">500+</h2><p>NGOs</p></div>
          <div><h2 className="text-gradient">50k+</h2><p>Hours Contributed</p></div>
        </div>
      </section>
    </div>
  );
};
