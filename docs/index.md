---
title: VS Team
description: VS Team is a group of Vietnamese IC design and verification engineers building open-source hardware IP for the community.
template: landing.html
---

<section class="vs-hero" aria-labelledby="hero-title">
<div class="vs-wrap vs-hero__grid">
  <div class="vs-hero__copy">
    <p class="vs-eyebrow">VS Team · Vietnamese Systemware</p>
    <h1 id="hero-title" class="vs-display">Chip design, open source in the open world.</h1>
    <p class="vs-lede">We are IC design and verification engineers from Vietnam. We build hardware IP the way industry builds it, from specification and RTL through UVM verification and synthesis, and we publish every stage so other engineers can study it, check it, and reuse it.</p>
    <div class="vs-actions">
      <a class="vs-btn vs-btn--primary" href="vsuart/">See our first IP: VSUART</a>
      <a class="vs-btn vs-btn--ghost" href="https://github.com/Vietnamese-Systemware">GitHub organization</a>
    </div>
    <p class="vs-meta">SystemVerilog · UVM 1.2 · Yosys · OpenSTA · SkyWater 130 nm</p>
  </div>
  <div class="vs-hero__art">
    <svg class="vs-die" viewBox="0 0 400 400" role="img" aria-labelledby="die-title die-desc">
      <title id="die-title">An open IP project as a chip die</title>
      <desc id="die-desc">A die outline with six blocks connected in order: spec, RTL, UVM, SVA, synthesis and STA. Every stage of the flow is published.</desc>
      <rect class="die-pads" x="24" y="24" width="352" height="352"/>
      <rect class="die-body" x="40" y="40" width="320" height="320" rx="4"/>
      <rect class="die-seal" x="52" y="52" width="296" height="296" rx="2"/>
      <path class="die-trace" d="M130 120H270V200H130V280H270"/>
      <path class="die-trace die-trace--flow" d="M130 120H270V200H130V280H270"/>
      <g class="die-block"><rect x="80" y="92" width="100" height="56" rx="3"/><text x="130" y="125">SPEC</text></g>
      <g class="die-block die-block--hot"><rect x="220" y="92" width="100" height="56" rx="3"/><text x="270" y="125">RTL</text></g>
      <g class="die-block"><rect x="220" y="172" width="100" height="56" rx="3"/><text x="270" y="205">UVM</text></g>
      <g class="die-block"><rect x="80" y="172" width="100" height="56" rx="3"/><text x="130" y="205">SVA</text></g>
      <g class="die-block"><rect x="80" y="252" width="100" height="56" rx="3"/><text x="130" y="285">SYNTH</text></g>
      <g class="die-block"><rect x="220" y="252" width="100" height="56" rx="3"/><text x="270" y="285">STA</text></g>
      <text class="die-tag" x="66" y="334">VS · OPEN IP</text>
      <text class="die-tag" x="334" y="334" text-anchor="end">MIT</text>
    </svg>
  </div>
</div>
</section>

<section id="mission" class="vs-section" aria-labelledby="mission-title">
<div class="vs-wrap">
  <p class="vs-kicker"><span>01</span> Why we exist</p>
  <h2 id="mission-title" class="vs-h2">Vision and mission</h2>
  <div class="vs-vm">
    <article class="vs-vm__item">
      <h3>Vision</h3>
      <p>A Vietnamese chip-design community where engineers grow by reading, reviewing, and building on each other's real work.</p>
    </article>
    <article class="vs-vm__item">
      <h3>Mission</h3>
      <p>Release complete, production-style IP projects as open source. Each project ships with its specification, RTL, verification environment, and implementation results, along with documentation that explains how it was made.</p>
    </article>
  </div>
</div>
</section>

<section class="vs-section vs-section--tint" aria-labelledby="how-title">
<div class="vs-wrap">
  <p class="vs-kicker"><span>02</span> How we work</p>
  <h2 id="how-title" class="vs-h2">What every project includes</h2>
  <ol class="vs-principles">
    <li>
      <h3>The whole project</h3>
      <p>Every stage from the functional specification to the gate-level netlist lives in the repository.</p>
    </li>
    <li>
      <h3>Verification you can run</h3>
      <p>Each IP comes with a UVM environment, a register model, assertions, and a regression script.</p>
    </li>
    <li>
      <h3>Open tools where possible</h3>
      <p>Synthesis with Yosys, timing with OpenSTA, and lint with Verilator, all on the open SkyWater 130 nm PDK. Simulation runs on VCS or Xcelium.</p>
    </li>
    <li>
      <h3>The reasoning, written down</h3>
      <p>Specs, test plans, and design notes are published next to the code so newcomers can follow why a decision was made.</p>
    </li>
  </ol>
</div>
</section>

<section id="projects" class="vs-section" aria-labelledby="projects-title">
<div class="vs-wrap">
  <p class="vs-kicker"><span>03</span> Projects</p>
  <h2 id="projects-title" class="vs-h2">What we have built</h2>
  <article class="vs-project">
    <div class="vs-project__head">
      <img src="assets/logo.svg" alt="" width="48" height="48">
      <div>
        <h3><a href="vsuart/">VSUART</a></h3>
        <p class="vs-project__sub">UART IP with an AMBA APB4 slave interface</p>
      </div>
      <span class="vs-chip">v1.0.0</span>
    </div>
    <p>A full-duplex, 16550-style UART with separate APB and UART clock domains, asynchronous FIFOs, configurable frame formats, and three interrupt lines. It ships with a UVM 1.2 environment and synthesis and timing results on SkyWater 130 nm.</p>
    <dl class="vs-stats">
      <div><dt>CSRs</dt><dd>6</dd></div>
      <div><dt>FIFO depth</dt><dd>128</dd></div>
      <div><dt>UVM tests, all passing</dt><dd>29</dd></div>
      <div><dt>Timing violations, TT/SS/FF</dt><dd>0</dd></div>
    </dl>
    <div class="vs-actions">
      <a class="vs-btn vs-btn--primary" href="vsuart/">Project page</a>
      <a class="vs-btn vs-btn--ghost" href="vsuart/overview/">Documentation</a>
      <a class="vs-btn vs-btn--ghost" href="https://github.com/Vietnamese-Systemware/VSUART">Source</a>
    </div>
  </article>
  <div class="vs-next">
    <p class="vs-next__label">Next IP</p>
    <p>The next project is being scoped. Follow the organization on GitHub to see it when it starts.</p>
  </div>
</div>
</section>

<section id="contribute" class="vs-section vs-section--band" aria-labelledby="contribute-title">
<div class="vs-wrap vs-contrib">
  <div>
    <p class="vs-kicker vs-kicker--light"><span>04</span> Contribute</p>
    <h2 id="contribute-title" class="vs-h2">Build it with us</h2>
    <p>You don't have to be on the team to contribute. Students, working engineers, and anyone curious about silicon are welcome.</p>
    <a class="vs-btn vs-btn--gold" href="https://github.com/Vietnamese-Systemware">Start on GitHub</a>
  </div>
  <ul class="vs-ways">
    <li><strong>Report a bug or a spec ambiguity.</strong> Open an issue with the test name, tool version, and log.</li>
    <li><strong>Add a test or a coverage point.</strong> Every corner case closed makes the IP safer to reuse.</li>
    <li><strong>Port the flow.</strong> Try another simulator, another PDK, or an FPGA board.</li>
    <li><strong>Improve the docs.</strong> If something confused you, it will confuse the next reader too.</li>
  </ul>
</div>
</section>
