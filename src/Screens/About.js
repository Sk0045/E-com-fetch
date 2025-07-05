import React from 'react';
import './About.css';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Bar from '../Components/Bar';

function About() {
  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <section className="about-banner">
        <h1>About Us</h1>
        <p><span>Home</span> &gt; About</p>
      </section>

      {/* Who We Are Section */}
      <section className="about-intro">
        <div className="about-image">
          <img src="./about-image.png" alt="Furniro Team" />
        </div>
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            At <strong>Furniro</strong>, we design furniture that adds meaning to your lifestyle. With quality craftsmanship and elegant design, our collections bring harmony and comfort into homes around the globe.
          </p>
          <p>
            Our vision is to create inspiring, accessible furniture that transforms living spaces. Whether it's a minimalist studio or a modern villa, we have something for everyone.
          </p>
        </div>
      </section>

      {/* Values Section */}

      {/* Team Section (Optional) */}
      <section className="about-team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src="./person1.png" alt="Team Member" />
            <h4>Sara Malik</h4>
            <p>Founder & CEO</p>
          </div>
          <div className="team-member">
            <img src="./person2.png" alt="Team Member" />
            <h4>Ali Raza</h4>
            <p>Head of Design</p>
          </div>
          <div className="team-member">
            <img src="./person3.png" alt="Team Member" />
            <h4>Ayesha Khan</h4>
            <p>Marketing Lead</p>
          </div>
        </div>
      </section>
      <Bar />

      <Footer />
    </>
  );
}

export default About;
