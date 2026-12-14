import React, { useEffect, useRef, useState } from 'react';
import { animate as anime } from 'animejs';
import gptwLogo from '../assets/images/gptw-oficial.png';
import awardsLogo from '../assets/images/real-estate-awards-logo.png';
import './InstitutionalProof.css';
const StatCounter = ({
  value,
  suffix,
  duration = 2000,
  integerPtBR = false,
  scaleBillions = false
}) => {
  // Começa no número real: o HTML gerado no build (lido por Google e IAs)
  // mostra o valor certo. A animação a partir de zero só roda no navegador.
  const initialTarget = (() => {
    const n = parseFloat(value);
    if (Number.isNaN(n)) return 0;
    return scaleBillions ? n * 1e9 : n;
  })();
  const [count, setCount] = useState(initialTarget);
  const ref = useRef(null);
  const hasPlayedRef = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const parsed = parseFloat(value);
    if (Number.isNaN(parsed)) return undefined;
    const target = scaleBillions ? parsed * 1e9 : parsed;
    hasPlayedRef.current = false;
    setCount(0);
    const run = () => {
      const obj = { val: 0 };
      anime(obj, {
        val: [0, target],
        duration,
        easing: 'outExpo',
        onUpdate: () => setCount(obj.val),
        onComplete: () => setCount(target)
      });
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting || hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      run();
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration, scaleBillions]);
  const fractionDigits = (() => {
    if (scaleBillions) return 0;
    const s = String(value);
    if (!s.includes('.')) return 0;
    return s.split('.')[1].length;
  })();
  const display = (() => {
    if (scaleBillions) {
      const b = count / 1e9;
      return b.toLocaleString('pt-BR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      });
    }
    if (integerPtBR && fractionDigits === 0) {
      return Math.round(count).toLocaleString('pt-BR');
    }
    return fractionDigits > 0 ? count.toFixed(fractionDigits) : Math.round(count);
  })();
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};
const InstitutionalProof = () => {
  return (
    <section className="institutional-proof">
      <div className="container">
        <span className="label proof-label">AUTORIDADE CONQUISTADA</span>
        <div className="proof-stats-grid">
          <div className="proof-stat-item">
            <div className="proof-stat-number-wrap">
              <p className="proof-stat-number">+R$&nbsp;<StatCounter value="1" suffix="" /><span className="proof-stat-unit proof-stat-unit--bi">Bi</span></p>
            </div>
            <p className="proof-stat-desc">em negócios gerados anualmente pelo Ecossistema Monteo</p>
          </div>
          <div className="proof-stat-item">
            <div className="proof-stat-number-wrap">
              <p className="proof-stat-number">+<StatCounter value="3500" suffix="" integerPtBR /></p>
            </div>
            <p className="proof-stat-desc">clientes assessorados</p>
          </div>
          <div className="proof-stat-item">
            <div className="proof-stat-number-wrap">
              <p className="proof-stat-number">+<StatCounter value="15" suffix="" /><span className="proof-stat-unit">anos</span></p>
            </div>
            <p className="proof-stat-desc">de atuação</p>
          </div>
          <div className="proof-stat-item">
            <div className="proof-stat-number-wrap">
              <a href="https://certificadas.gptw.com.br/13358092000128" target="_blank" rel="noopener noreferrer" aria-label="Ver certificação Great Place to Work da Monteo">
                <img src={gptwLogo} alt="Selo Great Place to Work: Monteo certificada" className="proof-gptw-logo" />
              </a>
            </div>
            <p className="proof-stat-desc">Certificada Great Place to Work® pelo 3º ano consecutivo</p>
          </div>
          <div className="proof-stat-item">
            <div className="proof-stat-number-wrap">
              <p className="proof-stat-number">+<StatCounter value="200" suffix="" integerPtBR /></p>
            </div>
            <p className="proof-stat-desc">avaliações 5 estrelas no Google</p>
          </div>
          <div className="proof-stat-item">
            <div className="proof-stat-number-wrap">
              <img src={awardsLogo} alt="Real Estate Awards 2026" className="proof-awards-logo" />
            </div>
            <p className="proof-stat-desc">Melhor Empresa de Consórcio Imobiliário do Brasil</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default InstitutionalProof;
