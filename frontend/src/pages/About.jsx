import React from "react";

const About = () => {
  return (
    <section className="page about-page">
      <div className="section-title">
        <h2>About BallKnowledge</h2>
        <p>
          BallKnowledge is an NBA analytics front end that concentrates the
          best live data feeds into a single, easy-to-scan experience.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>Why it exists</h3>
          <p>
            Fans, analysts, and fantasy players need a fast way to compare
            player form, daily game context, and conference trends without
            bouncing across multiple sites.
          </p>
        </div>
        <div className="about-card">
          <h3>What powers it</h3>
          <p>
            A custom API gateway pulls data from the NBA RapidAPI service, while
            the front end shapes it into dashboards and visual summaries.
          </p>
        </div>
        <div className="about-card">
          <h3>How to use it</h3>
          <p>
            Head to the Explore page to query games by date, visualize player
            stats, and scan conference standings in one place.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
