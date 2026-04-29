import { motion } from 'motion/react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import { useTheme } from '../context/ThemeContext';

const reasons = [
  {
    emoji: '💰',
    icon: '☀️',
    title: 'Make Money From Sun',
    desc: 'Save up to 90% on electricity bills and make money by selling excess solar units back to the grid via net metering.',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.14), rgba(249,115,22,0.08))',
    borderColor: 'rgba(245,158,11,0.22)',
  },
  {
    emoji: '🏛️',
    icon: '₹',
    title: 'Attractive Solar Subsidy',
    desc: 'Avail up to ₹78,000 solar subsidy by Central Government on installing a solar panel for home. *State subsidies also available.',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, rgba(59,130,246,0.14), rgba(6,182,212,0.08))',
    borderColor: 'rgba(59,130,246,0.22)',
  },
  {
    emoji: '🔧',
    icon: '⚙️',
    title: 'Reliability & Low Maintenance',
    desc: 'Solar systems incur minimal Operation & Maintenance (O&M) expenses and assures complete peace of mind for 25 years.',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.14), rgba(5,150,105,0.08))',
    borderColor: 'rgba(16,185,129,0.22)',
  },
  {
    emoji: '🌱',
    icon: '🌿',
    title: 'Environmental Responsibility',
    desc: '1 kW of solar system is equivalent to planting 154+ trees and prevents 30+ tons of CO₂ emission within 25 years.',
    color: '#22c55e',
    gradient: 'linear-gradient(135deg, rgba(34,197,94,0.14), rgba(16,185,129,0.08))',
    borderColor: 'rgba(34,197,94,0.22)',
  },
  {
    emoji: '🏠',
    icon: '📈',
    title: 'Best Investment for Your Home',
    desc: 'With a payback period within 3–4 years, the returns for solar panel for home are more than 20% and assured for 25 years.',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.14), rgba(168,85,247,0.08))',
    borderColor: 'rgba(139,92,246,0.22)',
  },
  {
    emoji: '⚡',
    icon: '🔒',
    title: 'Protection Against Rising Costs',
    desc: 'Lock your electricity cost for the next 25 years and gain energy independence from rising utility tariffs.',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, rgba(249,115,22,0.14), rgba(245,158,11,0.08))',
    borderColor: 'rgba(249,115,22,0.22)',
  },
];

export function WhyGoSolar() {
  const { isDark } = useTheme();

  const txt       = isDark ? '#ffffff'                 : '#0f172a';
  const txtMuted  = isDark ? 'rgba(255,255,255,0.60)'  : '#475569';
  const txtFaint  = isDark ? 'rgba(255,255,255,0.42)'  : '#64748b';

  return (
    <section
      className="relative z-10 py-20 px-6 overflow-hidden"
      aria-label="Why go solar"
    >
      {/* bg glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: isDark
          ? 'radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.05), transparent 65%)'
          : 'radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.04), transparent 65%)',
      }} />

      <div className="max-w-7xl mx-auto relative">

        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ color: txt, fontFamily: 'var(--font-orbitron)' }}
          >
            Why <span className="gradient-text-solar">Go Solar</span>?
          </h2>
          <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: txtMuted }}>
            Solar systems help you reduce your electricity bills and become more energy independent.
          </p>
        </AnimatedSection>

        {/* 2×3 Card Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <StaggerItem key={r.title}>
              <motion.div
                className="rounded-2xl p-7 h-full text-center flex flex-col items-center relative overflow-hidden group"
                style={{
                  background: isDark ? r.gradient : r.gradient.replace('0.14', '0.08').replace('0.08', '0.04'),
                  border: `1px solid ${r.borderColor}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 16px 50px ${r.color}20`,
                }}
              >
                {/* Large icon emoji */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 relative z-10"
                  style={{
                    background: isDark
                      ? `${r.color}18`
                      : `${r.color}12`,
                    border: `1px solid ${r.color}25`,
                    boxShadow: `0 4px 20px ${r.color}18`,
                  }}
                >
                  {r.emoji}
                </div>

                <h3
                  className="font-bold text-base mb-3 relative z-10"
                  style={{ color: r.color, fontFamily: 'var(--font-space)' }}
                >
                  {r.title}
                </h3>

                <p
                  className="text-sm leading-relaxed relative z-10"
                  style={{ color: txtFaint }}
                >
                  {r.desc}
                </p>

                {/* Hover glow circle */}
                <div
                  className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle, ${r.color}, transparent)` }}
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
