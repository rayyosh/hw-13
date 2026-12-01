import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">🌸 Свежая поставка каждый день</span>
        <h1 className="hero-title">
          Авторские букеты, которые говорят о чувствах
        </h1>
        <p className="hero-subtitle">
          Собираем стильные композиции из свежих цветов с бережной доставкой за 60 минут. Открытка с вашими пожеланиями — в подарок.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Выбрать букет</button>
          <button className="btn-secondary">Собрать свой</button>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <img
          src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80"
          alt="Нежный розовый букет"
          className="hero-image"
        />
      </div>
    </section>
  );
};

export default Hero;