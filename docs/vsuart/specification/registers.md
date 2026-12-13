# Register map

The register bank has seven 32-bit offsets. Six registers configure VSUART; `PRS` at `0x000C` is reserved for internal use. Offsets, access policies, and reset values below follow **FunctionalSpec v1.00**. Reserved bits read as zero and must not carry application data.

## Register summary

| Offset | Register | Reset (POR) | Access | Purpose |
| --- | --- | --- | --- | --- |
| `0x0000` | [MODE](#mode-0x0000) | `0x00010000` | R/RW | Enables, frame format, oversampling |
| `0x0004` | [CR](#cr-0x0004) | `0x00000000` | R/RW | TX/RX interrupt mode selection |
| `0x0008` | [STA](#sta-0x0008) | `0x00000024` | R/R1C | Status and errors |
| `0x000C` | [PRS](#prs-0x000c) | `0x00000000` | R | Reserved (internal use) |
| `0x0010` | [BRG](#brg-0x0010) | `0x00000001` | R/RW | Baud rate divisor |
| `0x0014` | [IE](#ie-0x0014) | `0x00000000` | R/RW | Interrupt enables |
| `0x0018` | [IFS](#ifs-0x0018) | `0x00000000` | R/W1C | Interrupt flags |
| `0xFFFF` | FIFO data port | — | Write TX / Read RX | Payload `[8:0]`; separate from the register bank |

**R:** read only. **RW:** read/write. **R1C:** reading an asserted bit clears it to 0. **W1C:** writing one clears the selected flag; writing zero leaves it unchanged.

## MODE · 0x0000 { #mode-0x0000 }

| Bits | Field | Reset | Access | Meaning |
| --- | --- | --- | --- | --- |
| `[2:0]` | `UEN` | `000` | RW | Bit 0: TX enable; bit 1: RX enable; bit 2: UART core (TX, RX) enable |
| `[8]` | `BSEL` | 0 | RW | 0: 16× oversampling; 1: 4× |
| `[17:16]` | `PDSEL` | `01` | RW | `00`: 8N; `01`: 8O; `10`: 8E; `11`: 9N |
| `[24]` | `SPSEL` | 0 | RW | 0: one stop bit; 1: two stop bits |
| Other bits | Reserved | 0 | R | — |

TX is enabled when `UEN[2]=1` and `UEN[0]=1`; RX is enabled when `UEN[2]=1` and `UEN[1]=1`. Write `BSEL`, `PDSEL`, and `SPSEL` only when disabled (`UEN[2]=0` **or** `UEN[1:0]=00`). A write in the enabled state is ignored and asserts `PSLVERR`. When changing only enables, write byte 0 (`PSTRB=0001`) to avoid touching the frame and oversampling bytes.

## CR · 0x0004 { #cr-0x0004 }

| Bits | Field | Reset | Access |
| --- | --- | --- | --- |
| `[1:0]` | `TXISEL` | `00` | RW |
| `[9:8]` | `RXISEL` | `00` | RW |
| Other bits | Reserved | 0 | R |

`TXISEL`: `00` a character moves from the TX FIFO to the shift register; `01` all characters are transmitted; `10` a character moves to the shift register and the TX FIFO becomes empty; `11` TX buffer overflow.

`RXISEL`: `0x` a character is received; `10` RX buffer three-quarters full; `11` RX buffer full. Change CR only in the idle state (`TISTA=1` and `RISTA=1`). See [interrupts](interrupts.md).

## STA · 0x0008 { #sta-0x0008 }

| Bit | Field | Reset | Access | Meaning when set |
| --- | --- | --- | --- | --- |
| 0 | `TBSTA` | 0 | R | TX buffer full |
| 1 | `TRSTA` | 0 | R | TX shift register and buffer empty; the last transmission has completed |
| 2 | `TISTA` | 1 | R | TX idle |
| 3 | `FRERR` | 0 | R1C | Framing error |
| 4 | `PRERR` | 0 | R1C | Parity error |
| 5 | `RISTA` | 1 | R | RX idle |
| 6 | `RBOSTA` | 0 | R1C | RX buffer overflow |
| 7 | `RBDSTA` | 0 | R | RX buffer contains data |
| `[31:8]` | Reserved | 0 | R | — |

!!! warning "A read has side effects"
    Reading STA clears asserted `FRERR`, `PRERR`, and `RBOSTA`. Save the returned value before handling errors. Polling or debugger reads may consume flags.

A read-to-clear from APB takes priority over internal status events.

## PRS · 0x000C { #prs-0x000c }

| Bits | Field | Reset | Access |
| --- | --- | --- | --- |
| `[31:0]` | Reserved | 0 | R |

Reserved for internal use. The baud rate generators are clocked directly by `sys_clk`; there is no software-visible prescaler.

## BRG · 0x0010 { #brg-0x0010 }

| Bits | Field | Reset | Access |
| --- | --- | --- | --- |
| `[15:0]` | `BRG` | 1 | RW |
| `[31:16]` | Reserved | 0 | R |

`Baud = Fsys / (OS × (BRG + 1))`, where `OS` is 16 or 4 as selected by `BSEL`. Write BRG only when disabled (`UEN[2]=0` or `UEN[1:0]=00`); otherwise the write is ignored and `PSLVERR` is asserted. [Calculate a divisor →](baudrate.md)

## IE · 0x0014 { #ie-0x0014 }

| Bit | Field | Reset | Access | Purpose |
| --- | --- | --- | --- | --- |
| 0 | `TXIE` | 0 | RW | Enable `TXIFS` |
| 8 | `RXIE` | 0 | RW | Enable `RXIFS` |
| 16 | `ERRIE` | 0 | RW | Enable `ERRIFS` |
| Other bits | Reserved | 0 | R | — |

Change IE only in the idle state (`TISTA=1` and `RISTA=1`).

## IFS · 0x0018 { #ifs-0x0018 }

| Bit | Field | Reset | Access |
| --- | --- | --- | --- |
| 0 | `TXIFS` | 0 | W1C |
| 8 | `RXIFS` | 0 | W1C |
| 16 | `ERRIFS` | 0 | W1C |
| Other bits | Reserved | 0 | R |

Clear TX with `0x00000001`, RX with `0x00000100`, or error with `0x00010000`, and select the corresponding byte strobes. Avoid unconditional read-modify-write operations on W1C flags.

A write-1-to-clear from APB takes priority over internal interrupt events.

<div class="doc-refs" markdown>
<p class="doc-refs__title">References</p>

- [Functional spec · Control registers](../downloads/VSUART_FunctionalSpec.pdf#page=9) <span class="doc-refs__tag">pp. 9–13</span>
- [`0_rtl/vsuart_define.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart_define.v) <span class="doc-refs__tag">source</span>
- [`0_rtl/vsuart_reg.v`](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/0_rtl/vsuart_reg.v) <span class="doc-refs__tag">source</span>

</div>
