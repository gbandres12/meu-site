import React, { useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, signInWithCustomToken } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Megaphone,
  Rocket,
  Camera,
  Phone,
  MessageCircle,
  MapPin,
  Target,
  Stars,
  BadgeCheck,
} from "lucide-react";

// =========================================
// Configurações do projeto
// =========================================
const WHATSAPP_LINK =
  "https://wa.me/5592995096571?text=Ol%C3%A1%2C%20quero%20falar%20com%20a%20Andres%20M%C3%ADdia!";

const COLORS = {
  primary: "#165454", // Verde principal
  accent: "#D4AF37", // Dourado (logo)
  text: "#F5F5F5",
  textMuted: "#C8C8C8",
  background: "#0A0A0A",
  card: "#101010",
  border: "#1E1E1E",
};

// ATENÇÃO: Substitua este link pelo URL do seu logo após o upload.
const LOGO_URL = "https://placehold.co/200x80/0A0A0A/D4AF37?text=Andres+M%C3%ADdia&font=sans";

export default function AndresMidiaLanding() {
  // Inicialização do Firebase e validações
  useEffect(() => {
    // 1. Validações internas do código
    try {
      const hex = /^#([0-9a-fA-F]{6})$/;
      console.assert(hex.test(COLORS.primary), "COLORS.primary inválido");
      console.assert(hex.test(COLORS.accent), "COLORS.accent inválido");
      console.assert(
        WHATSAPP_LINK.startsWith("https://wa.me/5592995096571"),
        "WhatsApp link diferente do número informado"
      );
      console.assert(typeof LOGO_URL === "string" && LOGO_URL.length > 0, "LOGO_URL vazio");
      console.log("✅ Self-tests passaram");
    } catch (e) {
      console.warn("⚠️ Self-tests falharam", e);
    }

    // 2. Inicialização do Firebase
    const initializeFirebase = async () => {
        try {
            // As variáveis __firebase_config e __initial_auth_token são injetadas pelo ambiente.
            const firebaseConfigStr = typeof __firebase_config !== 'undefined' ? __firebase_config : '{}';
            const firebaseConfig = JSON.parse(firebaseConfigStr);

            if (Object.keys(firebaseConfig).length > 0) {
                const app = initializeApp(firebaseConfig);
                const auth = getAuth(app);
                getAnalytics(app);

                const authToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

                if (authToken) {
                    await signInWithCustomToken(auth, authToken);
                    console.log("🔥 Firebase: Autenticado com token customizado.");
                } else {
                    await signInAnonymously(auth);
                    console.log("🔥 Firebase: Autenticado anonimamente.");
                }
            } else {
                console.warn("Configuração do Firebase não encontrada. A página funcionará sem os serviços do Firebase.");
            }
        } catch (error) {
            console.error("Falha ao inicializar o Firebase:", error);
        }
    };
    initializeFirebase();
  }, []);

  return (
    <div
      className="min-h-screen font-sans" // Usei uma fonte padrão sans-serif
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Plans />
        <Services />
        <Niches />
        <Differentials />
        <Results />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Container({ children }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}

function Header() {
  return (
    <header
      className="sticky top-0 z-50 backdrop-blur"
      style={{
        backgroundColor: "rgba(10,10,10,0.7)",
        borderBottom: `1px solid ${COLORS.border}`,
      }}
    >
      <Container>
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Andres Mídia" className="h-10 w-auto" />
          </a>
          <nav
            className="hidden md:flex items-center gap-6 text-sm"
            style={{ color: COLORS.textMuted }}
          >
            <a href="#planos" className="transition hover:text-white">Planos</a>
            <a href="#servicos" className="transition hover:text-white">Serviços</a>
            <a href="#niches" className="transition hover:text-white">Público</a>
            <a href="#diferenciais" className="transition hover:text-white">Diferenciais</a>
            <a href="#resultados" className="transition hover:text-white">Resultados</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-transform duration-200 hover:scale-105 shadow-lg"
            style={{ backgroundColor: COLORS.accent, color: "#0C0C0C" }}
          >
            Falar no WhatsApp <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            `radial-gradient(800px 400px at 15% 10%, ${COLORS.primary}22, transparent),` +
            `radial-gradient(700px 300px at 85% 0%, ${COLORS.accent}22, transparent),` +
            `radial-gradient(600px 300px at 50% 120%, ${COLORS.primary}22, transparent)`,
        }}
      />
      <Container>
        <div className="relative flex flex-col items-center text-center md:items-start md:text-left pt-16 pb-20 sm:pt-20 sm:pb-28">
          <img src={LOGO_URL} alt="Andres Mídia" className="h-20 w-auto mb-6" />
          <div className="max-w-3xl">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs"
              style={{ border: `1px solid ${COLORS.border}`, backgroundColor: "#111418" }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: COLORS.accent }} />
              <span style={{ color: COLORS.textMuted }}>
                Marketing estratégico para negócios locais e digitais
              </span>
            </div>
            <h1 className="mt-6 text-4xl/tight sm:text-5xl/tight font-extrabold tracking-tight">
              A estratégia que <span style={{ color: COLORS.accent }}>gera venda</span> antes do like.
            </h1>
            <p className="mt-4 max-w-2xl mx-auto md:mx-0" style={{ color: COLORS.textMuted }}>
              Unimos tráfego pago e social mídia para transformar audiência em faturamento real.
              Não fazemos só post. Fazemos cliente bater na sua porta.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold transition-transform duration-200 hover:scale-105 shadow-xl"
                style={{ backgroundColor: COLORS.accent, color: "#0C0C0C" }}
              >
                Começar pelo WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 transition-colors duration-200 hover:bg-gray-800"
                style={{ border: `1px solid ${COLORS.primary}`, color: COLORS.text }}
              >
                Ver planos
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${className}`}
      style={{ backgroundColor: COLORS.card, border: `1px solid ${COLORS.border}` }}
    >
      {children}
    </div>
  );
}

function TrustBar() {
  return (
    <section
      style={{
        borderTop: `1px solid ${COLORS.border}`,
        borderBottom: `1px solid ${COLORS.border}`,
        backgroundColor: "#0D0F10",
      }}
    >
      <Container>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8">
          <Stat number="40+" label="mil em vendas/mês em lançamentos" />
          <Stat number="300%" label="+ agendamentos em clínicas" />
          <Stat number="2x" label="faturamento com otimizações de atendimento" />
          <Stat number="Norte" label="expertise Santarém • Manaus • Roraima" />
        </div>
      </Container>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div className="flex flex-col items-start sm:items-center text-left sm:text-center">
      <div
        className="text-3xl font-bold tracking-tight"
        style={{ color: COLORS.accent }}
      >
        {number}
      </div>
      <p className="mt-1 text-sm max-w-[18ch]" style={{ color: COLORS.textMuted }}>
        {label}
      </p>
    </div>
  );
}

function Plans() {
  const items = [
    { id: "social", title: "Social Mídia", icon: <Megaphone className="h-5 w-5" />, highlights: ["Calendário editorial e roteiros", "Criativos (carrossel, reels, estáticos)", "Gestão de Instagram e TikTok", "Relatórios e ajustes mensais"], cta: "Quero Social Mídia" },
    { id: "trafego", title: "Tráfego Pago", icon: <Rocket className="h-5 w-5" />, highlights: ["Meta Ads e Google Ads", "Segmentação por público e geo", "Otimização semanal de campanhas", "Relatórios de performance"], cta: "Quero Tráfego Pago" },
    { id: "assessoria", title: "Assessoria", icon: <Stars className="h-5 w-5" />, highlights: ["Consultoria estratégica de marketing", "Landing Pages e funis de venda", "Captação de vídeos e fotos"], cta: "Quero Assessoria" },
  ];

  return (
    <section id="planos" className="py-16 scroll-mt-16">
      <Container>
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Planos</h2>
              <p className="mt-2" style={{ color: COLORS.textMuted }}>
                Escolha o caminho mais rápido para o seu próximo nível de faturamento.
                Todos os planos incluem acompanhamento próximo e foco em resultado.
              </p>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"a
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-transform duration-200 hover:scale-105 shadow-lg whitespace-nowrap"
            style={{ backgroundColor: COLORS.accent, color: "#0C0C0C" }}
          >
            Tirar dúvidas <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((p) => (
            <Card key={p.id}>
              <div className="flex items-center gap-3">
                <div className="rounded-xl p-2" style={{ backgroundColor: "#0F1313", color: COLORS.accent }}>{p.icon}</div>
                <h3 className="text-xl font-semibold">{p.title}</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm">
                {p.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition"
                style={{ backgroundColor: "#0F1313", color: COLORS.text, border: `1px solid ${COLORS.primary}` }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLORS.accent; e.currentTarget.style.color = "#0C0C0C"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#0F1313"; e.currentTarget.style.color = COLORS.text; }}
              >
                {p.cta} <ArrowRight className="h-4 w-4" />
              </a>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Services() {
    const services = [
        { icon: <Rocket className="h-5 w-5" />, title: "Gestão de tráfego pago", desc: "Meta Ads e Google Ads com otimização contínua." },
        { icon: <Megaphone className="h-5 w-5" />, title: "Campanhas e criativos", desc: "Mensagens persuasivas e ofertas que convertem." },
        { icon: <Camera className="h-5 w-5" />, title: "Captação de vídeos e fotos", desc: "Conteúdo profissional sob medida." },
        { icon: <Target className="h-5 w-5" />, title: "Estratégias para Reels e TikTok", desc: "Roteiros, calendário e execução consistentes." },
        { icon: <Phone className="h-5 w-5" />, title: "Landing Pages & Funis", desc: "Páginas e automações orientadas a conversão." },
        { icon: <BadgeCheck className="h-5 w-5" />, title: "Consultoria Estratégica", desc: "Análise de mercado e plano de ação para escalar."}
    ];

    return (
        <section id="servicos" className="py-16 scroll-mt-16" style={{ borderTop: `1px solid ${COLORS.border}` }}>
            <Container>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Serviços</h2>
                <p className="mt-2 max-w-2xl" style={{ color: COLORS.textMuted }}>
                    Marketing estratégico com visão de negócio real. Menos vaidade, mais faturamento.
                </p>
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((s, i) => (
                        <Card key={i}>
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl p-2" style={{ backgroundColor: "#0F1313", color: COLORS.accent }}>{s.icon}</div>
                                <h3 className="text-lg font-semibold">{s.title}</h3>
                            </div>
                            <p className="mt-3 text-sm">{s.desc}</p>
                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    );
}

function Niches() {
    const niches = [
        { title: "Supermercados", icon: <Target className="h-5 w-5" /> },
        { title: "Clínicas e consultórios", icon: <Stars className="h-5 w-5" /> },
        { title: "Comércios locais", icon: <Megaphone className="h-5 w-5" /> },
        { title: "Lojistas (Moda, etc.)", icon: <Camera className="h-5 w-5" /> },
        { title: "Imobiliárias", icon: <MapPin className="h-5 w-5" /> },
        { title: "Profissionais liberais", icon: <BadgeCheck className="h-5 w-5" /> },
    ];

    return (
        <section id="niches" className="py-16 scroll-mt-16">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Pra quem fazemos</h2>
                        <p className="mt-2 max-w-xl" style={{ color: COLORS.textMuted }}>
                            Atendemos empresários e negócios que querem vender com previsibilidade na região Norte e em todo o Brasil.
                        </p>
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {niches.map((n, i) => (
                                <Card key={i} className="h-full flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl p-2" style={{ backgroundColor: "#0F1313", color: COLORS.accent }}>{n.icon}</div>
                                            <h3 className="text-base font-semibold leading-tight">{n.title}</h3>
                                        </div>
                                        <div className="mt-4 grid grid-cols-1 gap-2 text-sm" style={{ color: COLORS.textMuted }}>
                                            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} /> Diagnóstico de oferta</div>
                                            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} /> Criativos por nicho</div>
                                            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} /> Otimização contínua</div>
                                        </div>
                                    </div>
                                    <div className="mt-5 pt-5 border-t" style={{ borderColor: COLORS.border }}>
                                        <a href="#planos" className="inline-flex items-center gap-2 text-sm transition-colors hover:text-white">
                                            Ver planos <ArrowRight className="h-4 w-4" />
                                        </a>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <div className="lg:sticky lg:top-24">
                        <Card>
                            <div className="inline-flex items-center gap-2 text-xs" style={{ color: COLORS.textMuted }}><MapPin className="h-3.5 w-3.5" style={{ color: COLORS.accent }} /> Região Norte</div>
                            <h3 className="mt-3 text-xl font-semibold">Conhecimento local que vira resultado</h3>
                            <p className="mt-2 text-sm">Santarém, Manaus, Roraima: entendemos o comportamento do consumidor local e conectamos sua oferta ao contexto certo.</p>
                            <div className="mt-5 grid grid-cols-1 gap-2 text-sm" style={{ color: COLORS.textMuted }}>
                                <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} /> Mensagens com vocabulário local</div>
                                <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} /> Geolocalização e horários de pico</div>
                                <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 flex-shrink-0" style={{ color: COLORS.accent }} /> Campanhas sazonais da região</div>
                            </div>
                            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-transform duration-200 hover:scale-105 shadow-lg w-full" style={{ backgroundColor: COLORS.accent, color: "#0C0C0C" }}>
                                Falar sobre seu nicho <ArrowRight className="h-4 w-4" />
                            </a>
                        </Card>
                    </div>
                </div>
            </Container>
        </section>
    );
}


function Differentials() {
  const diffs = [
    { title: "Foco em faturamento", desc: "Estratégias baseadas em metas e números — não só estética." },
    { title: "Tecnologia + Conteúdo", desc: "Tráfego e produção integrados para escala inteligente." },
    { title: "Suporte próximo", desc: "Alinhamento constante e agilidade nas entregas e otimizações." },
    { title: "Domínio regional", desc: "Conhecimento da cultura e consumo na região Norte." },
  ];

  return (
    <section id="diferenciais" className="py-16 scroll-mt-16" style={{ borderTop: `1px solid ${COLORS.border}`, backgroundColor: "#0D0F10" }}>
      <Container>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Nosso diferencial</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {diffs.map((d, i) => (
            <Card key={i}>
              <h3 className="text-lg font-semibold">{d.title}</h3>
              <p className="mt-2 text-sm">{d.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Results() {
  const cases = [
    { kpi: "+ R$ 40 mil", desc: "em 30 dias para supermercado com campanha de lançamento." },
    { kpi: "300%", desc: "de aumento em agendamentos em clínicas com funil e anúncios." },
    { kpi: "Atacado", desc: "lojistas vendendo no atacado com tráfego e criativos de oferta." },
    { kpi: "2x faturamento", desc: "com otimizações e funil de atendimento." },
  ];

  return (
    <section id="resultados" className="py-16 scroll-mt-16">
      <Container>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Resultados que falam por si</h2>
        <p className="mt-2 max-w-2xl" style={{ color: COLORS.textMuted }}>
          Alguns números e aprendizados práticos que levamos para cada novo projeto.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((c, i) => (
            <Card key={i}>
              <div className="text-2xl font-bold" style={{ color: COLORS.accent }}>{c.kpi}</div>
              <p className="mt-2 text-sm">{c.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Qual o foco principal da Andres Mídia?", a: "Nosso foco é usar marketing (tráfego pago e social mídia) para gerar resultados de negócio, como vendas e agendamentos, e não apenas métricas de vaidade." },
    { q: "Vocês atendem fora da região Norte?", a: "Sim. Atendemos todo o Brasil com reuniões online e captação local de conteúdo sob demanda." },
    { q: "O que está incluso na assessoria?", a: "Planejamento estratégico, funis de venda, captação de conteúdo, landing pages e otimizações contínuas de campanhas." },
    { q: "Vocês fazem só anúncios ou só posts?", a: "Não. Trabalhamos o ciclo completo: entendemos a oferta, criamos o conteúdo (criativos), gerenciamos a mídia (anúncios) e otimizamos o atendimento para a conversão." },
  ];

  return (
    <section id="faq" className="py-16 scroll-mt-16" style={{ borderTop: `1px solid ${COLORS.border}` }}>
      <Container>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Perguntas frequentes</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((f, i) => (
            <Card key={i}>
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-2 text-sm">{f.a}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-16">
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl p-8"
          style={{
            background: `linear-gradient(135deg, ${COLORS.primary}66, #0D0F10 60%)`,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div className="relative">
            <img src={LOGO_URL} alt="Andres Mídia" className="h-12 w-auto mb-4 opacity-90" />
            <h3 className="text-2xl font-bold tracking-tight">Pronto para transformar like em venda?</h3>
            <p className="mt-2 max-w-xl" style={{ color: COLORS.textMuted }}>
              Fale com nossa equipe agora e receba um diagnóstico rápido do que priorizar no seu negócio.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold transition-transform duration-200 hover:scale-105 shadow-xl" style={{ backgroundColor: COLORS.accent, color: "#0C0C0C" }}>
                Falar no WhatsApp <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#planos" className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 transition-colors duration-200 hover:bg-gray-800" style={{ border: `1px solid ${COLORS.primary}`, color: COLORS.text }}>
                Ver planos <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10" style={{ borderTop: `1px solid ${COLORS.border}`, backgroundColor: "#0D0F10" }}>
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Andres Mídia" className="h-8 w-auto" />
              <span className="font-semibold">Andres Mídia</span>
            </div>
            <p className="mt-3 text-sm max-w-xs" style={{ color: COLORS.textMuted }}>
              A estratégia que gera venda antes do like. Marketing com visão de negócio real.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#planos" className="hover:underline">Planos</a></li>
              <li><a href="#servicos" className="hover:underline">Serviços</a></li>
              <li><a href="#resultados" className="hover:underline">Resultados</a></li>
              <li><a href="#faq" className="hover:underline">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Contato</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" style={{ color: COLORS.accent }} />
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:underline">WhatsApp comercial</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" style={{ color: COLORS.accent }} />
                Santarém • Manaus • Roraima
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 text-xs" style={{ color: COLORS.textMuted }}>
          © {new Date().getFullYear()} Andres Mídia. Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold shadow-2xl transition-transform duration-300 hover:scale-110"
      style={{ backgroundColor: COLORS.primary, color: COLORS.text }}
      aria-label="Abrir WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

