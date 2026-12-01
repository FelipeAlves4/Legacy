import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Layers, Code2, GraduationCap } from "lucide-react";
import { ProductPreview } from "@/components/product-preview";
import { PortalAccess } from "@/components/portal-access";

const deliverySteps = [
  ["01", "Entender", "Identificamos os objetivos, os desafios e as necessidades do negócio."],
  ["02", "Construir", "Desenvolvemos a solução com foco em usabilidade e organização."],
  ["03", "Evoluir", "Acompanhamos os próximos passos para que a tecnologia continue fazendo sentido."],
];

const solutions = [
  { title: "Gestão", label: "01 / OPERAÇÕES", icon: Layers, href: "/gestao", text: "Sistemas para organizar processos, conectar equipes e acompanhar resultados." },
  { title: "Digital", label: "02 / TECNOLOGIA", icon: Code2, href: "/digital", text: "Sites, sistemas personalizados, automação e inteligência artificial aplicada." },
  { title: "Educação", label: "03 / CONHECIMENTO", icon: GraduationCap, href: "/educacao", text: "Capacitação e desenvolvimento empresarial para transformar conhecimento em execução." },
];

export default function Home() {
  return (
    <main id="conteudo" className="legacy-home">
      <section className="lh-hero" aria-labelledby="hero-title">
        <div className="container lh-hero-grid">
          <div className="lh-hero-copy">
            <span className="lh-eyebrow"><i /> TECNOLOGIA · GESTÃO · EDUCAÇÃO</span>
            <h1 id="hero-title">Transformamos negócios.<br /><em>Construímos legados.</em></h1>
            <p>Um ecossistema de soluções digitais, gestão e conhecimento para empresas que querem evoluir com estratégia.</p>
            <div className="lh-actions">
              <Link className="lh-primary" href="/contato">Vamos conversar <ArrowUpRight size={19} /></Link>
              <Link className="lh-secondary" href="#projetos">Explore nossos projetos <ArrowRight size={19} /></Link>
            </div>
          </div>
          <div className="lh-hero-art">
            <Image src="/images/legacy-sculpture.png" alt="Escultura arquitetônica da Legacy" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
            <div className="lh-art-caption"><span>LEGACY</span><span>ESTRATÉGIA EM AÇÃO</span></div>
          </div>
        </div>
        <div className="container lh-hero-bottom"><span>DA IDEIA À EXECUÇÃO</span><span>UM ECOSSISTEMA, MÚLTIPLAS POSSIBILIDADES</span></div>
      </section>
      <section className="lh-section section-light" id="ecossistema">
        <div className="container">
          <div className="lh-section-head"><div><span className="lh-eyebrow">01 / O QUE FAZEMOS</span><h2>Três frentes.<br />Uma visão de futuro.</h2></div><p>Conectamos as competências que sua empresa precisa para avançar, da operação cotidiana à transformação digital.</p></div>
          <div className="lh-solutions">
            {solutions.map(({title,label,icon:Icon,href,text}) => <Link href={href} className="lh-solution" key={href}><span className="lh-eyebrow">{label}</span><Icon size={35} strokeWidth={1.4}/><h3>Legacy {title}</h3><p>{text}</p><span className="lh-card-link">Conheça a solução <ArrowUpRight size={19}/></span></Link>)}
          </div>
        </div>
      </section>
      <section className="lh-section lh-work section-dark" id="projetos">
        <div className="container">
          <div className="lh-section-head"><div><span className="lh-eyebrow">02 / PROJETOS SELECIONADOS</span><h2>Da estratégia<br />à execução.</h2></div><p>Conheça como nossas soluções aproximam tecnologia e necessidades reais de negócio.</p></div>
          <article className="lh-feature">
            <div className="lh-feature-copy"><span className="lh-eyebrow">PRODUTO PRÓPRIO / CONSTRUÇÃO</span><h3>Legacy Gestor</h3><p>Gestão de obras, materiais, equipes e indicadores em um ambiente conectado.</p><Link className="lh-secondary" href="/gestao">Conhecer o sistema <ArrowUpRight size={19}/></Link></div>
            <div className="lh-feature-art"><ProductPreview /></div>
          </article>
          <Link className="lh-project-next" href="/digital"><div><span className="lh-eyebrow">DESENVOLVIMENTO SOB MEDIDA</span><h3>Seu próximo projeto.</h3><p>Experiências digitais construídas para os objetivos do seu negócio.</p></div><ArrowUpRight size={32}/></Link>
        </div>
      </section>
      <section className="lh-section lh-method section-light" aria-labelledby="method-title">
        <div className="container">
          <div className="lh-section-head"><div><span className="lh-eyebrow">03 / COMO TRABALHAMOS</span><h2 id="method-title">Clareza em cada etapa.</h2></div><p>Da primeira conversa à evolução da solução, o foco permanece no que importa para o seu negócio.</p></div>
          <div className="lh-method-grid">{deliverySteps.map(([number,title,description]) => <article key={number}><span className="lh-eyebrow">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="lh-section section-light" id="sobre">
        <div className="container lh-about">
          <div className="lh-about-art lh-ecosystem-art" role="img" aria-label="Ilustração conceitual do ecossistema Legacy: gestão, tecnologia e educação conectadas">
            <div className="lh-eco-brand">LEGACY<span>ECOSSISTEMA INTEGRADO</span></div>
            <div className="lh-eco-modules" aria-hidden="true">
              <div><Layers size={28}/><strong>Gestão</strong><small>Operações e indicadores</small></div>
              <div><Code2 size={28}/><strong>Digital</strong><small>Sistemas e automação</small></div>
              <div><GraduationCap size={28}/><strong>Educação</strong><small>Conhecimento e estratégia</small></div>
            </div>
            <span className="lh-eco-caption">TECNOLOGIA QUE CONECTA NEGÓCIOS</span>
          </div>
          <div className="lh-about-copy"><span className="lh-eyebrow">04 / SOBRE NÓS</span><h2>Mais do que ferramentas. Uma direção.</h2><p>A Legacy conecta tecnologia, educação e gestão para ajudar empresas a organizar suas operações e construir novas possibilidades de crescimento.</p><Link className="lh-dark-link" href="/sobre">Conheça a Legacy <ArrowUpRight size={19}/></Link></div>
        </div>
      </section>
      <section className="lh-contact section-dark" id="contato"><div className="container lh-contact-grid"><div><span className="lh-eyebrow">05 / PRÓXIMO PASSO</span><h2>Vamos construir<br/>o próximo legado?</h2><p>Conte o que sua empresa precisa transformar.</p><Link className="lh-primary" href="/contato">Fale com nossa equipe <ArrowUpRight size={19}/></Link></div><div className="lh-portal"><span className="lh-eyebrow">JÁ É CLIENTE?</span><h3>Acesse seu ambiente.</h3><p>Encontre os produtos e sistemas Legacy.</p><PortalAccess /></div></div></section>
    </main>
  );
}
