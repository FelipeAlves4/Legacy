import Link from "next/link";
import { ArrowUpRight, ArrowRight, Layers, Code2, GraduationCap, Boxes, Workflow, Globe2, ChartNoAxesCombined } from "lucide-react";
import { ProductPreview } from "@/components/product-preview";
import { PortalAccess } from "@/components/portal-access";
import { Reveal } from "@/components/reveal";

const solutions = [
  { title: "Gestão", label: "01 / GESTÃO EMPRESARIAL", icon: Layers, href: "/gestao", text: "Mais visibilidade sobre operações, equipes, materiais e indicadores.", detail: "Sistemas de gestão · Processos · Dados" },
  { title: "Digital", label: "02 / TRANSFORMAÇÃO DIGITAL", icon: Code2, href: "/digital", text: "Criamos experiências digitais e sistemas que resolvem desafios reais.", detail: "Sites · Software · Automação · IA" },
  { title: "Educação", label: "03 / DESENVOLVIMENTO", icon: GraduationCap, href: "/educacao", text: "Conhecimento aplicado para desenvolver pessoas e negócios.", detail: "Capacitação · Estratégia · Liderança" },
];

const steps = [
  ["01", "Entender", "Conhecemos o cenário, os objetivos e as necessidades do negócio."],
  ["02", "Construir", "Transformamos a estratégia em uma solução digital clara e utilizável."],
  ["03", "Evoluir", "Planejamos os próximos passos de acordo com a evolução do negócio."],
];

export default function Home() {
  return (
    <main id="conteudo" className="legacy-home legacy-v3">
      <section className="v3-hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="v3-hero-grid">
            <div className="v3-hero-copy">
              <span className="v3-kicker"><span className="v3-dot" /> ECOSSISTEMA DE SOLUÇÕES EMPRESARIAIS</span>
              <h1 id="hero-title">O futuro do seu negócio <em>começa agora.</em></h1>
              <p>Desenvolvemos sistemas, experiências digitais e soluções de gestão para transformar a maneira como empresas operam e evoluem.</p>
              <div className="v3-actions">
                <Link className="v3-button" href="/contato">Vamos conversar <ArrowUpRight size={19}/></Link>
                <Link className="v3-outline" href="#projetos">Conheça nossos projetos <ArrowRight size={19}/></Link>
              </div>
            </div>
            <div className="v3-orbit-art" role="img" aria-label="Ilustração conceitual: gestão, tecnologia e educação conectadas à Legacy">
              <div className="v3-art-grid" aria-hidden="true"/>
              <svg className="v3-orbits" viewBox="0 0 600 560" fill="none" aria-hidden="true">
                <defs><linearGradient id="orbit-light" x1="60" y1="50" x2="550" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#628eff"/><stop offset="1" stopColor="#d9b67c"/></linearGradient></defs>
                <circle cx="300" cy="280" r="210" stroke="#8caaff" strokeOpacity=".16"/>
                <circle cx="300" cy="280" r="154" stroke="#8caaff" strokeOpacity=".2"/>
                <g className="v3-orbit-rotator v3-orbit-rotator-a">
                  <g transform="rotate(-32 300 280)">
                    <ellipse cx="300" cy="280" rx="250" ry="112" stroke="url(#orbit-light)" strokeWidth="1.3"/>
                    <g className="v3-loop-particle v3-loop-particle-blue"><circle r="10" fill="#90b1ff" opacity=".18"/><circle r="4" fill="#c5d7ff"/></g>
                  </g>
                </g>
                <g className="v3-orbit-rotator v3-orbit-rotator-b">
                  <g transform="rotate(32 300 280)">
                    <ellipse cx="300" cy="280" rx="250" ry="112" stroke="url(#orbit-light)" strokeOpacity=".5"/>
                    <g className="v3-loop-particle v3-loop-particle-gold"><circle r="10" fill="#d9b67c" opacity=".2"/><circle r="4" fill="#ffe1a6"/></g>
                  </g>
                </g>
                <path d="M300 126V434M146 280H454" stroke="#8caaff" strokeOpacity=".16"/>
                <circle cx="300" cy="280" r="105" stroke="url(#orbit-light)" strokeOpacity=".5"/>
              </svg>
              <div className="v3-core" aria-hidden="true"><svg className="v3-core-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M6 3h11v25h20v9H6V3Z" fill="currentColor"/><path d="M17 3h8v17l-8 8V3Z" fill="currentColor" opacity=".45"/></svg><small>LEGACY</small></div>
              <div className="v3-node v3-node-one" aria-hidden="true"><Layers size={22}/><span>Gestão</span></div>
              <div className="v3-node v3-node-two" aria-hidden="true"><Code2 size={22}/><span>Digital</span></div>
              <div className="v3-node v3-node-three" aria-hidden="true"><GraduationCap size={22}/><span>Educação</span></div>
              <span className="v3-art-label">01 — INTELIGÊNCIA CONECTADA</span>
            </div>
          </div>
          <div className="v3-hero-strip"><span><Boxes size={18}/> Produtos digitais</span><span><Workflow size={18}/> Operações conectadas</span><span><Globe2 size={18}/> Transformação empresarial</span></div>
        </div>
      </section>

      <section className="v3-section v3-paper" id="ecossistema">
        <div className="container">
          <div className="v3-heading"><div><span className="v3-kicker">01 — NOSSAS SOLUÇÕES</span><h2>Uma visão integrada.<br/>Três formas de avançar.</h2></div><p>Da organização da operação à inovação digital, conectamos tecnologia e estratégia ao contexto de cada empresa.</p></div>
          <div className="v3-solutions">
            {solutions.map(({title,label,icon:Icon,href,text,detail}) => (
              <Link href={href} className="v3-solution" key={href}>
                <div className="v3-solution-top"><span className="v3-kicker">{label}</span><ArrowUpRight size={24}/></div>
                <div className="v3-solution-icon"><Icon size={39} strokeWidth={1.4}/></div>
                <h3>Legacy {title}</h3><p>{text}</p><small>{detail}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-section v3-projects" id="projetos">
        <div className="container">
          <div className="v3-heading"><div><span className="v3-kicker">02 — PRODUTOS E PROJETOS</span><h2>Ideias que se tornam<br/><em>soluções reais.</em></h2></div><p>Conheça projetos de diferentes segmentos: sistemas para operações empresariais e experiências digitais para iniciativas de alcance internacional.</p></div>
          <Reveal className="v3-portfolio-reveal"><article className="v3-case">
            <div className="v3-case-visual"><ProductPreview/></div>
            <div className="v3-case-info"><div><span className="v3-kicker">PRODUTO PRÓPRIO / CONSTRUÇÃO</span><h3>Legacy Gestor</h3><p>Um ambiente conectado para acompanhar obras, materiais, equipes, custos e indicadores.</p><div className="v3-tags"><span>Gestão de obras</span><span>Software</span><span>Operações</span></div></div><Link className="v3-outline" href="/gestao">Conhecer o produto <ArrowUpRight size={20}/></Link></div>
          </article></Reveal>
          <Reveal className="v3-portfolio-reveal">
            <article className="v3-case v3-raquete-case">
              <a className="v3-raquete-visual" href="https://www.raquetedobem.com.br/pt" target="_blank" rel="noopener noreferrer" aria-label="Abrir o site Raquete do Bem em nova aba">
                <div className="v3-raquete-grid" aria-hidden="true"/>
                <svg className="v3-raquete-court" viewBox="0 0 640 440" fill="none" aria-hidden="true">
                  <rect x="68" y="52" width="504" height="336" rx="3" stroke="#e8ce9a" strokeOpacity=".75" strokeWidth="2"/>
                  <rect x="68" y="84" width="504" height="272" stroke="#e8ce9a" strokeOpacity=".65"/>
                  <path d="M320 52V388M174 84V356M466 84V356M174 220H466" stroke="#e8ce9a" strokeOpacity=".6" strokeWidth="2"/>
                  <circle cx="466" cy="120" r="8" fill="#e8ce9a"/>
                  <circle cx="466" cy="120" r="22" stroke="#e8ce9a" strokeOpacity=".25"/>
                </svg>
                <div className="v3-raquete-art-copy"><span>ESPORTE · PROPÓSITO · CONEXÃO</span><strong>Raquete<br/>do Bem<span>.</span></strong><small>A quadra representa a vida.</small></div>
                <span className="v3-raquete-open"><ArrowUpRight size={24}/></span>
                <span className="v3-raquete-note">COMPOSIÇÃO CONCEITUAL DO PROJETO</span>
              </a>
              <div className="v3-raquete-info">
                <span className="v3-kicker">PROJETO INSTITUCIONAL / ESPORTE</span>
                <h3>Raquete do Bem</h3>
                <p>Uma experiência digital que apresenta a filosofia do movimento, seus núcleos, iniciativas e conexões internacionais.</p>
                <div className="v3-tags"><span>Design responsivo</span><span>Website institucional</span><span>PT · EN · ES</span></div>
                <a className="v3-outline" href="https://www.raquetedobem.com.br/pt" target="_blank" rel="noopener noreferrer">Visitar site do projeto <ArrowUpRight size={20}/></a>
              </div>
            </article>
          </Reveal>
          <div className="v3-project-bottom"><div><span className="v3-kicker">DESENVOLVIMENTO SOB MEDIDA</span><h3>O seu desafio pode ser nosso próximo projeto.</h3></div><Link className="v3-button" href="/digital">Explore Legacy Digital <ArrowUpRight size={19}/></Link></div>
        </div>
      </section>

      <section className="v3-section v3-paper" id="sobre">
        <div className="container v3-about">
          <div><span className="v3-kicker">03 — SOBRE A LEGACY</span><h2>Mais do que tecnologia.<br/>Uma direção para crescer.</h2><p>Unimos gestão, conhecimento e desenvolvimento digital para criar soluções que façam sentido na prática. Nosso foco está em simplificar processos e abrir possibilidades para os negócios.</p><Link className="v3-dark-link" href="/sobre">Conheça nossa visão <ArrowUpRight size={19}/></Link></div>
          <div className="v3-about-graphic" aria-hidden="true"><ChartNoAxesCombined size={60} strokeWidth={1}/><span>ESTRATÉGIA</span><strong>Conhecimento.<br/>Tecnologia.<br/>Execução.</strong><div className="v3-about-lines"><i/><i/><i/><i/><i/></div></div>
        </div>
      </section>
      <section className="v3-section v3-process">
        <div className="container"><div className="v3-heading"><div><span className="v3-kicker">04 — NOSSO MÉTODO</span><h2>Da conversa à evolução.</h2></div><p>Um caminho de trabalho orientado ao contexto de cada negócio.</p></div><div className="v3-steps">{steps.map(([n,title,desc])=><article key={n}><span className="v3-kicker">{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div>
      </section>
      <section className="v3-section v3-contact" id="contato"><div className="container v3-contact-grid"><div><span className="v3-kicker">05 — PRÓXIMO PASSO</span><h2>Vamos construir<br/>o próximo legado?</h2><p>Conte o que sua empresa precisa transformar.</p><Link className="v3-button" href="/contato">Fale com nossa equipe <ArrowUpRight size={19}/></Link></div><div className="v3-portal"><span className="v3-kicker">ÁREA DO CLIENTE</span><h3>Seu ambiente Legacy.</h3><p>Acesso aos produtos e sistemas contratados.</p><PortalAccess/></div></div></section>
    </main>
  );
}
