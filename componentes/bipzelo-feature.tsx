import Image from 'next/image';

/**
 * Public-facing presentation of Bipzelo, a private product in production.
 * The phone alternates two slides: a real screenshot of the driver app's scan
 * screen (base name and Android system bars removed, camera preview replaced
 * by a simulated package label) and an illustration of a
 * route check whose stops and counts are fictional.
 * The management-site screenshots are real screens with driver names, package
 * IDs and route numbers replaced by fictional ones.
 */
const telasGestao = [
  {
    src: '/images/bipzelo-gestao-painel.webp',
    width: 1651,
    height: 920,
    rotulo: '01 / PAINEL DO DIA',
    legenda: 'Progresso por motorista e rota, com ritmo do leitor e atualização automática',
    alt: 'Painel do site de gestão com pacotes conferidos, paradas completas e o progresso de cada rota',
  },
  {
    src: '/images/bipzelo-gestao-historico.webp',
    width: 1632,
    height: 919,
    rotulo: '02 / HISTÓRICO DO MOTORISTA',
    legenda: 'Paradas por dia e rotas do período de um motorista',
    alt: 'Histórico de um motorista no site de gestão, com gráfico de paradas por dia e a lista de rotas do período',
  },
  {
    src: '/images/bipzelo-gestao-fora-de-rota.webp',
    width: 1627,
    height: 692,
    rotulo: '03 / PACOTES FORA DE ROTA',
    legenda: 'Quem bipou fora da própria rota e quando o pacote foi liberado na rota correta',
    alt: 'Tela Pacotes fora de rota do site de gestão, com o histórico de pacotes bipados em outra rota',
  },
];
const paradasIlustrativas = [
  { parada: 'Parada 01', lidos: 8, total: 8 },
  { parada: 'Parada 02', lidos: 5, total: 5 },
  { parada: 'Parada 03', lidos: 3, total: 6 },
  { parada: 'Parada 04', lidos: 0, total: 4 },
];

const partes = [
  {
    titulo: 'App Android',
    texto: 'Expo e React Native: leitura das etiquetas pela câmera, funcionamento offline com SQLite, notificações e atualizações OTA. Em teste fechado na Google Play.',
  },
  {
    titulo: 'Site de gestão',
    texto: 'Next.js na Cloudflare Workers: aprovação de motoristas, atribuição de rotas, acompanhamento das bipagens e relatórios em XLSX.',
  },
  {
    titulo: 'Extensão do Chrome',
    texto: 'Manifest V3: importa as rotas do dia depois da confirmação do dispatcher.',
  },
  {
    titulo: 'Backend e entrega',
    texto: 'Supabase e PostgreSQL com RLS isolando cada base. Monorepo com ambientes de validação e produção; o GitHub Actions testa, aplica as migrações e publica a cada versão.',
  },
];

export function BipzeloFeature() {
  return (
    <article className="gpx-feature bpz-feature reveal" aria-labelledby="bpz-title">
      <div className="gpx-grid">
        <div className="gpx-copy">
          <div className="gpx-kicker">
            <span className="gpx-dot" aria-hidden="true" />
            PROJETO AUTORAL / PRODUTO
            <span className="gpx-badge bpz-badge">
              <span className="gpx-mini" aria-hidden="true" />
              Em produção
            </span>
          </div>
          <h3 className="gpx-title" id="bpz-title">Bipzelo<span>.</span></h3>
          <p className="gpx-headline">Conferência de pacotes por rota para a última milha.</p>
          <p className="gpx-description">
            Produto que projetei e desenvolvi sozinho, de ponta a ponta. Bases de entrega e seus
            motoristas usam o Bipzelo para conferir cada pacote da rota no carregamento: o motorista
            bipa as etiquetas no app e a equipe da base acompanha tudo pelo site de gestão.
          </p>
          <ul className="gpx-points" aria-label="Destaques do Bipzelo">
            <li>App offline-first</li>
            <li>Leitura pela câmera</li>
            <li>Gestão de rotas</li>
            <li>Extensão do Chrome</li>
            <li>CI/CD com migrações</li>
          </ul>
          <div className="gpx-footer">
            <span className="gpx-tech">Expo · Next.js · Supabase · PostgreSQL · Cloudflare</span>
            <span className="gpx-private">Código privado</span>
          </div>
          <a
            className="proj-link bpz-link"
            href="https://bipzelo.com.br/sobre"
            target="_blank"
            rel="noopener noreferrer"
          >
            Conhecer o produto <span>↗</span>
          </a>
        </div>

        <div className="gpx-visual bpz-visual">
          <div className="gpx-aurora" aria-hidden="true" />
          <div className="bpz-phone">
            <div className="bpz-slides">
              <div className="bpz-slide">
                <Image
                  className="bpz-shot"
                  src="/images/bipzelo-app-camera.webp"
                  alt="Tela Bipar pacote do app Bipzelo, com a câmera apontada para uma etiqueta de pacote simulada com QR code e código de barras"
                  width={746}
                  height={1441}
                  sizes="250px"
                  quality={82}
                />
              </div>
              <div className="bpz-slide" role="img" aria-label="Ilustração da conferência de uma rota fictícia, parada por parada">
                <div className="bpz-phone-notch" aria-hidden="true" />
                <div className="bpz-screen" aria-hidden="true">
                  <div className="bpz-screen-top">
                    <strong>Rota TESTE</strong>
                    <small>16 / 23 pacotes</small>
                  </div>
                  <div className="bpz-progress"><i style={{ width: '70%' }} /></div>
                  {paradasIlustrativas.map(({ parada, lidos, total }) => (
                    <div key={parada} className={`bpz-stop${lidos === total ? ' done' : ''}`}>
                      <span>{parada}</span>
                      <b>{lidos}/{total}</b>
                    </div>
                  ))}
                  <div className="bpz-scan">
                    <span className="bpz-scan-line" />
                    BIPAR ETIQUETA
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bpz-labels" aria-hidden="true">
            <span className="gpx-float">✦ &nbsp; TELA REAL · ETIQUETA SIMULADA</span>
            <span className="gpx-float">✦ &nbsp; ILUSTRAÇÃO · DADOS FICTÍCIOS</span>
          </div>
        </div>
      </div>

      <div className="gpx-gallery-intro">
        <span>SITE DE GESTÃO</span>
        <strong>Capturas reais · nomes, pacotes e rotas trocados por dados fictícios</strong>
      </div>
      <div className="gpx-real-gallery bpz-gallery">
        {telasGestao.map(({ src, width, height, rotulo, legenda, alt }) => (
          <figure key={src} className="gpx-real-thumb">
            <div className="gpx-real-browser">
              <div className="gpx-real-top" aria-hidden="true">
                <span className="gpx-window-dots"><i /><i /><i /></span>
                <span>{rotulo}</span>
              </div>
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(max-width: 760px) 90vw, (max-width: 1050px) 90vw, 1120px"
                quality={85}
              />
            </div>
            <figcaption>{legenda}</figcaption>
          </figure>
        ))}
      </div>

      <div className="gpx-gallery-intro">
        <span>COMO É FEITO</span>
        <strong>Monorepo em TypeScript · quatro partes, um produto</strong>
      </div>
      <div className="bpz-parts">
        {partes.map(({ titulo, texto }) => (
          <div key={titulo} className="bpz-part">
            <h4>{titulo}</h4>
            <p>{texto}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
