import { useNavigate } from 'react-router-dom';
import { FadeUp } from './FadeUp';
import { HoverButton } from '@/components/ui/hover-button';
import InteractiveNeuralVortex from '@/components/ui/interactive-neural-vortex-background';

const HEADING_TEXT = 'REVOLUTIONIZING INVESTMENT DUE DILIGENCE WITH AI.';

const TESTIMONIALS_LEFT = [
  {
    name: 'Sarah Chen',
    role: 'Managing Director',
    company: 'Meridian Capital',
    text: 'Cut our due diligence cycle from 3 weeks to 48 hours. The SEC filing analysis alone saved us hundreds of analyst hours.',
  },
  {
    name: 'James Whitfield',
    role: 'VP, Risk Analysis',
    company: 'Northbridge Partners',
    text: 'Caught a material liability buried in a 400-page 10-K that our team missed. Paid for itself on the first deal.',
  },
];

const TESTIMONIALS_RIGHT = [
  {
    name: 'Priya Ramanathan',
    role: 'Principal',
    company: 'Apex Ventures',
    text: 'The multi-agent pipeline surfaces risks we never thought to look for. It fundamentally changed how we evaluate targets.',
  },
  {
    name: 'Michael Torres',
    role: 'Portfolio Manager',
    company: 'Blackstone',
    text: 'We ran it against 12 past deals — it flagged every issue we found manually, plus three we didn\'t. Incredible accuracy.',
  },
];

function TestimonialCard({
  name,
  role,
  company,
  text,
  delay,
  side,
}: {
  name: string;
  role: string;
  company: string;
  text: string;
  delay: number;
  side: 'left' | 'right';
}) {
  return (
    <FadeUp
      delay={delay}
      y={20}
      style={{
        background: 'rgba(255, 255, 255, 0.04)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: 14,
        padding: '20px 22px',
        maxWidth: 280,
        width: '100%',
        textAlign: side === 'left' ? 'left' : 'right',
      }}
    >
      <p
        style={{
          fontSize: 13,
          lineHeight: 1.6,
          color: 'rgba(255, 255, 255, 0.65)',
          margin: 0,
          fontStyle: 'italic',
        }}
      >
        "{text}"
      </p>
      <div
        style={{
          marginTop: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          alignItems: side === 'left' ? 'flex-start' : 'flex-end',
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.9)',
            fontFamily: "'Orbitron', sans-serif",
            letterSpacing: '0.02em',
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontSize: 11,
            color: 'rgba(255, 255, 255, 0.4)',
            letterSpacing: '0.01em',
          }}
        >
          {role}, {company}
        </span>
      </div>
    </FadeUp>
  );
}

export function HeroSection() {
  const words = HEADING_TEXT.split(' ');
  const navigate = useNavigate();

  return (
    <>
      {/* ── Fixed WebGL neural vortex background ── */}
      <InteractiveNeuralVortex />

      {/* ── Hero section ── */}
      <section
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          height: '100vh',
          padding: '32px 32px 80px 32px',
        }}
        className="hero-section"
      >
        {/* ── Left testimonials ── */}
        <div className="testimonials-col testimonials-left">
          {TESTIMONIALS_LEFT.map((t, i) => (
            <TestimonialCard
              key={t.name}
              {...t}
              delay={1.4 + i * 0.25}
              side="left"
            />
          ))}
        </div>

        {/* ── Right testimonials ── */}
        <div className="testimonials-col testimonials-right">
          {TESTIMONIALS_RIGHT.map((t, i) => (
            <TestimonialCard
              key={t.name}
              {...t}
              delay={1.5 + i * 0.25}
              side="right"
            />
          ))}
        </div>

        {/* ── Center content ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            maxWidth: 800,
            textAlign: 'center',
          }}
        >
          {/* ── Context badge ── */}
          <FadeUp delay={0.05} y={16}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 100,
                padding: '6px 18px',
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#00d4ff',
                  boxShadow: '0 0 8px rgba(0, 212, 255, 0.6)',
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.6)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                AI-Powered Due Diligence Platform
              </span>
            </div>
          </FadeUp>

          {/* ── Heading ── */}
          <h2
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.25em',
              fontSize: 'clamp(24px, 3.2vw, 46px)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: '#fff',
              margin: 0,
              fontFamily: "'Orbitron', sans-serif",
            }}
          >
            {words.map((word, i) => (
              <FadeUp
                key={i}
                as="span"
                delay={0.15 + i * 0.08}
                duration={0.7}
                y={32}
              >
                {word}
              </FadeUp>
            ))}
          </h2>

          {/* ── Subtext ── */}
          <FadeUp
            as="p"
            delay={0.9}
            y={24}
            className="hero-subtext"
            style={{
              marginTop: 20,
              fontSize: 15,
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 520,
              letterSpacing: '0.01em',
            }}
          >
            Our multi-agent AI pipeline parses 10-Ks, proxy statements, and
            corporate filings in minutes — surfacing hidden risks, red-flag
            clauses, and material liabilities that manual review misses.
          </FadeUp>

          {/* ── CTA Button ── */}
          <FadeUp delay={1.1} y={24} style={{ marginTop: 36 }}>
            <HoverButton
              className="hero-cta-btn"
              onClick={() => navigate('/workspace')}
            >
              Launch Copilot Workspace
            </HoverButton>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
