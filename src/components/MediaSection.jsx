import React from 'react';
import logoTerra from '@Imagens/Logo Terra (1).svg';
import logoIstoe from '../assets/images/logo-istoe.png';
import logoBand from '../assets/images/logo-band.png';
import logoInfoMoney from '@Imagens/Logo-Info-Money.svg';
import { Link } from 'react-router-dom';
import './MediaSection.css';

const mediaLogos = [
  {
    alt: 'Terra',
    src: logoTerra,
    href: 'https://www.terra.com.br/economia/monteo-recebe-selo-gptw-e-aposta-em-cultura-participativa,abd56ed14164fca8f638488ae8dd81d9xpv34kad.html'
  },
  {
    alt: 'Istoé',
    src: logoIstoe,
    href: 'https://istoe.com.br/consorcio-imobiliario-cresce-como-estrategia-de-investimento'
  },
  {
    alt: 'Band',
    src: logoBand,
    href: 'https://www.band.com.br/economia/noticias/regra-dos-2-especialista-ensina-como-organizar-contas-para-viver-de-renda-202601301343'
  },
  {
    alt: 'InfoMoney',
    src: logoInfoMoney,
    href: 'https://www.infomoney.com.br/minhas-financas/consorcio-imobiliario-investidores/'
  }
];

const MediaSection = () => {
  return (
    <section className="media-section glass-card">
      <div className="container">
        <div className="media-header">
          <span className="info-label">RECONHECIMENTO</span>
          <h2 className="media-title">Monteo na imprensa</h2>
          <p className="media-subtitle">
            Nossa expertise presente nos principais veículos de comunicação do país.
          </p>
        </div>
        <div className="logos-wrapper">
          {mediaLogos.map((logo) => (
            <div key={logo.alt} className="media-logo-item">
              <a
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="media-logo-link"
                aria-label={`Ver matéria no ${logo.alt}`}
              >
                <img
                  className={`media-logo-img${logo.alt === 'Istoé' ? ' media-logo-img--istoe' : ''}`}
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          ))}
        </div>
        <div className="media-todas">
          <Link to="/na-imprensa" className="media-todas-link">Confira todas as matérias →</Link>
        </div>
      </div>
    </section>
  );
};

export default MediaSection;
