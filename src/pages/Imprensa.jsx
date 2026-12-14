import React, { useEffect } from 'react';
import Header from '../components/Header';
import { MATERIAS } from '../data/imprensa';
import './PageHero.css';
import './Imprensa.css';

const formatarData = (iso) => {
  if (!iso) return '';
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const Imprensa = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="monteo-app imprensa-page">
      <Header />
      <main>
        <section className="page-hero">
          <div className="page-hero-overlay" />
          <div className="container page-hero-content">
            <span className="label">Reconhecimento</span>
            <h1 className="page-hero-title">Monteo na imprensa</h1>
            <p className="page-hero-subtitle">
              Matérias e entrevistas em que a Monteo e seus especialistas falam sobre
              consórcio, construção patrimonial e mercado.
            </p>
          </div>
        </section>

        <section className="page-section">
          <div className="container">
            <ul className="imprensa-lista">
              {[...MATERIAS].sort((a, b) => (b.data || '').localeCompare(a.data || '')).map((m) => (
                <li key={m.url} className="imprensa-item">
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="imprensa-link">
                    <span className="imprensa-meta">
                      <span className="imprensa-veiculo">{m.veiculo}</span>
                      {m.data && <time dateTime={m.data}>{formatarData(m.data)}</time>}
                    </span>
                    <span className="imprensa-titulo">{m.titulo}</span>
                    <span className="imprensa-ler">Ler matéria →</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Imprensa;
