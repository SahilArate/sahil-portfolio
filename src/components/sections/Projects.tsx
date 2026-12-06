"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { tokens } from "@/tokens";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";
import type { Project } from "@/types";

// ── QueryGraph-themed mini visual ────────────────────────────────────────────
function QueryGraphVisual() {
  return (
    <div
      style={{ position: "relative", width: "160px", height: "160px", flexShrink: 0 }}
      aria-hidden="true"
    >
      {/* Pulse rings */}
      {[0, 0.9].map((delay, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            border: "1px solid rgba(99,255,180,0.18)",
            animation: `qgPulse 2.8s ease-out infinite`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}

      {/* Satellite nodes */}
      {[
        { top: "6px",   left: "50%",  transform: "translateX(-50%)", label: "BP",  color: "#63ffb4" },
        { top: "50%",   right: "4px", transform: "translateY(-50%)", label: "SO",  color: "#a78bfa" },
        { bottom: "6px",left: "50%",  transform: "translateX(-50%)", label: "INV", color: "#f472b6" },
        { top: "50%",   left: "4px",  transform: "translateY(-50%)", label: "PAY", color: "#38bdf8" },
      ].map((node, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: "32px",
            height: "32px",
            background: "rgba(14,14,22,0.92)",
            border: `1px solid ${node.color}44`,
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "9px",
            fontWeight: 700,
            color: node.color,
            letterSpacing: "0.04em",
            animation: "qgNode 3.2s ease-in-out infinite",
            animationDelay: `${i * 0.8}s`,
            top: node.top,
            bottom: node.bottom,
            left: node.left,
            right: node.right,
            transform: node.transform,
          }}
        >
          {node.label}
        </div>
      ))}

      {/* Centre — LLM brain */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "52px",
          height: "52px",
          background: "rgba(99,255,180,0.08)",
          border: "1px solid rgba(99,255,180,0.35)",
          borderRadius: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.4rem",
          boxShadow: "0 0 28px rgba(99,255,180,0.22)",
          zIndex: 2,
        }}
      >
        🧠
      </div>

      <style>{`
        @keyframes qgPulse {
          0%   { transform: translate(-50%,-50%) scale(0.75); opacity: 0.8; }
          100% { transform: translate(-50%,-50%) scale(1.9);  opacity: 0; }
        }
        @keyframes qgNode {
          0%,100% { border-color: rgba(255,255,255,0.06); box-shadow: none; }
          50%     { box-shadow: 0 0 10px currentColor; }
        }
      `}</style>
    </div>
  );
}

// ── Cloud AI Discovery visual ─────────────────────────────────────────────────
function CloudDiscoveryVisual() {
  const clouds = [
    { label: "AWS", top: "14px", left: "12px", color: "#f59e0b" },
    { label: "GCP", top: "14px", right: "12px", color: "#38bdf8" },
    { label: "AZ", bottom: "14px", left: "50%", color: "#60a5fa" },
  ];

  return (
    <div
      style={{ position: "relative", width: "160px", height: "160px", flexShrink: 0 }}
      aria-hidden="true"
    >
      {[0, 0.9].map((delay, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "82px",
            height: "82px",
            borderRadius: "50%",
            border: "1px solid rgba(56,189,248,0.22)",
            animation: "cloudDiscoveryPulse 2.8s ease-out infinite",
            animationDelay: `${delay}s`,
          }}
        />
      ))}

      {clouds.map((cloud) => (
        <div
          key={cloud.label}
          style={{
            position: "absolute",
            top: cloud.top,
            bottom: cloud.bottom,
            left: cloud.left,
            right: cloud.right,
            transform: cloud.left === "50%" ? "translateX(-50%)" : undefined,
            width: "38px",
            height: "38px",
            borderRadius: "10px",
            background: "rgba(14,14,22,0.92)",
            border: `1px solid ${cloud.color}55`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "9px",
            fontWeight: 800,
            color: cloud.color,
            boxShadow: `0 0 18px ${cloud.color}16`,
          }}
        >
          {cloud.label}
        </div>
      ))}

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "56px",
          height: "56px",
          borderRadius: "16px",
          background: "rgba(56,189,248,0.10)",
          border: "1px solid rgba(56,189,248,0.38)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.45rem",
          boxShadow: "0 0 30px rgba(56,189,248,0.24)",
          zIndex: 2,
        }}
      >
        🛡️
      </div>

      <style>{`
        @keyframes cloudDiscoveryPulse {
          0%   { transform: translate(-50%,-50%) scale(0.75); opacity: 0.9; }
          100% { transform: translate(-50%,-50%) scale(1.9);  opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ── Generic topology visual for other featured projects ───────────────────────
function TopologyMini() {
  return (
    <div
      style={{ position: "relative", width: "160px", height: "160px", flexShrink: 0 }}
      aria-hidden="true"
    >
      {[0, 0.8].map((delay, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: "80px", height: "80px",
            borderRadius: "50%",
            border: "1px solid rgba(99,255,180,0.2)",
            animation: `topoPulse 2.5s ease-out infinite`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
      {[
        { top: "8px",    left: "8px",   label: "☁" },
        { top: "8px",    right: "8px",  label: "△" },
        { bottom: "8px", left: "8px",   label: "◎" },
        { bottom: "8px", right: "8px",  label: "▦" },
      ].map((node, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: "34px", height: "34px",
            background: "rgba(16,16,24,0.9)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.85rem",
            animation: "nodePulse 3s ease-in-out infinite",
            animationDelay: `${i * 0.75}s`,
            top: node.top,
            bottom: node.bottom,
            left: node.left,
            right: node.right,
          }}
        >
          {node.label}
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          width: "50px", height: "50px",
          background: "rgba(99,255,180,0.1)",
          border: "1px solid rgba(99,255,180,0.3)",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.3rem",
          boxShadow: "0 0 24px rgba(99,255,180,0.2)",
          zIndex: 2,
        }}
      >
        ⚡
      </div>
      <style>{`
        @keyframes topoPulse {
          0%   { transform: translate(-50%,-50%) scale(0.8);  opacity: 0.8; }
          100% { transform: translate(-50%,-50%) scale(1.8);  opacity: 0; }
        }
        @keyframes nodePulse {
          0%,100% { border-color: rgba(255,255,255,0.08); box-shadow: none; }
          50%     { border-color: rgba(99,255,180,0.3); box-shadow: 0 0 12px rgba(99,255,180,0.2); }
        }
      `}</style>
    </div>
  );
}

// ── FeaturedProject ───────────────────────────────────────────────────────────
function FeaturedProject({ project }: { project: Project }) {
  const shouldReduceMotion = useReducedMotion();

  // Pick the right visual based on project id
  const Visual =
    project.id === "cloud-ai-discovery-agent"
      ? CloudDiscoveryVisual
      : project.id === "querygraph"
        ? QueryGraphVisual
        : TopologyMini;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4, transition: { duration: 0.2 } }}
      style={{
        gridColumn: "1 / -1",
        background: tokens.colors.bgCard,
        border: `1px solid ${tokens.colors.borderAccent}`,
        borderRadius: tokens.radius.lg,
        overflow: "hidden",
        position: "relative",
        transition: `box-shadow ${tokens.transition.base}`,
      }}
    >
      {/* Gradient top line */}
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "1px",
          background: `linear-gradient(90deg, ${tokens.colors.accentGreen}, ${tokens.colors.accentPurple}, ${tokens.colors.accentPink})`,
        }}
      />

      <div
        style={{
          padding: tokens.spacing.xxl,
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: tokens.spacing.xxl,
          alignItems: "start",
        }}
        className="featured-grid"
      >
        <div>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: tokens.spacing.sm,
              padding: `4px 12px`,
              background: `color-mix(in srgb, ${tokens.colors.accentGreen} 10%, transparent)`,
              border: `1px solid ${tokens.colors.borderAccent}`,
              borderRadius: tokens.radius.full,
              fontSize: tokens.font.xs,
              fontWeight: 700,
              color: tokens.colors.accentGreen,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: tokens.spacing.lg,
            }}
          >
            ✦ Latest Project
          </div>

          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: tokens.font.xl,
              fontWeight: 800,
              color: tokens.colors.textPrimary,
              letterSpacing: "-0.02em",
              marginBottom: tokens.spacing.md,
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontSize: tokens.font.md,
              color: tokens.colors.textMuted,
              lineHeight: 1.75,
              marginBottom: tokens.spacing.xl,
              maxWidth: "560px",
            }}
          >
            {project.longDescription}
          </p>

          {/* Metrics */}
          {project.metrics && (
            <div
              style={{
                display: "flex",
                gap: tokens.spacing.xl,
                marginBottom: tokens.spacing.xl,
                flexWrap: "wrap",
              }}
            >
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <span
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: tokens.font.xl,
                      fontWeight: 800,
                      color: tokens.colors.accentGreen,
                    }}
                  >
                    {m.value}
                  </span>
                  <span
                    style={{
                      fontSize: tokens.font.xs,
                      color: tokens.colors.textMuted,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: tokens.spacing.sm,
              marginBottom: tokens.spacing.xl,
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: `4px 11px`,
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid ${tokens.colors.borderPrimary}`,
                  borderRadius: tokens.radius.full,
                  fontSize: "11px",
                  fontWeight: 500,
                  color: tokens.colors.textMuted,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: tokens.spacing.md, flexWrap: "wrap" }}>
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" variant="primary" size="sm">
                {project.id === "cloud-ai-discovery-agent" ? "↗ API Docs" : "↗ Live Demo"}
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} target="_blank" variant="secondary" size="sm">
                <Image src="/github-logo.png" alt="" width={16} height={16} style={{ marginRight: "6px", verticalAlign: "middle" }} />
                GitHub
              </Button>
            )}
          </div>
        </div>

        {/* Visual */}
        <div className="featured-visual">
          <Visual />
        </div>
      </div>
    </motion.div>
  );
}

// ── ProjectCard ───────────────────────────────────────────────────────────────
function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Card accentColor={project.accentColor} delay={index * 0.1} padding={tokens.spacing.xl}>
      <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing.lg, height: "100%" }}>
        {/* Top */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div
            style={{
              width: "42px", height: "42px",
              borderRadius: tokens.radius.md,
              background: `color-mix(in srgb, ${project.accentColor} 12%, transparent)`,
              border: `1px solid color-mix(in srgb, ${project.accentColor} 25%, transparent)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
            }}
            aria-hidden="true"
          >
            {project.icon}
          </div>
          <span
            style={{
              padding: `4px 10px`,
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${tokens.colors.borderPrimary}`,
              borderRadius: tokens.radius.full,
              fontSize: "11px",
              fontWeight: 600,
              color: tokens.colors.textMuted,
              fontFamily: "var(--font-display)",
            }}
          >
            {project.tags[0]}
          </span>
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: tokens.font.lg,
              fontWeight: 700,
              color: tokens.colors.textPrimary,
              marginBottom: tokens.spacing.sm,
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontSize: tokens.font.sm,
              color: tokens.colors.textMuted,
              lineHeight: 1.7,
            }}
          >
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              style={{
                padding: "4px 10px",
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${tokens.colors.borderPrimary}`,
                borderRadius: tokens.radius.full,
                fontSize: "11px",
                color: tokens.colors.textMuted,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        {(project.liveUrl || project.githubUrl) && (
          <div style={{ display: "flex", gap: tokens.spacing.sm }}>
            {project.liveUrl && (
              <Button href={project.liveUrl} target="_blank" variant="primary" size="sm">
                ↗ Live
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} target="_blank" variant="secondary" size="sm">
                <Image src="/github-logo.png" alt="" width={16} height={16} style={{ marginRight: "6px", verticalAlign: "middle" }} />
                Code
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="section-wrapper"
      aria-labelledby="projects-heading"
    >
      <SectionHeader
        tag="Work"
        title="Featured"
        titleAccent="Projects"
        description="Innovative solutions that showcase my passion and expertise."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: tokens.spacing.xl,
        }}
      >
        {featured.map((p) => (
          <FeaturedProject key={p.id} project={p} />
        ))}

        {rest.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .featured-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-visual {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}