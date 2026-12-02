import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { site, waUrl } from '@/lib/site';
import styles from './home.module.css';

const title = 'Thiago Seixas | Advocacia empresarial e patrimonial';
const description = 'Advocacia para empresas e famílias empresárias em Vargem Grande do Sul, SP. Direito societário e tributário, holding familiar e planejamento sucessório.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.nome,
    title,
    description,
    images: [{ url: '/assets/approved/thiago.jpg', alt: 'Retrato de Thiago Seixas' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/assets/approved/thiago.jpg'],
  },
};

const areas = [
  {
    title: 'Holding familiar e sucessão',
    description: 'Análise da estrutura familiar, dos bens e das participações societárias para avaliar a viabilidade de uma holding e organizar a administração e a transmissão do patrimônio.',
    topics: 'Doação de quotas, usufruto e governança familiar',
    href: '/holding-patrimonial-familiar',
    label: 'Entenda como funciona a análise',
  },
  {
    title: 'Direito societário',
    description: 'Acordos entre sócios, regras de administração e reorganizações em momentos de mudança, da entrada de um familiar à saída de um sócio.',
    topics: 'Acordos de sócios, reorganização e continuidade',
    href: '/advocacia-societaria',
    label: 'Conheça a atuação societária',
  },
  {
    title: 'Direito tributário empresarial',
    description: 'Análise jurídica de cobranças, pendências fiscais e dívida ativa para compreender os prazos e as condições das medidas aplicáveis à empresa.',
    topics: 'Cobranças fiscais, regularidade e negociação',
    href: '/advocacia-tributaria',
    label: 'Conheça a atuação tributária',
  },
];

const steps = [
  {
    title: 'Contexto e escopo',
    description: 'O primeiro contato serve para entender o assunto e definir os documentos, as etapas e as entregas pertinentes.',
  },
  {
    title: 'Análise jurídica',
    description: 'O trabalho examina a estrutura existente e apresenta as alternativas aplicáveis, com seus custos, efeitos e limites.',
  },
  {
    title: 'Implementação',
    description: 'Conforme o escopo contratado e a decisão tomada, são preparados os instrumentos jurídicos e encaminhadas as providências acordadas.',
  },
];

const navigation = [
  { href: '#atuacao', label: 'Atuação' },
  { href: '#metodo', label: 'Método' },
  { href: '#sobre', label: 'Sobre' },
  { href: '/artigos', label: 'Artigos' },
  { href: '#contato', label: 'Contato' },
];

const { endereco, contato } = site;

export default function Home() {
  return (
    <div className={styles.home}>
      <a className={styles.skip} href="#conteudo">Ir para o conteúdo</a>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/" aria-label="Thiago Seixas, página inicial">
            <Image
              className={styles.logo}
              src="/assets/logo-empresarial-horizontal.png"
              alt="Thiago Seixas Advocacia Empresarial"
              width={1848}
              height={432}
              sizes="(max-width: 680px) 210px, 280px"
            />
          </Link>
          <nav aria-label="Navegação principal">
            {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.container}>
            <div>
              <p className={styles.kicker}>Advocacia empresarial</p>
              <h1 id="home-title">Estrutura jurídica para empresas e famílias empresárias</h1>
              <p className={styles.lead}>Assessoria em decisões entre sócios, organização do patrimônio e sucessão familiar, com análise dos efeitos societários e tributários de cada caminho.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href="#atuacao">Áreas de atuação</Link>
                <Link className={styles.secondary} href="#contato">Contato do escritório</Link>
              </div>
            </div>
            <figure className={styles.portrait}>
              <div className={styles.portraitImage}>
                <Image src="/assets/approved/thiago.jpg" alt="Retrato de Thiago Seixas" fill priority sizes="(max-width: 760px) 90vw, 35vw" />
              </div>
              <figcaption>
                <span>{site.autor} · {site.oab}</span>
                <span>{endereco.cidade}, {endereco.uf}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="atuacao" className={styles.section} aria-labelledby="areas-title">
          <div className={styles.container}>
            <h2 id="areas-title">Áreas de atuação</h2>
            <div className={styles.areas} id="situacoes">
              {areas.map((area) => (
                <article className={styles.area} key={area.href}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <p className={styles.topics}>{area.topics}</p>
                  <Link className={styles.textLink} href={area.href}>{area.label}</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="metodo" className={styles.method} aria-labelledby="method-title">
          <div className={styles.container}>
            <div>
              <h2 id="method-title">Como o trabalho é conduzido</h2>
              <p>Em um projeto de sucessão, por exemplo, a análise começa pelos bens, pelas empresas e por quem administra cada um deles. Isso orienta a avaliação de alternativas e a escolha dos instrumentos jurídicos.</p>
            </div>
            <ol>
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="sobre" className={styles.section} aria-labelledby="about-title">
          <div className={styles.container}>
            <div className={styles.about}>
              <div>
                <h2 id="about-title">{site.autor}</h2>
                <p className={styles.registration}>{site.oab} · {endereco.cidade}, {endereco.uf}</p>
              </div>
              <div>
                <p>Advogado com atuação desde 2009. Seu trabalho reúne direito societário, planejamento patrimonial e sucessório e questões tributárias que afetam as decisões das empresas.</p>
                <div className={styles.aboutLinks}>
                  <Link className={styles.textLink} href="/sobre">Perfil profissional</Link>
                  <Link className={styles.textLink} href="/artigos">Artigos jurídicos</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className={styles.contact} aria-labelledby="contact-title">
          <div className={styles.container}>
            <div>
              <h2 id="contact-title">Contato do escritório</h2>
              <p>No primeiro contato, informe o assunto em linhas gerais. O canal para envio de documentos é alinhado durante o atendimento.</p>
            </div>
            <div className={styles.contactLinks}>
              <a id="whatsapp" className={styles.primary} href={waUrl()} target="_blank" rel="noopener noreferrer">WhatsApp do escritório</a>
              <a className={styles.secondary} href={`mailto:${contato.email}`}>{contato.email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div>
            <p>{site.nome} · {site.oab}</p>
            <address>{endereco.logradouro}, {endereco.bairro} · {endereco.cidade}, {endereco.uf} · {endereco.cep}</address>
          </div>
          <div className={styles.footerLinks}>
            <Link href="/privacidade">Privacidade</Link>
            <Link href="/termos">Termos de uso</Link>
          </div>
          <p className={styles.notice}>Conteúdo informativo. A orientação jurídica depende da análise de cada caso.</p>
        </div>
      </footer>
    </div>
  );
}
