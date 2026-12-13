---
title: VSUART
description: VSUART is an open-source UART IP with an APB4 slave interface, verified with UVM 1.2 and synthesized on SkyWater 130 nm.
template: landing.html
---

<section class="vs-hero vs-hero--project" aria-labelledby="hero-title">
<div class="vs-wrap vs-hero__grid">
  <div class="vs-hero__copy">
    <p class="vs-eyebrow">Project · VSUART · v1.0.0 <span class="vs-chip">Released</span></p>
    <h1 id="hero-title" class="vs-display">A UART IP you can read, run, and reuse.</h1>
    <p class="vs-lede">VSUART is a full-duplex, 16550-style UART with an AMBA APB4 slave interface. It is written in SystemVerilog, verified with UVM 1.2, synthesized with Yosys on SkyWater 130 nm, and released under the MIT License.</p>
    <div class="vs-actions">
      <a class="vs-btn vs-btn--primary" href="../overview/">Read the documentation</a>
      <a class="vs-btn vs-btn--ghost" href="https://github.com/Vietnamese-Systemware/VSUART">Source on GitHub</a>
    </div>
  </div>
  <figure class="vs-wave">
    <figcaption class="vs-wave__bar"><span>tx · 8N1 · 0x55</span><span>LSB first</span></figcaption>
    <div class="vs-wave__plot">
      <svg viewBox="0 0 520 170" role="img" aria-labelledby="wave-title">
        <title id="wave-title">UART frame for data 0x55 in 8N1 format: idle high, start bit low, data bits 1 0 1 0 1 0 1 0 sent least significant bit first, stop bit high.</title>
        <rect class="wv-start" x="60" y="30" width="40" height="96"/>
        <rect class="wv-data" x="100" y="30" width="320" height="96"/>
        <rect class="wv-stop" x="420" y="30" width="40" height="96"/>
        <path class="wv-grid" d="M60 30V126M100 30V126M140 30V126M180 30V126M220 30V126M260 30V126M300 30V126M340 30V126M380 30V126M420 30V126M460 30V126"/>
        <path class="wv-line" d="M20 50H60V110H100V50H140V110H180V50H220V110H260V50H300V110H340V50H380V110H420V50H500"/>
        <g class="wv-bit"><text x="120" y="22">1</text><text x="160" y="22">0</text><text x="200" y="22">1</text><text x="240" y="22">0</text><text x="280" y="22">1</text><text x="320" y="22">0</text><text x="360" y="22">1</text><text x="400" y="22">0</text></g>
        <g class="wv-lbl"><text x="80" y="146">S</text><text x="120" y="146">D0</text><text x="160" y="146">D1</text><text x="200" y="146">D2</text><text x="240" y="146">D3</text><text x="280" y="146">D4</text><text x="320" y="146">D5</text><text x="360" y="146">D6</text><text x="400" y="146">D7</text><text x="440" y="146">STOP</text></g>
        <text class="wv-note" x="40" y="166">idle</text><text class="wv-note" x="480" y="166">idle</text>
      </svg>
    </div>
    <a class="vs-wave__link" href="../specification/features/">Try other formats in the frame explorer →</a>
  </figure>
</div>
</section>

<section class="vs-specs" aria-label="Key parameters">
<div class="vs-wrap">
  <dl class="vs-specgrid">
    <div><dt>Host interface</dt><dd>APB4 slave, 32-bit data, byte strobes</dd></div>
    <div><dt>Frame</dt><dd>8 or 9 data bits, even/odd/no parity, 1 or 2 stop bits</dd></div>
    <div><dt>Oversampling</dt><dd>4× or 16×, 16-bit baud divisor</dd></div>
    <div><dt>FIFOs</dt><dd>Asynchronous TX and RX, up to 128 entries</dd></div>
    <div><dt>Clocks</dt><dd>System 40–140 MHz, APB up to 100 MHz</dd></div>
    <div><dt>Interrupts</dt><dd>TX, RX, and error, each with its own enable</dd></div>
  </dl>
</div>
</section>

<section class="vs-section" aria-labelledby="inside-title">
<div class="vs-wrap">
  <p class="vs-kicker"><span>01</span> What's inside</p>
  <h2 id="inside-title" class="vs-h2">Design, verification, and implementation in one repository</h2>
  <div class="vs-cols">
    <article>
      <h3>RTL design</h3>
      <ul>
        <li>Separate APB and UART clock domains with CDC synchronizers</li>
        <li>16-bit baud rate generators clocked directly by <code>sys_clk</code></li>
        <li>Start-bit edge detection, framing and parity error flags</li>
        <li>Six CSRs at <code>0x0000</code>–<code>0x0018</code> plus a FIFO data port at <code>0xFFFF</code></li>
        <li><code>PSLVERR</code> on empty-FIFO reads and locked writes</li>
      </ul>
    </article>
    <article>
      <h3>Verification</h3>
      <ul>
        <li>UVM 1.2 environment with APB, UART, clock/reset, and interrupt agents</li>
        <li>Explicitly predicted UVM RAL model with byte-lane support</li>
        <li>Full-duplex scoreboard checking data, FIFOs, errors, and interrupts</li>
        <li>SVA checkers for reset values, frame timing, and baud accuracy</li>
        <li>29 tests and a regression script for VCS and Xcelium</li>
      </ul>
    </article>
    <article>
      <h3>Implementation</h3>
      <ul>
        <li>Yosys synthesis on <code>sky130_fd_sc_hs</code></li>
        <li>Pre-layout timing with OpenSTA at the TT, SS, and FF corners</li>
        <li>Verilator lint</li>
        <li>Gate-level netlists for each corner in the repository</li>
      </ul>
    </article>
  </div>
</div>
</section>

<section class="vs-section vs-section--tint" aria-labelledby="arch-title">
<div class="vs-wrap vs-split">
  <div>
    <p class="vs-kicker"><span>02</span> Architecture</p>
    <h2 id="arch-title" class="vs-h2">How the blocks connect</h2>
    <p>The APB side writes the CSRs and the TX FIFO and reads the RX FIFO. The CSRs reach the UART engine through clock-domain crossings. The TX and RX engines run on the system clock, and their events return as status flags and interrupts.</p>
    <p><a class="vs-link" href="../design/architecture/">Read the RTL architecture →</a></p>
  </div>
  <figure class="vs-diagram">
    <img src="../assets/architecture.svg" alt="VSUART functional architecture: APB connects to the CSR block and the asynchronous TX and RX FIFOs; CSRs control the UART engine through CDC; the TX and RX engines run on the system clock." loading="lazy" width="960" height="560">
  </figure>
</div>
</section>

<section class="vs-section" aria-labelledby="results-title">
<div class="vs-wrap vs-split vs-split--even">
  <div>
    <p class="vs-kicker"><span>03</span> Results</p>
    <h2 id="results-title" class="vs-h2">Verification, synthesis, and pre-layout timing</h2>
    <p>All 29 tests pass in regression, with 100% functional, register, and assertion coverage. The design was synthesized with Yosys on SkyWater <code>sky130_fd_sc_hs</code> with <code>FIFO_DEPTH = 128</code>, then checked with OpenSTA at a 7 ns system clock and a 7.8 ns APB clock.</p>
    <p class="vs-fine">Results as published in the README of release <code>v1.0.0</code>. Timing figures are pre-layout estimates from <code>4_synth_sta/synth.sh</code>.</p>
  </div>
  <div class="vs-table-wrap vs-stack">
    <table class="vs-table">
      <caption class="vs-sr">Regression and coverage results</caption>
      <thead><tr><th scope="col">Verification</th><th scope="col">Result</th></tr></thead>
      <tbody>
        <tr><th scope="row">Regression</th><td>29 / 29 passed</td></tr>
        <tr><th scope="row">Functional coverage</th><td>100%</td></tr>
        <tr><th scope="row">Register coverage</th><td>100%</td></tr>
        <tr><th scope="row">Assertion coverage</th><td>100%</td></tr>
      </tbody>
    </table>
    <table class="vs-table">
      <caption class="vs-sr">Area and timing violations per corner</caption>
      <thead><tr><th scope="col">Corner</th><th scope="col">Area (µm²)</th><th scope="col">Violations</th></tr></thead>
      <tbody>
        <tr><th scope="row">TT</th><td>146,157.7</td><td>0</td></tr>
        <tr><th scope="row">SS</th><td>146,130.5</td><td>0</td></tr>
        <tr><th scope="row">FF</th><td>145,917.9</td><td>0</td></tr>
      </tbody>
    </table>
  </div>
</div>
</section>

<section class="vs-section vs-section--tint" aria-labelledby="start-title">
<div class="vs-wrap vs-split vs-split--even">
  <div>
    <p class="vs-kicker"><span>04</span> Quick start</p>
    <h2 id="start-title" class="vs-h2">Run it yourself</h2>
    <p>Simulation needs VCS or Xcelium with UVM 1.2. Synthesis needs Yosys, OpenSTA, and the <code>sky130B</code> PDK with <code>PDK_ROOT</code> set.</p>
    <p><a class="vs-link" href="../verification/environment/">See the UVM environment →</a></p>
  </div>
  <pre class="vs-code" tabindex="0" aria-label="Quick start commands"><code><span class="c"># clone with the VLSI_COMMON submodule</span>
git clone --recursive --branch v1.0.0 \
    https://github.com/Vietnamese-Systemware/VSUART.git
cd VSUART/2_script

<span class="c"># one test on VCS, then the full regression on Xcelium</span>
./run.sh vsuart_tx_basic_test
./regress.sh -xrun

<span class="c"># synthesis and pre-layout timing (Yosys + OpenSTA)</span>
cd ../4_synth_sta && ./synth.sh</code></pre>
</div>
</section>

<section class="vs-section" aria-labelledby="docs-title">
<div class="vs-wrap">
  <p class="vs-kicker"><span>05</span> Documentation</p>
  <h2 id="docs-title" class="vs-h2">Where to read next</h2>
  <ul class="vs-docmap">
    <li><a href="../specification/registers/"><strong>Register map</strong><span>Offsets, fields, reset values, and access policies</span></a></li>
    <li><a href="../specification/baudrate/"><strong>Clock and baud rate</strong><span>Timing equations and a baud rate calculator</span></a></li>
    <li><a href="../specification/operation/"><strong>UART operation</strong><span>Configuration, enable sequencing, TX and RX flow</span></a></li>
    <li><a href="../specification/interrupts/"><strong>Interrupts and errors</strong><span>Trigger selection, status flags, servicing</span></a></li>
    <li><a href="../design/architecture/"><strong>RTL architecture</strong><span>APB subsystem, engines, FIFOs, CDC</span></a></li>
    <li><a href="../verification/tests/"><strong>Tests</strong><span>Scenarios from the verification plan</span></a></li>
  </ul>
</div>
</section>

<section class="vs-section vs-section--band" aria-labelledby="help-title">
<div class="vs-wrap vs-contrib">
  <div>
    <p class="vs-kicker vs-kicker--light"><span>06</span> Feedback</p>
    <h2 id="help-title" class="vs-h2">Found a problem?</h2>
    <p>Open an issue with the test or flow name, the tool and version, the log file, and the steps to reproduce. A waveform helps when the bug is timing-related.</p>
    <a class="vs-btn vs-btn--gold" href="https://github.com/Vietnamese-Systemware/VSUART/issues">Open an issue</a>
  </div>
  <ul class="vs-ways">
    <li><strong>License.</strong> MIT. Use it in coursework, research, or products.</li>
    <li><strong>Maintained by.</strong> <a href="../">VS Team</a>, a group of Vietnamese IC engineers publishing open hardware IP.</li>
  </ul>
</div>
</section>
