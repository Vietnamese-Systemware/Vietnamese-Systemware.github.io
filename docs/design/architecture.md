# RTL architecture

VSUART separates bus access, serial transmission, and serial reception. The UART core runs on `sys_clk`; asynchronous FIFOs and CDC logic move data, configuration, and status between the APB (`pclk`) and `sys_clk` domains.

<div class="diagram" markdown>

![VSUART architecture: APB, CSR, asynchronous FIFOs, and TX/RX engines on sys_clk](../assets/architecture.svg)

</div>

This is a functional summary of the source structure. See the [original block diagram in FunctionalSpec, Figure 1-1](../downloads/VSUART_FunctionalSpec.pdf#page=5).

## APB, control, and status

| Module | Responsibility |
| --- | --- |
| `vsuart_apb_slv` | Route APB accesses to the CSR bank or FIFO data port; generate responses |
| `vsuart_reg` | Implement MODE, CR, STA, BRG, IE, IFS, and write guards; the PRS offset is reserved |
| `vsuart_ifs` | Generate interrupt outputs from flags and enables |
| `vsuart_sync_a2u` | Transfer configuration/control from APB to UART |
| `vsuart_sync_u2a` | Transfer status/events from UART to APB |

## TX datapath

```text
APB write @ 0xFFFF → TX asynchronous FIFO → parallel-to-serial shifter
                                               ↓
                         parity + controller + bit counter → TX generator → o_tx
```

- `vsuart_tx_brg` generates transmit baud enables.
- `vsuart_tx_ctrl` handles idle, start, data, parity, and stop states.
- `vsuart_tx_p2s_shifter` serializes the payload.
- `vsuart_tx_parity` generates parity when selected by the frame format.
- `vsuart_tx_gen` selects the output line value for each frame phase.

The TX FIFO is an `asc_fifo` instance in the top module. It accepts APB-domain writes and supplies UART-domain reads. MODE selects the frame format.

## RX datapath

```text
i_rx → start detector → sampled serial-to-parallel shifter → RX FIFO → APB read
                              ↓
                         parity/frame checker → status / error
```

`vsuart_rx_start` detects the start condition; `vsuart_rx_brg` controls sampling. The controller, bit counter, and `vsuart_rx_s2p_shifter` assemble data. `vsuart_rx_checker` checks parity and stop bits; `vsuart_rx_fifo` buffers received data and provides status.

## Clock-domain crossings

Two CDC details are visible in the RTL:

- `cdc_unit_hs` is a handshake-based CDC unit (write-side `o_w_ready`), used alongside the flip-flop synchronizer `cdc_unit`.
- `vsuart_rx_fifo` derives the stored character count from the synchronized write pointer and the read pointer to detect the 3/4-full RX trigger level. The common `asc_fifo` itself only exposes full and empty flags.

Shared RTL is under `0_rtl/common/`, including `cdc_unit`, `cdc_unit_hs`, `edge_det`, `bit_cnt`, register primitives, and `asc_fifo/`.

FunctionalSpec requires **`Fsys > Fpclk`**. The presence of CDC modules describes structure; timing closure and CDC sign-off require separate evidence.

## Top-level parameters

| `vsuart` parameter | Default in `0_rtl/vsuart.v` |
| --- | --- |
| `ADDR_W` | 16 |
| `DATA_W` | 32 |
| `FIFO_DEPTH` | 128 |
| `FIFO_DATA_W` | 9 |
| `STRB_W` | `DATA_W / 8`; source comment says not to override directly |

`vsuart_define.v` also contains a `FIFO_DEPTH=32` macro. The testbench instantiates the top without parameter overrides, so the top default applies to that instance. Check the elaborated parameters when integrating the IP.

<div class="doc-refs" markdown>
<p class="doc-refs__title">References</p>

- [Functional spec · Architecture overview](../downloads/VSUART_FunctionalSpec.pdf#page=5) <span class="doc-refs__tag">pp. 5–6</span>
- [README · RTL features](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/README.md) <span class="doc-refs__tag">v1.0.0</span>
- [`0_rtl/vsuart.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart.v) <span class="doc-refs__tag">source</span>
- [`0_rtl/vsuart_tx.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart_tx.v) <span class="doc-refs__tag">source</span>
- [`0_rtl/vsuart_rx.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart_rx.v) <span class="doc-refs__tag">source</span>
- [`0_rtl/vsuart_define.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart_define.v) <span class="doc-refs__tag">source</span>

</div>
