import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Clock3, MapPin, Menu, MessageCircle, Scissors, Star, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Dudu Barbes | Barbearia em Barreirinhas – MA" },
    { name: "description", content: "Dudu Barbes: barbearia em Barreirinhas, Maranhão. Entre em contato e consulte horários pelo WhatsApp." },
    { property: "og:title", content: "Dudu Barbes | Barbearia em Barreirinhas" },
    { property: "og:description", content: "Seu estilo, seu momento. Conheça a Dudu Barbes." },
  ] }),
  component: Index,
});

const phone = "5585998600093";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Olá! Gostaria de consultar os horários da Dudu Barbes.")}`;
const address = "Depois da curva do S, Rua da Alegria, s/n, Barreirinhas - MA, 65590-000";
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

function Index() {
  const [open, setOpen] = useState(false);
  const nav = [["Início","#inicio"],["Sobre","#sobre"],["Atendimento","#atendimento"],["Avaliações","#avaliacoes"],["Localização","#localizacao"]];
  return <main>
    <div className="topbar"><span>BARREIRINHAS · MARANHÃO</span><span>SEU ESTILO, SEU MOMENTO.</span></div>
    <header className="header">
      <a className="brand" href="#inicio"><span className="brand-icon"><Scissors size={23}/></span><span><b>DUDU <i>BARBES</i></b><small>BARBEARIA</small></span></a>
      <button className="menu-btn" aria-label="Abrir menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav className={open?"nav nav-open":"nav"}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Agendar horário <ArrowRight size={15}/></a></nav>
    </header>
    <section className="hero" id="inicio">
      <div className="hero-bg"/>
      <div className="hero-overlay"/>
      <div className="hero-copy"><span className="eyebrow">BARBEARIA EM BARREIRINHAS – MA</span><h1>O seu visual.<br/><em>A sua identidade.</em></h1><p>Um bom corte vai além da aparência. É sobre confiança, cuidado e a forma como você se apresenta ao mundo.</p><div className="hero-actions"><a className="btn btn-gold" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Fale pelo WhatsApp</a><a className="underlink" href="#sobre">Conheça a barbearia <ArrowDown size={15}/></a></div><small className="hero-foot">ATENDIMENTO DE SEGUNDA A DOMINGO</small></div>
    </section>
    <section className="about section light" id="sobre"><span className="kicker">01 / SOBRE A BARBEARIA</span><div className="two-col"><h2>Mais que um corte.<br/><em>Um momento seu.</em></h2><div><p className="lead">A Dudu Barbes é um espaço dedicado ao cuidado com o visual e ao atendimento de barbearia em Barreirinhas, no Maranhão.</p><p>Cada visita é uma oportunidade de renovar o estilo e sair com a confiança em dia. Nosso foco é oferecer atenção a cada cliente e valorizar o resultado que combina com você.</p><a className="dark-link" href={whatsapp} target="_blank" rel="noreferrer">Converse com a gente <ArrowRight size={16}/></a></div></div><div className="seal"><Scissors/><small>ESTILO<br/>COM ATITUDE</small></div></section>
    <section className="service section" id="atendimento"><div className="service-photo"/><div className="service-copy"><span className="kicker">02 / NOSSO ATENDIMENTO</span><h2>Seu estilo merece<br/><em>atenção aos detalhes.</em></h2><p>Na Dudu Barbes, você encontra atendimento de barbearia e cortes de cabelo. Fale diretamente com a equipe para conhecer as opções disponíveis e combinar seu próximo horário.</p><a className="btn btn-outline" href={whatsapp} target="_blank" rel="noreferrer">Consultar atendimento <ArrowRight size={16}/></a></div></section>
    <section className="values section light"><span className="kicker">03 / POR QUE VISITAR</span><div className="values-head"><h2>Um atendimento<br/><em>feito com cuidado.</em></h2><p>O que importa é você se sentir bem recebido e satisfeito com seu visual.</p></div>{[["01","Atendimento atencioso","Um momento para cuidar de você, com atenção ao que procura."],["02","Seu estilo em primeiro lugar","Converse com a equipe sobre o visual que deseja."],["03","Em Barreirinhas","Localização na Rua da Alegria, depois da curva do S."]].map(([n,t,d])=><article className="value-row" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowRight/></article>)}</section>
    <section className="gallery section"><span className="kicker">04 / INSPIRAÇÃO</span><div className="gallery-head"><h2>Estilo em <em>evidência.</em></h2><p>Referências visuais de barbearia.<br/>Imagens ilustrativas.</p></div><div className="gallery-grid"><figure><img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85" alt="Interior de barbearia"/><figcaption>O AMBIENTE</figcaption></figure><figure><img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85" alt="Corte de cabelo masculino"/><figcaption>O DETALHE</figcaption></figure><figure><img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85" alt="Ferramentas de barbearia"/><figcaption>A EXPERIÊNCIA</figcaption></figure></div></section>
    <section className="reviews section" id="avaliacoes"><span className="kicker">05 / AVALIAÇÕES</span><h2>Quem passa por aqui<br/><em>faz a diferença.</em></h2><div className="rating"><span className="stars"><Star/><Star/><Star/><Star/><Star/></span><b>5,0 <small>/ 5</small></b></div><p>Média informada no Google · 17 avaliações</p><a className="underlink" href={maps} target="_blank" rel="noreferrer">Ver localização no Google <ArrowRight size={16}/></a></section>
    <section className="location section light" id="localizacao"><div><span className="kicker">06 / ONDE ESTAMOS</span><h2>Estamos por<br/><em>perto de você.</em></h2><p>Encontre a Dudu Barbes em Barreirinhas, Maranhão.</p><div className="address"><MapPin/><div><b>Nosso endereço</b><span>{address}</span></div></div><a className="btn btn-dark" href={maps} target="_blank" rel="noreferrer">Abrir no Google Maps <ArrowRight size={16}/></a></div><a className="map" href={maps} target="_blank" rel="noreferrer" aria-label="Abrir endereço no Google Maps"><span className="pin"><MapPin/></span><b>DUDU BARBES</b><small>VER NO MAPA ↗</small></a></section>
    <section className="hours section light"><div><span className="kicker">07 / FUNCIONAMENTO</span><h2>Reserve um tempo<br/><em>para você.</em></h2></div><div className="hours-card"><h3><Clock3/> HORÁRIOS</h3><div><span>Segunda a sábado</span><b>09h às 20h</b></div><div><span>Domingo</span><b>08h às 12h · 15h às 19h</b></div><p>Para confirmar disponibilidade, entre em contato pelo WhatsApp.</p></div></section>
    <section className="contact section" id="contato"><span className="kicker">08 / FALE COM A DUDU BARBES</span><h2>Seu próximo visual<br/><em>começa com uma conversa.</em></h2><p>Entre em contato para tirar dúvidas e consultar horários.</p><a className="btn btn-gold" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle/> Chamar no WhatsApp <ArrowRight/></a><small>+55 85 99860-0093</small></section>
    <footer className="footer"><a className="brand" href="#inicio"><span className="brand-icon"><Scissors/></span><span><b>DUDU <i>BARBES</i></b><small>BARBEARIA</small></span></a><p>Seu estilo, seu momento.<br/>Barreirinhas · Maranhão</p><div className="footer-links"><a href="#sobre">Sobre</a><a href="#atendimento">Atendimento</a><a href="#localizacao">Localização</a><a href="#contato">Contato</a></div><small className="copyright">© {new Date().getFullYear()} Dudu Barbes. Todos os direitos reservados.</small></footer>
  </main>;
}
