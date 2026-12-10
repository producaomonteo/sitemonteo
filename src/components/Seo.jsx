import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SITE_URL = 'https://monteo.com.br';

// Definição institucional aprovada (auditoria SEO/GEO, 09/12/2026).
// Usar o mesmo texto em todo lugar que descreve a Monteo.
export const DEFINICAO_MONTEO =
  'A Monteo é um ecossistema brasileiro especializado em consórcios, que oferece assessoria estratégica para construção patrimonial por meio do consórcio imobiliário e soluções para o crescimento e a escala de profissionais e empresas do setor.';

// Título, descrição e canônica de cada página fixa.
// As páginas de notícias definem os próprios metadados.
export const SEO_PAGES = {
  '/': {
    title: 'Monteo - Ecossistema Estratégico do Mercado de Consórcios',
    description:
      'Conectamos clientes, franqueados, parceiros e profissionais em uma estrutura sólida de crescimento, método e autoridade.',
  },
  '/sobre-a-monteo': {
    title: 'Sobre a Monteo: ecossistema especializado em consórcios',
    description: DEFINICAO_MONTEO,
  },
  '/cliente': {
    title: 'Assessoria em Consórcio Imobiliário para Construção Patrimonial | Monteo',
    description:
      'Assessoria estratégica em consórcio imobiliário: a Monteo desenha a estratégia, acompanha cada etapa e ajuda você a construir patrimônio com método.',
  },
  '/profissionais-de-consorcio': {
    title: 'Mex Club: Ecossistema para Profissionais de Consórcio | Monteo',
    description:
      'Mex Club, a comunidade da Monteo para quem já opera no mercado de consórcio e quer escalar com tecnologia, capacitação e inteligência comercial.',
  },
  '/seja-parceiro': {
    title: 'Parceria Comercial em Consórcios | Monteo',
    description:
      'Seja parceiro da Monteo e transforme sua carteira de clientes em receita recorrente com consórcio, com o suporte de um ecossistema especializado.',
  },
  '/seja-franqueado': {
    title: 'Franquia de Consórcio: Estruture e Escale sua Operação | Monteo',
    description:
      'Franquia Monteo: construa uma operação de consórcio sólida, com marca, treinamento, estrutura e gestão para crescer e escalar.',
  },
  '/na-imprensa': {
    title: 'Monteo na imprensa: matérias sobre consórcio e patrimônio',
    description:
      'Matérias da InfoMoney, Band, IstoÉ e Terra com a Monteo e seus especialistas sobre consórcio imobiliário, construção patrimonial e mercado.',
  },
  '/contato': {
    title: 'Contato | Monteo',
    description:
      'Fale com a Monteo por WhatsApp, e-mail ou no escritório em Maringá (PR). Nossa equipe está pronta para te atender.',
  },
};

const Seo = ({ path, title, description, type = 'website' }) => {
  const page = SEO_PAGES[path] || {};
  const t = title || page.title;
  const d = description || page.description;
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  return (
    <Helmet>
      {t && <title>{t}</title>}
      {d && <meta name="description" content={d} />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      {t && <meta property="og:title" content={t} />}
      {d && <meta property="og:description" content={d} />}
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

export default Seo;
