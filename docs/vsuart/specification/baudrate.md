# Clock & baud rate

The baud rate generators run directly from `sys_clk`. TX uses a bit enable at the baud rate; RX samples at `OS` times that rate.

## Timing equations

```text
OS        = 16 when BSEL = 0; 4 when BSEL = 1
BRG_ideal = Fsys / (OS × target_baud) − 1
baud      = Fsys / (OS × (BRG + 1))
Fsample   = Fsys / (BRG + 1) = OS × baud
error (%) = 100 × (baud − target_baud) / target_baud
```

`BRG` is a 16-bit divisor; the specification tables use values from 1 to 65535. The system clock is 40–140 MHz, the APB clock is at most 100 MHz, and the module requires **`Fsys > Fpclk`**. Program `BRG` and `BSEL` only while UART is disabled.

## Baud rate calculator

Choose the clocks and oversampling ratio. The calculator tests the two integers adjacent to `BRG_ideal` and selects the one with the smaller absolute baud error. Out-of-range targets are clamped to a valid divisor and clearly flagged. Review the error tolerance of the remote device.

<div class="baud-calculator" id="baud-calculator">
  <div class="calculator-fields">
    <label for="sys-mhz">System clock (MHz)<input id="sys-mhz" type="number" min="40" max="140" step="any" value="112" required></label>
    <label for="apb-mhz">APB clock (MHz)<input id="apb-mhz" type="number" min="0.001" max="100" step="any" value="72" required></label>
    <label for="os">Oversampling<select id="os"><option value="16" selected>16× · BSEL = 0</option><option value="4">4× · BSEL = 1</option></select></label>
    <label for="target-baud">Target baud rate (bit/s)<input id="target-baud" type="number" min="1" step="any" value="9600" required></label>
  </div>
  <div class="calculator-result" id="baud-result" aria-live="polite" aria-atomic="true"></div>
  <noscript>Enable JavaScript to use the interactive calculator. The equations and reference table below remain available without JavaScript.</noscript>
</div>

## Reference table · Fsys = 112 MHz

Values below follow FunctionalSpec Table 3-4, rounded to two decimal places.

| Target (bit/s) | BRG · 16× | Actual baud | Error | BRG · 4× | Actual baud | Error |
| --- | --- | --- | --- | --- | --- | --- |
| 2,400 | 2916 | 2,399.73 | −0.01% | 11666 | 2,399.93 | 0.00% |
| 4,800 | 1457 | 4,801.10 | +0.02% | 5832 | 4,800.27 | +0.01% |
| 9,600 | 728 | 9,602.19 | +0.02% | 2916 | 9,598.90 | −0.01% |
| 19,200 | 364 | 19,178.08 | −0.11% | 1457 | 19,204.39 | +0.02% |
| 38,400 | 181 | 38,461.54 | +0.16% | 728 | 38,408.78 | +0.02% |
| 76,800 | 90 | 76,923.08 | +0.16% | 364 | 76,712.33 | −0.11% |
| 115,200 | 60 | 114,754.10 | −0.39% | 242 | 115,226.34 | +0.02% |
| Minimum rate | 65535 | 106.81 | — | 65535 | 427.25 | — |
| Maximum rate | 1 | 3,500,000 | — | 1 | 14,000,000 | — |

At 112 MHz, 4× oversampling keeps every standard rate in the table within ±0.11%.

## Clock enables while idle

Section 4.2.1 generates `tx_cken` only while TX is enabled (`UEN[0]=1`) and transmitting. `rx_cken` is generated only while RX is enabled (`UEN[1]=1`) and receiving. Derive frame timing from the actual divided baud rate rather than a rounded target.

<div class="doc-refs" markdown>
<p class="doc-refs__title">References</p>

- [Functional spec · Baud Rate Generator register](../downloads/VSUART_FunctionalSpec.pdf#page=11) <span class="doc-refs__tag">pp. 11–12</span>
- [Functional spec · Setting baud rate](../downloads/VSUART_FunctionalSpec.pdf#page=14) <span class="doc-refs__tag">p. 14</span>
- [Functional spec · Cautions](../downloads/VSUART_FunctionalSpec.pdf#page=19) <span class="doc-refs__tag">p. 19</span>

</div>
