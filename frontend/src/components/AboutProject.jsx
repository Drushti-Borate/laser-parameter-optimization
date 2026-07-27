import React, { useState } from 'react';
import {
  Cpu, Database, BarChart2, Globe, Layers, Zap, Target, Rocket,
  BookOpen, Code2, FlaskConical, BrainCircuit, CheckCircle2,
  ArrowDown, Star, Users, Award, TrendingUp, Settings2, Microscope,
  ChevronRight
} from 'lucide-react';
import './AboutProject.css';

/* ─── Static Data ─────────────────────────────────────────── */

const INPUT_FEATURES = [
  'Material', 'Laser Power (W)', 'Pulse Frequency (Hz)',
  'Pulse Duration (ns)', 'Scan Speed (mm/min)',
  'Hatch Spacing (µm)', 'No. of Passes', 'Spot Diameter (µm)',
];

const OUTPUT_PARAMS = [
  'Dimple Diameter (µm)', 'Dimple Depth (µm)',
  'HAZ (µm)', 'Spatter Index',
  'Surface Roughness Ra (µm)', 'MRR (mm³/min)',
];

const TECH_STACK = [
  { name: 'Python', icon: '🐍', desc: 'Core ML & backend language', color: '#3776AB' },
  { name: 'Scikit-Learn', icon: '🤖', desc: 'Machine learning library', color: '#F7931E' },
  { name: 'FastAPI', icon: '⚡', desc: 'High-performance REST API', color: '#009688' },
  { name: 'React', icon: '⚛️', desc: 'Frontend UI framework', color: '#61DAFB' },
  { name: 'JavaScript', icon: '📜', desc: 'Frontend scripting language', color: '#F7DF1E' },
  { name: 'Chart.js', icon: '📊', desc: 'Interactive data visualisation', color: '#FF6384' },
  { name: 'HTML / CSS', icon: '🎨', desc: 'Structure & styling', color: '#E44D26' },
  { name: 'Joblib', icon: '💾', desc: 'Model serialisation & I/O', color: '#4CAF50' },
  { name: 'JSON', icon: '📋', desc: 'Data interchange & storage', color: '#8BC34A' },
  { name: 'jsPDF', icon: '📄', desc: 'PDF report generation', color: '#D32F2F' },
];

const ML_STEPS = [
  { icon: Database, label: 'Dataset', desc: 'Nanosecond laser process data' },
  { icon: Settings2, label: 'Preprocessing', desc: 'Encoding, scaling & splitting' },
  { icon: BrainCircuit, label: 'Training', desc: 'RF · ET · Gradient Boosting' },
  { icon: BarChart2, label: 'Evaluation', desc: 'R², MAE & RMSE metrics' },
  { icon: Star, label: 'Best Model', desc: 'Gradient Boosting selected' },
  { icon: Layers, label: 'Model Saving', desc: 'Serialised with Joblib' },
  { icon: Zap, label: 'Backend API', desc: 'FastAPI prediction service' },
  { icon: Globe, label: 'Dashboard', desc: 'React web application' },
  { icon: Target, label: 'Prediction', desc: 'Real-time output generation' },
  { icon: BookOpen, label: 'Reports', desc: 'PDF & CSV exports' },
];

const PERFORMANCE = [
  { model: 'Random Forest', r2: 0.883, mae: 1.55, rmse: 2.43, best: false },
  { model: 'Extra Trees', r2: 0.884, mae: 1.47, rmse: 2.28, best: false },
  { model: 'Gradient Boosting', r2: 0.974, mae: 0.81, rmse: 1.24, best: true },
];

const APPLICATIONS = [
  { icon: Microscope, title: 'Laser Micromachining', desc: 'Precise surface texturing and micro-feature fabrication at sub-millimetre scale.' },
  { icon: FlaskConical, title: 'Biomedical Manufacturing', desc: 'Implant surface engineering for improved osseointegration and biocompatibility.' },
  { icon: Cpu, title: 'Microelectronics', desc: 'PCB drilling, semiconductor scribing and thin-film patterning.' },
  { icon: Settings2, title: 'Automotive', desc: 'Engine surface texturing to reduce friction and enhance fuel efficiency.' },
  { icon: Rocket, title: 'Aerospace', desc: 'High-strength alloy machining with minimal heat-affected zones.' },
  { icon: Target, title: 'Precision Manufacturing', desc: 'Tight-tolerance component production with predictable, repeatable output.' },
];

const FUTURE_SCOPE = [
  { icon: Database, title: 'Real Experimental Data', desc: 'Integrating live lab datasets to continuously retrain and refine model accuracy.' },
  { icon: BrainCircuit, title: 'Deep Learning Models', desc: 'Exploring ANN and transformer-based architectures for higher predictive power.' },
  { icon: BarChart2, title: 'Explainable AI (XAI)', desc: 'SHAP & LIME integration to make model decisions transparent and interpretable.' },
  { icon: Globe, title: 'Cloud Deployment', desc: 'Containerised deployment via Docker and Kubernetes on AWS / GCP.' },
  { icon: Zap, title: 'IoT Laser Monitoring', desc: 'Real-time sensor data ingestion for closed-loop parameter optimisation.' },
  { icon: TrendingUp, title: 'Multi-material Optimisation', desc: 'Extended material library with transfer-learning for unseen alloys.' },
];

const ARCH_STEPS = [
  'Dataset (CSV)', 'Model Training', 'Saved Model (.joblib)',
  'FastAPI Backend', 'React Dashboard', 'Prediction Engine',
  'History System', 'PDF / CSV Reports',
];

/* ─── Component ─────────────────────────────────────────── */
const AboutProject = () => {
  const [activeArch, setActiveArch] = useState(null);

  return (
    <div className="about-page">

      {/* ══ HERO ════════════════════════════════════════════ */}
      <section className="about-hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">
            <FlaskConical size={14} /> Research Project &nbsp;·&nbsp; v1.0.0 &nbsp;·&nbsp; Active
          </div>
          <h1 className="hero-title">
            Application of AI/ML Learning Models<br />
            <span className="hero-gradient">for Nanosecond Laser Process</span><br />
            Parameter Optimization
          </h1>
          <p className="hero-subtitle">
            AI-powered prediction platform for optimising nanosecond laser process parameters
            with real-time analytics and professional report generation.
          </p>
          <div className="hero-stats">
            {[
              { label: 'Input Features', val: '8' },
              { label: 'Output Parameters', val: '6' },
              { label: 'Best R² Score', val: '0.974' },
              { label: 'ML Models Compared', val: '3' },
            ].map(s => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-val">{s.val}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-illustration">
          <div className="laser-animation">
            <div className="laser-ring r1" />
            <div className="laser-ring r2" />
            <div className="laser-ring r3" />
            <div className="laser-core">
              <Zap size={32} color="#fff" />
            </div>
            <div className="laser-beam" />
          </div>
        </div>
      </section>

      {/* ══ OVERVIEW ════════════════════════════════════════ */}
      <section className="about-section">
        <div className="section-header-about">
          <BookOpen size={22} className="section-icon" />
          <h2>Project Overview</h2>
        </div>
        <div className="overview-grid">
          {[
            {
              title: '🎯 Problem Statement',
              body: 'Nanosecond laser processes involve complex, interdependent parameters. Manually selecting optimal settings is time-consuming, costly, and error-prone, leading to poor surface quality and material waste.',
            },
            {
              title: '🔬 Research Objective',
              body: 'Develop a supervised machine learning pipeline to accurately predict key output properties — dimple geometry, heat-affected zone, spatter index, surface roughness, and MRR — from given process inputs.',
            },
            {
              title: '💡 Why This Project',
              body: 'Industrial laser systems lack intelligent assistants. This platform bridges the gap between research-grade ML and practical engineering decision support, reducing trial-and-error cycles significantly.',
            },
            {
              title: '🏭 Industrial Impact',
              body: 'By predicting outcomes before machining begins, engineers save material, reduce machine time, improve product quality, and accelerate process development from weeks to minutes.',
            },
          ].map(c => (
            <div key={c.title} className="overview-card">
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ DATASET ═════════════════════════════════════════ */}
      <section className="about-section alt-bg">
        <div className="section-header-about">
          <Database size={22} className="section-icon" />
          <h2>Dataset Overview</h2>
        </div>
        <div className="dataset-layout">
          <div className="dataset-meta-cards">
            {[
              { label: 'Dataset Name', val: 'Nanosecond Laser Parameters Dataset' },
              { label: 'Input Features', val: '8 Parameters' },
              { label: 'Output Parameters', val: '6 Properties' },
              { label: 'Materials Covered', val: '5 Alloys' },
            ].map(m => (
              <div key={m.label} className="dataset-meta-card">
                <span className="dmc-val">{m.val}</span>
                <span className="dmc-label">{m.label}</span>
              </div>
            ))}
          </div>
          <div className="dataset-params">
            <div className="param-card">
              <h4>📥 Input Features</h4>
              <ul>
                {INPUT_FEATURES.map(f => (
                  <li key={f}><CheckCircle2 size={14} className="check-icon" /> {f}</li>
                ))}
              </ul>
            </div>
            <div className="param-card">
              <h4>📤 Output Parameters</h4>
              <ul>
                {OUTPUT_PARAMS.map(p => (
                  <li key={p}><CheckCircle2 size={14} className="check-icon output" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TECH STACK ══════════════════════════════════════ */}
      <section className="about-section">
        <div className="section-header-about">
          <Code2 size={22} className="section-icon" />
          <h2>Technology Stack</h2>
        </div>
        <div className="tech-grid">
          {TECH_STACK.map(t => (
            <div key={t.name} className="tech-card" style={{ '--tc': t.color }}>
              <div className="tech-icon">{t.icon}</div>
              <div className="tech-name">{t.name}</div>
              <div className="tech-desc">{t.desc}</div>
              <div className="tech-accent" />
            </div>
          ))}
        </div>
      </section>

      {/* ══ ML WORKFLOW ══════════════════════════════════════ */}
      <section className="about-section alt-bg">
        <div className="section-header-about">
          <BrainCircuit size={22} className="section-icon" />
          <h2>Machine Learning Workflow</h2>
        </div>
        <div className="workflow-timeline">
          {ML_STEPS.map((step, i) => (
            <div key={step.label} className="workflow-step">
              <div className="ws-node">
                <step.icon size={20} />
              </div>
              <div className="ws-content">
                <div className="ws-label">{step.label}</div>
                <div className="ws-desc">{step.desc}</div>
              </div>
              {i < ML_STEPS.length - 1 && (
                <div className="ws-connector"><ArrowDown size={16} /></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ══ MODEL PERFORMANCE ═══════════════════════════════ */}
      <section className="about-section">
        <div className="section-header-about">
          <BarChart2 size={22} className="section-icon" />
          <h2>Model Performance</h2>
        </div>
        <p className="section-intro">Three regression models were trained and benchmarked. The Gradient Boosting Regressor achieved the highest accuracy and was selected as the production model.</p>
        <div className="perf-table-wrap">
          <table className="perf-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>R² Score ↑</th>
                <th>MAE ↓</th>
                <th>RMSE ↓</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PERFORMANCE.map(p => (
                <tr key={p.model} className={p.best ? 'best-row' : ''}>
                  <td><strong>{p.model}</strong></td>
                  <td>
                    <div className="metric-bar-wrap">
                      <span>{p.r2.toFixed(3)}</span>
                      <div className="metric-bar">
                        <div className="metric-fill" style={{ width: `${p.r2 * 100}%`, background: p.best ? '#2563eb' : '#94a3b8' }} />
                      </div>
                    </div>
                  </td>
                  <td>{p.mae.toFixed(2)}</td>
                  <td>{p.rmse.toFixed(2)}</td>
                  <td>{p.best ? <span className="badge-best">✓ Selected</span> : <span className="badge-other">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ══ APPLICATIONS ════════════════════════════════════ */}
      <section className="about-section alt-bg">
        <div className="section-header-about">
          <Globe size={22} className="section-icon" />
          <h2>Industrial Applications</h2>
        </div>
        <div className="app-grid">
          {APPLICATIONS.map(a => (
            <div key={a.title} className="app-card">
              <div className="app-icon-wrap"><a.icon size={26} /></div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ FUTURE SCOPE ════════════════════════════════════ */}
      <section className="about-section">
        <div className="section-header-about">
          <Rocket size={22} className="section-icon" />
          <h2>Future Scope</h2>
        </div>
        <div className="future-grid">
          {FUTURE_SCOPE.map((f, i) => (
            <div key={f.title} className="future-card">
              <div className="future-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="future-icon"><f.icon size={22} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ ARCHITECTURE ════════════════════════════════════ */}
      <section className="about-section alt-bg">
        <div className="section-header-about">
          <Layers size={22} className="section-icon" />
          <h2>Project Architecture</h2>
        </div>
        <div className="arch-diagram">
          {ARCH_STEPS.map((step, i) => (
            <React.Fragment key={step}>
              <div
                className={`arch-node ${activeArch === i ? 'arch-active' : ''}`}
                onMouseEnter={() => setActiveArch(i)}
                onMouseLeave={() => setActiveArch(null)}
              >
                <span className="arch-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="arch-label">{step}</span>
              </div>
              {i < ARCH_STEPS.length - 1 && (
                <div className="arch-arrow"><ChevronRight size={18} /></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ══ CREDITS ═════════════════════════════════════════ */}
      <section className="about-section credits-section">
        <div className="credits-card">
          <div className="credits-glow" />
          <div className="credits-icon"><Award size={40} /></div>
          <h2>Project Credits</h2>
          <div className="credits-table">
            <div className="credits-row"><span>Project</span><span>AI/ML for Nanosecond Laser Optimization</span></div>
            <div className="credits-row"><span>Type</span><span>Research Internship Project</span></div>
            <div className="credits-row"><span>Year</span><span>2026</span></div>
            <div className="credits-row"><span>ML Framework</span><span>Scikit-Learn · Python 3.x</span></div>
            <div className="credits-row"><span>Backend</span><span>FastAPI · Uvicorn</span></div>
            <div className="credits-row"><span>Frontend</span><span>React · Vite · Chart.js</span></div>
            <div className="credits-row"><span>Reports</span><span>jsPDF · html2canvas</span></div>
          </div>
          <p className="credits-footer">
            Built with ❤️ as a full-stack AI research platform — from raw data to production-ready predictions.
          </p>
        </div>
      </section>

    </div>
  );
};

export default AboutProject;
