# Interfaces & clocks

Signal names follow FunctionalSpec. The RTL column gives the corresponding port on `0_rtl/vsuart.v`.

## Clock and reset

| Specification | RTL port | Direction | Description |
| --- | --- | --- | --- |
| `sys_clk` | `sys_clk` | Input | System clock, 40–140 MHz |
| `rst_n` | `rst_n` | Input | Asynchronous, active-low system and CSR reset |
| `PCLK` | `pclk` | Input | Rising-edge APB clock, at most 100 MHz |
| `PRESETn` | `preset_n` | Input | Active-low reset for the APB side |

The 40–140 MHz range is the range verified in release v1.0.0 (the regression runs at up to 140 MHz); FunctionalSpec Table 2-1 lists 40–200 MHz.

The functional spec (Cautions) requires **`Fsys > Fpclk`**. The baud rate generators run directly from `sys_clk`; see the [baud rate calculator](baudrate.md) for formulas and clock checks.

The current testbench connects both DUT resets to `clk_rst_vif.rst_n`. This is testbench wiring; an integration must determine its own reset connections.

## APB4 slave

| Signal | RTL port | Width | Direction | Purpose |
| --- | --- | --- | --- | --- |
| `PADDR` | `i_paddr` | 16 | Input | CSR offset or FIFO data address `0xFFFF` |
| `PSEL` | `i_psel` | 1 | Input | Select this peripheral |
| `PENABLE` | `i_penable` | 1 | Input | APB ACCESS phase |
| `PWRITE` | `i_pwrite` | 1 | Input | Write when high; read when low |
| `PWDATA` | `i_pwdata` | 32 | Input | Write data |
| `PSTRB` | `i_pstrb` | 4 | Input | Valid write byte lanes |
| `PREADY` | `o_pready` | 1 | Output | Transfer completion; specification initial value 1 |
| `PRDATA` | `o_prdata` | 32 | Output | Read data; initial value 0 |
| `PSLVERR` | `o_pslverr` | 1 | Output | Access error; initial value 0 |

### CSR and FIFO accesses

The register bank occupies offsets `0x0000` through `0x0018`; `0x000C` (PRS) is reserved.

- **TX write:** `PADDR=0xFFFF`, payload in `PWDATA[8:0]`, `PSTRB=0011`.
- **RX read:** `PADDR=0xFFFF`, receive payload from `PRDATA[8:0]`.
- Data bits `[31:9]` are reserved for FIFO accesses.

!!! warning "Use the exact FIFO address"
    `0xFFFF` is a special data address defined by the project specification. Do not round it down to `0xFFFC` in a bus sequence.

### Error conditions

| Access | Specified response |
| --- | --- |
| Write `BSEL`, `PDSEL`, `SPSEL`, or `BRG` while the TX and RX cores are enabled | Ignore the write and assert `PSLVERR` |
| Read an empty RX FIFO | Assert `PSLVERR` |

The specification also requires TX and RX to be idle when changing `CR` or `IE`. Invalid software accesses are not necessarily blocked in hardware.

## Serial and interrupt ports

| RTL port | Direction | Purpose |
| --- | --- | --- |
| `i_rx` | Input | Received serial data |
| `o_tx` | Output | Transmitted serial data |
| `o_txifs` | Output | TX interrupt |
| `o_rxifs` | Output | RX interrupt |
| `o_errifs` | Output | Error interrupt |

<div class="doc-refs" markdown>
<p class="doc-refs__title">References</p>

- [Functional spec · Interfaces description](../downloads/VSUART_FunctionalSpec.pdf#page=7) <span class="doc-refs__tag">pp. 7–8</span>
- [Functional spec · Operation flow](../downloads/VSUART_FunctionalSpec.pdf#page=16) <span class="doc-refs__tag">pp. 16–18</span>
- [Functional spec · Cautions](../downloads/VSUART_FunctionalSpec.pdf#page=19) <span class="doc-refs__tag">p. 19</span>
- [README · APB slave interface](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/README.md) <span class="doc-refs__tag">v1.0.0</span>
- [`0_rtl/vsuart.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart.v) <span class="doc-refs__tag">source</span>

</div>
