import React from 'react';
import { Heart, Award, Users, Gem, ShoppingBag, Clock } from 'lucide-react';
import heroFashionImage from '../assets/hero_fashion.png';

const About = () => {
  return (
    <>
      {/* Hero Banner Section */}
      <section className="modern-hero">
        <div className="hero-overlay"></div>
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="container modern-hero-container">
          <div className="modern-hero-content animate-slide-right">
            <h1 className="hero-title">
              Where Elegance <br />
              <span className="highlight">Meets You</span>
            </h1>
            <p className="hero-description">
              At Ladies Emporium, we believe every woman deserves to feel confident, beautiful, and empowered. Our curated collection of timeless handbags, jewelry, and accessories is designed to complement your unique style and celebrate every moment of you.
            </p>
            <div className="hero-buttons">
              <button className="hero-btn btn-primary-gradient" onClick={() => window.location.href = '/shop'}>
                Shop Now
              </button>
              <button className="hero-btn btn-secondary-outline" onClick={() => window.location.href = '/shop'}>
                Explore Collection
              </button>
            </div>
          </div>
          <div className="modern-hero-image animate-fade-in-delayed">
            <img src={heroFashionImage} alt="Fashion Accessories" />
          </div>
        </div>
      </section>

      <div className="contact-page container py-section animate-fade-in">
        {/* Our Story Section */}
        <div className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1>Our Story</h1>
          <p style={{ color: 'var(--text-dark)', marginTop: '1rem', maxWidth: '800px', margin: '1rem auto 0', fontSize: '0.95rem' }}>
            Founded with a passion for elegance and craftsmanship, LUVY has been dedicated to providing women with exquisite jewellery and handbags that celebrate individuality and timeless beauty. Our journey began with a simple vision: to create accessories that make every woman feel special, confident, and beautifully adorned.
          </p>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-2" style={{ gap: '4rem', marginBottom: '4rem' }}>
          <div className="about-mission" style={{ backgroundColor: 'var(--primary-navy)', color: 'var(--bg-white)', padding: '3rem', borderRadius: '8px' }}>
            <h2 style={{ color: 'var(--accent-turquoise)', marginBottom: '2rem', fontSize: '1.8rem' }}>Our Mission</h2>
            <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
              To empower women through beautifully crafted accessories that blend contemporary design with timeless elegance. We strive to create pieces that not only enhance personal style but also become cherished companions in life's most precious moments.
            </p>
          </div>

          <div className="about-values" style={{ backgroundColor: 'var(--bg-white)', padding: '3rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem', color: 'var(--primary-navy)' }}>Our Values</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <Heart size={24} color="var(--accent-turquoise)" />
                <div>
                  <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary-navy)' }}>Passion for Craftsmanship</h3>
                  <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem' }}>Every piece is meticulously crafted with attention to detail and love for the art.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <Award size={24} color="var(--accent-turquoise)" />
                <div>
                  <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary-navy)' }}>Quality Excellence</h3>
                  <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem' }}>We use only the finest materials and maintain the highest quality standards.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <Users size={24} color="var(--accent-turquoise)" />
                <div>
                  <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary-navy)' }}>Customer-Centric</h3>
                  <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem' }}>Our customers are at the heart of everything we do and create.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What We Offer */}
        <div className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2>What We Offer</h2>
        </div>

        <div className="grid grid-cols-3" style={{ gap: '2rem', marginBottom: '4rem' }}>
          <div className="offer-card" style={{ backgroundColor: 'var(--bg-white)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Gem size={48} color="var(--accent-turquoise)" />
            </div>
            <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1rem' }}>Exquisite Jewellery</h3>
            <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem' }}>
              Handcrafted jewellery pieces featuring ethically sourced gemstones and precious metals, designed to last a lifetime.
            </p>
          </div>

          <div className="offer-card" style={{ backgroundColor: 'var(--bg-white)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <ShoppingBag size={48} color="var(--accent-turquoise)" />
            </div>
            <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1rem' }}>Premium Handbags</h3>
            <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem' }}>
              Luxurious handbags crafted from the finest imported leathers, combining functionality with elegant design.
            </p>
          </div>

          <div className="offer-card" style={{ backgroundColor: 'var(--bg-white)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Clock size={48} color="var(--accent-turquoise)" />
            </div>
            <h3 style={{ color: 'var(--primary-navy)', marginBottom: '1rem' }}>Timeless Design</h3>
            <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem' }}>
              Classic designs that transcend trends, ensuring your accessories remain stylish for years to come.
            </p>
          </div>
        </div>

        {/* Our Commitment */}
        <div style={{ background: 'linear-gradient(135deg, var(--primary-navy), var(--secondary-navy))', color: 'var(--bg-white)', padding: '3rem', borderRadius: '12px', textAlign: 'center', marginBottom: '4rem', border: '2px solid var(--accent-turquoise)', boxShadow: '0 8px 25px rgba(43, 182, 168, 0.2)' }}>
          <h2 style={{ color: 'var(--accent-turquoise)', marginBottom: '2rem', fontSize: '2rem', fontWeight: 'bold' }}>Our Commitment</h2>
          <p style={{ color: 'var(--text-light)', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6', fontSize: '1.05rem' }}>
            At LUVY, we are committed to sustainability, ethical sourcing, and creating beautiful pieces that you can feel good about wearing. 
            We work closely with artisans and suppliers who share our values, ensuring that every product tells a story of craftsmanship, 
            responsibility, and love for beauty.
          </p>
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(43, 182, 168, 0.1), rgba(43, 182, 168, 0.05))', padding: '3rem', borderRadius: '12px', border: '2px solid var(--accent-turquoise)' }}>
          <h2 style={{ color: 'var(--primary-navy)', marginBottom: '1.5rem', fontSize: '2rem', fontWeight: 'bold' }}>Join Our Journey</h2>
          <p style={{ color: 'var(--text-dark)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Discover our collection and find the perfect pieces that speak to your unique style and personality.
          </p>
          <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', background: 'var(--accent-turquoise)', color: 'var(--primary-navy)', border: 'none', borderRadius: '50px' }}>Explore Collection</button>
        </div>
      </div>
    </>
  );
};

export default About;
