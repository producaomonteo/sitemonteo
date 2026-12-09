import React from 'react';
import { Link } from 'react-router-dom';
import './NoticiasHomeSection.css';

const NoticiasHomeSection = () => {
  return (
    <section className="noticias-home-section">
      <div className="container">
        <Link to="/noticias" className="insights-card glass-card">
          <span className="label">CONHECIMENTO</span>
          <h2 className="insights-title">Insights Monteo</h2>
          <p className="insights-text">
            Análises, tendências e estratégias sobre mercado imobiliário, economia e construção de patrimônio.
          </p>
          <span className="insights-link">Explore nossos conteúdos →</span>
        </Link>
      </div>
    </section>
  );
};

export default NoticiasHomeSection;
