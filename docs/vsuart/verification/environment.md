# UVM verification environment

The testbench is a UVM 1.2 environment built around clock/reset, APB, UART, and interrupt agents, a register model, and a full-duplex scoreboard. A virtual sequence drives all agents, and SystemVerilog assertions are bound to the RTL.

## Architecture

<div class="diagram" markdown>

[![VSUART UVM architecture: a virtual sequence drives clk_rst_agt, apb_mst_agt, uart_agent, and the RAL environment; monitors feed the vsuart_scb scoreboard; virtual interfaces connect each agent to the DUT](../assets/vsuart-uvm-architecture.png)](../assets/vsuart-uvm-architecture.png)

</div>

Open the image for the full-resolution diagram. It is the architecture figure published in the repository README.

## Components

| Component | Responsibility |
| --- | --- |
| `tb_vsuart` | Instantiate the DUT and interfaces, publish virtual interfaces through `config_db`, call `run_test()` |
| `clk_rst_agt` | Generate clocks and resets; monitor reset events |
| `apb_mst_agt` | Drive single and back-to-back APB4 transfers with byte strobes and consecutive FIFO transfers; capture `PSLVERR` responses |
| `uart_agent` | Track the configured frame format and baud rate, drive RX stimulus, and monitor TX frames |
| `ifs_agt` | Monitor the TX, RX, and error interrupt outputs |
| `ral_env` | Register block, `reg2bus`/`bus2reg` adapter, predictor, and reset subscriber |
| `vsuart_scb` | Full-duplex end-to-end checker for data, FIFOs, error flags, and interrupts |
| `vsuart_cfg` | Share clock and UART configuration across the environment |

## Verification features

**APB agent.** An active UVM master agent drives single and back-to-back APB4 transfers with byte-strobe (`PSTRB`) support and consecutive FIFO transfers. It captures `PSLVERR` responses and broadcasts transactions through a TLM analysis port.

**UART agent.** A configurable serial agent tracks dynamic frame formats (8/9-bit data, parity, 1/2 stop bits) and the baud rate, drives RX stimulus, and monitors TX serial frames.

**Scoreboard.** The scoreboard collects TLM transactions from the APB, UART, clock/reset, and interrupt agents together with the register mirror. It checks TX/RX data integrity, FIFO behavior, error flags, and interrupt handling in both directions.

**Register model.** An explicitly predicted UVM RAL model uses a byte-enable-aware APB adapter and a register predictor, and resets its mirror automatically on a hardware reset.

**Assertions.** SystemVerilog assertions bound to the RTL check reset states, serial frame timing, and baud rate accuracy at run time. Built-in assertions check protocol timing, signal stability, X/Z-free values, and handshakes.

**Functional coverage.** Coverage is sampled by the predictor. It tracks register address-by-direction cross bins, byte-enable-filtered configuration fields, status bits, and W1C interrupt cross bins across all control and status registers.

**Regression.** `2_script/regress.sh` runs every test in `1_tb/uvm/test/` once with a random seed on VCS or Xcelium. A test fails if its log contains `UVM_ERROR` or `UVM_FATAL`, or if the simulator exits with an error. Results are written to `2_script/regression/summary.tsv`.

## Results

| Metric | Release v1.0.0 |
| --- | --- |
| Regression | 29 of 29 tests pass |
| Functional coverage | 100% |
| Register coverage | 100% |
| Assertion coverage | 100% |

The scenarios behind these tests are listed on the [Tests](tests.md) page.

??? info "Original TestEnv workbook diagram"
    [![Verification environment diagram from TestEnv sheet 3](../assets/source/testenv-architecture.png)](../assets/source/testenv-architecture.png)

    The workbook diagram predates the current source; some RAL connections have since moved to the parent environment.

<div class="doc-refs" markdown>
<p class="doc-refs__title">References</p>

- [README · Verification features and test results](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/README.md) <span class="doc-refs__tag">v1.0.0</span>
- [TestEnv workbook](../downloads/VSUART_TestEnv.xlsx) <span class="doc-refs__tag">xlsx</span>
- [`1_tb/tb_vsuart.sv`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/1_tb/tb_vsuart.sv) <span class="doc-refs__tag">source</span>
- [`1_tb/uvm/env/vsuart_env/vsuart_env.sv`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/1_tb/uvm/env/vsuart_env/vsuart_env.sv) <span class="doc-refs__tag">source</span>
- [`1_tb/uvm/env/vsuart_env/vsuart_scb.sv`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/1_tb/uvm/env/vsuart_env/vsuart_scb.sv) <span class="doc-refs__tag">source</span>

</div>
