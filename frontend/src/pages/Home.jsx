import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const slides = [
  {
    title: "Daily Game Pulse",
    detail:
      "Pick a date and see every matchup with scores, venue, and current status.",
  },
  {
    title: "Player Deep Dive",
    detail:
      "Pull every box score line for a player and visualize scoring trends.",
  },
  {
    title: "Conference Standings",
    detail:
      "Sort the league by conference to see who is rising and falling.",
  },
];

const Home = () => {
  return (
    <section className="page home-page">
      <div className="hero">
        <div>
          <p className="eyebrow">NBA Data Studio</p>
          <h1>See the league breathe in real time.</h1>
          <p className="hero-copy">
            BallKnowledge organizes games, player performance, and standings so
            you can explore momentum across a full season with clarity.
          </p>
          <div className="hero-actions">
            <a className="primary" href="/explore">
              Start exploring
            </a>
            <a className="ghost" href="/about">
              Learn more
            </a>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-title">Fast snapshot</div>
          <p>
            Fetch live NBA data through curated endpoints and shape it into
            story-ready views.
          </p>
          <div className="stat-grid">
            <div>
              <span className="stat-number">3</span>
              <span className="stat-label">API calls</span>
            </div>
            <div>
              <span className="stat-number">2</span>
              <span className="stat-label">JS libraries</span>
            </div>
            <div>
              <span className="stat-number">3</span>
              <span className="stat-label">pages</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-title">
        <h2>What you can do</h2>
        <p>Swipe through the core experiences built into BallKnowledge.</p>
      </div>

      <div className="slider-shell">
        <Swiper spaceBetween={24} slidesPerView={1.1} centeredSlides>
          {slides.map((slide) => (
            <SwiperSlide key={slide.title}>
              <div className="slide-card">
                <h3>{slide.title}</h3>
                <p>{slide.detail}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Home;
