# Tests

The 24 verification scenarios below follow sheet `3.Test_Scenario` of the [VSUART Testplan](../downloads/VSUART_Testplan.xlsx), revision **R1.2** (2026-12-05).

**Status:** DONE = a finished date is recorded in the test plan; OPEN = no finished date yet.

**Summary:** 24 scenarios — 22 DONE, 2 OPEN.

**Regression (release v1.0.0):** the 24 scenarios run as 29 tests (including `_140m_` and per-clock variants); all 29 pass, with 100% functional, register, and assertion coverage, as published in the repository README.

!!! note "Changes in R1.2"
    - Added `vsuart_sta_rd_stall_test` (F2.2.2.2) and a TX-interrupt-per-character check in `vsuart_clock_cdc_test` (F2.4.4.5).
    - Removed PRS (reserved since spec v0.05): baud formulas use `Fsys_clk`; the default BRG is 2916.
    - Renamed `TXTE/RXTE` to `TXIE/RXIE`; BRG boundary now uses 65535 and 0; PCLK maximum is 100 MHz.

## Test inventory

| No. | Testcase | Description | Status |
| --- | --- | --- | --- |
| 1 | [`vsuart_reset_value_test`](#test-1) | Verify register reset values after power-on reset and after rst_n assertion during operation. | **DONE** |
| 2 | [`vsuart_apb_reset_test`](#test-2) | Verify APB slave recovery after PRESETn, including PRESETn in the middle of an APB transfer. | **DONE** |
| 3 | [`vsuart_csr_rw_access_test`](#test-3) | Verify register write/read-back with byte strobes, back-to-back APB transfers, RO and reserved bits. | **DONE** |
| 4 | [`vsuart_pslverr_locked_write_test`](#test-4) | Verify PSLVERR when protected registers are written while UART is enabled. | **DONE** |
| 5 | [`vsuart_brg_range_test`](#test-5) | Verify TX baud rate for the standard baud rates in 16x (BSEL=0) and 4x (BSEL=1) oversampling. | **DONE** |
| 6 | [`vsuart_brg_boundary_test`](#test-6) | Verify baud rate generation at the BRG limits: BRG=65535 (minimum baud rate) and BRG=0 (maximum baud rate). | **DONE** |
| 7 | [`vsuart_tx_basic_test`](#tx-basic) | Verify TX FIFO write via APB, the serial frame sequence on tx and back-to-back transmission. | **DONE** |
| 8 | [`vsuart_tx_frame_formats_test`](#test-8) | Verify transmission in all frame formats (8/9 data bits, none/even/odd parity, 1/2 stop bits). | **DONE** |
| 9 | [`vsuart_tx_fifo_status_test`](#test-9) | Verify TX FIFO status flags from empty through full and back to empty (TBSTA, TISTA, TRSTA). | **DONE** |
| 10 | [`vsuart_tx_fifo_overflow_test`](#test-10) | Verify TX FIFO overflow: the extra character is dropped and TXIFS is set (TXISEL=2'b11). | **DONE** |
| 11 | [`vsuart_tx_irq_test`](#test-11) | Verify TX interrupt generation for TXISEL=2'b00, 2'b10 and 2'b01. | **DONE** |
| 12 | [`vsuart_tx_enable_disable_test`](#test-12) | Verify that clearing UEN[0] aborts transmission and clears TX FIFO. | **DONE** |
| 13 | [`vsuart_rx_basic_test`](#test-13) | Verify reception on rx, RX FIFO read via APB and back-to-back reception. | **DONE** |
| 14 | [`vsuart_rx_frame_formats_test`](#test-14) | Verify reception in all frame formats (8/9 data bits, none/even/odd parity, 1/2 stop bits). | **DONE** |
| 15 | [`vsuart_rx_baud_mismatch_test`](#test-15) | Verify reception with +-2% baud rate mismatch on rx. | **DONE** |
| 16 | [`vsuart_rx_enable_disable_test`](#test-16) | Verify that rx is ignored while UEN[1]=0. | **DONE** |
| 17 | [`vsuart_rx_fifo_full_overflow_test`](#test-17) | Verify RX FIFO boundaries, the full interrupt (RXISEL=2'b11) and RX FIFO overflow (RBOSTA). | **DONE** |
| 18 | [`vsuart_rx_fifo_underflow_test`](#test-18) | Verify PSLVERR on reading an empty RX FIFO. | **DONE** |
| 19 | [`vsuart_rx_irq_test`](#test-19) | Verify RX interrupt generation for RXISEL=2'b0x and 2'b10. | **DONE** |
| 20 | [`vsuart_rx_error_detect_test`](#test-20) | Verify framing and parity error detection and read-to-clear of FRERR / PRERR. | **OPEN** |
| 21 | [`vsuart_irq_w1c_clear_test`](#test-21) | Verify write-1-to-clear of IFS bits and de-assertion of the interrupt pins. | **DONE** |
| 22 | [`vsuart_clock_cdc_test`](#test-22) | Verify TX and RX data transfer and TX interrupt events between PCLK and sys_clk domains for every clock configuration. | **OPEN** |
| 23 | [`vsuart_full_duplex_test`](#test-23) | Verify simultaneous transmission and reception with independent data streams. | **DONE** |
| 24 | [`vsuart_sta_rd_stall_test`](#test-24) | Verify that an RX error set while PADDR stays on STA does not stall the APB bus on the next STA read. | **DONE** |

Several scenarios run as more than one test: `vsuart_brg_range_test` and `vsuart_brg_boundary_test` also have `_140m_` variants, and `vsuart_clock_cdc_test` runs as one test per row of sheet `5. Clock Value`.

## Scenario details

### 1. vsuart_reset_value_test { #test-1 }

**Covered items:** F1.1.3.1, F2.1.1.2  
**Method:** Waveform + Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/15`)

Verify register reset values after power-on reset and after rst_n assertion during operation.

??? info "Steps"
    - Setup: Reset values; 6. Default Register for the operation phase.
    - Power On Reset.
    - Read all registers: PRDATA = reset value (MODE=32'h0001_0000, STA=32'h0000_0024, BRG=32'h0000_0001, CR=IE=IFS=32'h0, PRS (reserved)=32'h0).
    - Check output pins: tx=1, ifs_tx=0, ifs_rx=0, ifs_err=0.
    - Program registers as in 6. Default Register; write data to TX FIFO and send frames on rx.
    - Assert rst_n=0 during transmission/reception, then de-assert rst_n.
    - Read all registers again: PRDATA = reset value; output pins return to the reset state.

**Pass criteria:** All registers equal their reset values after Power On Reset and after rst_n during operation; output pins are in the reset state.

### 2. vsuart_apb_reset_test { #test-2 }

**Covered items:** F1.1.4.1, F1.1.4.2  
**Method:** Waveform  
**Priority:** Medium  
**Status:** DONE (finished `26/11/15`)

Verify APB slave recovery after PRESETn, including PRESETn in the middle of an APB transfer.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Assert PRESETn=0 while sys_clk domain is running and no APB transfer is active; de-assert PRESETn: APB returns to IDLE, PREADY=1, UART core keeps operating.
    - Disable UART: UEN=3'b000 (BRG writable).
    - Start APB write to BRG (PSTRB=4'b0011, PWDATA=random, BRG!=0); assert PRESETn=0 in the ACCESS phase (PSEL=0, PENABLE=0); hold PRESETn low for >= 2 PCLK cycles, then de-assert.
    - Write BRG again with new random PWDATA and read back: PRDATA[15:0] = PWDATA[15:0].
    - Enable UART: UEN=3'b111.

**Pass criteria:** APB returns to IDLE after every PRESETn; the interrupted transfer is not completed; following transfers complete without error and data_read = data_write.

### 3. vsuart_csr_rw_access_test { #test-3 }

**Covered items:** F2.1.1.1, F2.1.1.3, F2.2.1.1  
**Method:** Self-check TM + Assertion  
**Priority:** High  
**Status:** DONE (finished `26/11/15`)

Verify register write/read-back with byte strobes, back-to-back APB transfers, RO and reserved bits.

??? info "Steps"
    - Setup: UART disabled (UEN=3'b000) so that all RW registers are writable.
    - Power On Reset; keep UART disabled: UEN=3'b000 (UEN bits of MODE kept 0 in all write data).
    - For each RW register: write PWDATA=random with PSTRB=random, read back: PRDATA = PWDATA on enabled byte lanes, previous value on disabled byte lanes, 0 on reserved bits.
    - Write all-one then all-zero patterns to every RW register and read back (BRG=0 excluded: illegal value).
    - Write all-one to the RO register (STA) and to reserved bits; read back: values unchanged.
    - Repeat the write/read sequence as back-to-back APB transfers (no IDLE cycle between transfers).

**Pass criteria:** data_read = data_write on RW fields (per byte strobe); RO and reserved bits are not modified; no transfer is lost in back-to-back mode; PSLVERR=0.

### 4. vsuart_pslverr_locked_write_test { #test-4 }

**Covered items:** F2.1.2.1  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/19`)

Verify PSLVERR when protected registers are written while UART is enabled.

??? info "Steps"
    - Power On Reset; program registers as in 6. Default Register. UART enabled: UEN=3'b111.
    - Write new random values to BRG and MODE (BSEL, PDSEL, SPSEL).
    - Check PSLVERR=1 on each write; read back:  BRG, BSEL, PDSEL, SPSEL keep their previous values.
    - Write MODE with only UEN changed (PSTRB=4'b0001): PSLVERR=0 and UEN is updated.
    - Disable UART: UEN=3'b000 -> write BRG, BSEL, PDSEL, SPSEL again -> enable UART: UEN=3'b111. Check PSLVERR=0 and data_read = data_write.

**Pass criteria:** Writes to protected registers while UART is enabled give PSLVERR=1 and do not change the register; the same writes with UART disabled are accepted (data_read = data_write).

### 5. vsuart_brg_range_test { #test-5 }

**Covered items:** F2.3.1.1, F2.3.1.2  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/18`)

Verify TX baud rate for the standard baud rates in 16x (BSEL=0) and 4x (BSEL=1) oversampling.

??? info "Steps"
    - Clock: sys_clk=112 MHz (vsuart_brg_range_test) and 140 MHz (vsuart_brg_range_140m_test), PCLK=72 MHz.
    - Setup: 6. Default Register; BRG = Fsys_clk / (Oversample x baud rate) - 1, rounded (Table 3-4 for 112 MHz).
    - Power On Reset; program registers as in 6. Default Register.
    - For BSEL=0 and BSEL=1, for each baud rate 2400, 4800, 9600, 19200, 38400, 76800, 115200 bps:
        - Disable UART: UEN=3'b000 -> write BSEL and BRG -> enable UART: UEN=3'b111.
        - Write 2 characters to TX FIFO; measure the bit period on tx pin.

**Pass criteria:** Bit period = Oversample x (BRG+1) / Fsys_clk; transmitted data = written data.

### 6. vsuart_brg_boundary_test { #test-6 }

**Covered items:** F2.3.2.1, F2.3.2.2, F2.3.2.3  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify baud rate generation at the BRG limits: BRG=65535 (minimum baud rate) and BRG=0 (maximum baud rate).

??? info "Steps"
    - Clock: sys_clk=112 MHz (vsuart_brg_boundary_test) and 140 MHz (vsuart_brg_boundary_140m_test), PCLK=72 MHz.
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Disable UART: UEN=3'b000 -> BRG=16'hFFFF, BSEL=0 -> read back BRG -> enable UART: UEN=3'b111. Write 1 character to TX FIFO; measure the bit period on tx pin.
    - Disable UART: UEN=3'b000 -> BRG=16'h0000, BSEL=0 -> read back BRG -> enable UART: UEN=3'b111. Write 1 character to TX FIFO; measure the bit period on tx pin.
    - Disable UART: UEN=3'b000 -> BRG=16'h0000, BSEL=1 -> read back BRG -> enable UART: UEN=3'b111. Write 1 character to TX FIFO; measure the bit period on tx pin.

**Pass criteria:** Bit period = Oversample x (BRG+1) / Fsys_clk for BRG=65535 and BRG=0 (16 / 4 sys_clk cycles per bit at BRG=0); transmitted data = written data.

### 7. vsuart_tx_basic_test { #tx-basic }

**Covered items:** F2.1.3.1, F2.4.1.1, F2.4.2.1, F2.4.2.3  
**Method:** Self-check TM  
**Priority:** High  
**Status:** DONE (finished `26/10/29`)

Verify TX FIFO write via APB, the serial frame sequence on tx and back-to-back transmission.

??? info "Steps"
    - Power On Reset; program registers as in 6. Default Register.
    - Write 16 characters to TX FIFO with consecutive APB writes: PADDR=16'hFFFF, PWDATA[8:0]=random, PSTRB=4'b0011.
    - Check each frame on tx pin: IDLE(1) -> START(0) -> DATA (LSB first) -> PARITY -> STOP(1); each bit lasts 1 bit time.
    - Check the start bit of frame N+1 directly follows the stop bit of frame N (no idle time).

**Pass criteria:** Transmitted data = written data, in the same order; frame sequence and bit time are correct; no gap between consecutive frames; APB signals follow the protocol.

### 8. vsuart_tx_frame_formats_test { #test-8 }

**Covered items:** F2.4.2.2  
**Method:** Self-check TM  
**Priority:** High  
**Status:** DONE (finished `26/10/29`)

Verify transmission in all frame formats (8/9 data bits, none/even/odd parity, 1/2 stop bits).

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - For each format 8N1, 8N2, 8E1, 8E2, 8O1, 8O2, 9N1, 9N2:
        - Disable UART: UEN=3'b000 -> write PDSEL and SPSEL -> enable UART: UEN=3'b111.
        - Write characters to TX FIFO; capture the frames on tx pin.

**Pass criteria:** Data bits, parity bit and stop bits match the configured format; data bit 8 is kept in 9-bit mode; transmitted data = written data.

### 9. vsuart_tx_fifo_status_test { #test-9 }

**Covered items:** F2.4.1.2, F2.4.1.3  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/18`)

Verify TX FIFO status flags from empty through full and back to empty (TBSTA, TISTA, TRSTA).

??? info "Steps"
    - Setup: 6. Default Register; slow baud rate so that APB writes are faster than transmission.
    - Power On Reset; program registers as in 6. Default Register.
    - Disable UART: UEN=3'b000 -> write BSEL/BRG for a slow baud rate -> enable UART: UEN=3'b111.
    - Write 128 characters to TX FIFO (PADDR=16'hFFFF, PSTRB=4'b0011);
    - After apb transmitting data, check: TBSTA=0, TISTA=0, TRSTA=0.
    - Fill TX FIFO to 129th character: TBSTA=1, TISTA=0, TRSTA=0.
    - Stop writing; when occupancy drops below 128: TBSTA=0.
    - After the stop bit of the last character: TBSTA=0, TISTA=1, TRSTA=1.

**Pass criteria:** TBSTA shows FIFO full, TISTA shows TX idle, TRSTA is 1 only when TX FIFO and shift register are empty; transmitted data = written data, in the same order.

### 10. vsuart_tx_fifo_overflow_test { #test-10 }

**Covered items:** F2.4.1.4, F2.4.4.4  
**Method:** Self-check TM + Assertion  
**Priority:** —  
**Status:** DONE (finished `26/11/18`)

Verify TX FIFO overflow: the extra character is dropped and TXIFS is set (TXISEL=2'b11).

??? info "Steps"
    - Setup: 6. Default Register; TXISEL=2'b11; slow baud rate.
    - Power On Reset; program registers as in 6. Default Register.
    - Disable UART: UEN=3'b000 -> TXISEL=2'b11, BSEL/BRG for a slow baud rate -> enable UART: UEN=3'b111.
    - Write to TX FIFO until TBSTA=1 (129 characters).
    - Write the 130th character.
    - Check TXIFS=1 and ifs_tx=1.
    - Write 1 to IFS[0]: TXIFS=0 and ifs_tx=0.
    - Wait until all characters are transmitted.

**Pass criteria:** The 129th character is dropped; the 128 accepted characters are transmitted in order (transmitted data = written data); TXIFS is set on overflow and cleared by writing 1.

### 11. vsuart_tx_irq_test { #test-11 }

**Covered items:** F2.4.4.1, F2.4.4.2, F2.4.4.3  
**Method:** Assertion + Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify TX interrupt generation for TXISEL=2'b00, 2'b10 and 2'b01.

??? info "Steps"
    - Setup: 6. Default Register (TXIE=1).
    - Power On Reset; program registers as in 6. Default Register.
    - Disable UART: UEN=3'b000 -> TXISEL=2'b00 -> enable UART: UEN=3'b111. Write 1 character: TXIFS=1, ifs_tx=1 when it moves from TX FIFO to the shift register. Write 1 to IFS[0]: TXIFS=0, ifs_tx=0.
    - Disable UART: UEN=3'b000 -> TXISEL=2'b10 -> enable UART: UEN=3'b111. Write 2 characters: TXIFS=1, ifs_tx=1 when the last character moves to the shift register and TX FIFO becomes empty (TISTA=0, TRSTA=0 at that time). Write 1 to IFS[0].
    - Disable UART: UEN=3'b000 -> TXISEL=2'b01 -> enable UART: UEN=3'b111. Write 4 characters: TXIFS=0 during characters 1..3; TXIFS=1, ifs_tx=1 after the stop bit of the 4th character (TISTA=1, TRSTA=1). Write 1 to IFS[0].

**Pass criteria:** TXIFS and ifs_tx assert at the event selected by TXISEL and de-assert after writing 1 to IFS[0].

### 12. vsuart_tx_enable_disable_test { #test-12 }

**Covered items:** F2.4.2.4  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify that clearing UEN[0] aborts transmission and clears TX FIFO.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Write several characters to TX FIFO.
    - While a character is being transmitted, write UEN[0]=0 (MODE write with PSTRB=4'b0001).
    - Check the current transmission is aborted (tx=1) and TX FIFO is cleared.
    - Write a character to TX FIFO while UEN[0]=0: the write is ignored.
    - Write UEN[0]=1; write a new character to TX FIFO.

**Pass criteria:** Only the character written after re-enabling TX is transmitted (transmitted data = new written data).

### 13. vsuart_rx_basic_test { #test-13 }

**Covered items:** F2.1.3.2, F2.5.2.1, F2.5.2.3, F2.5.4.1  
**Method:** Self-check TM  
**Priority:** High  
**Status:** DONE (finished `26/11/06`)

Verify reception on rx, RX FIFO read via APB and back-to-back reception.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Send 1 valid frame on rx; check the receive sequence IDLE -> START -> DATA -> PARITY -> STOP and RBDSTA=1.
    - Send 128 valid frames back-to-back (no idle time between stop bit and next start bit).
    - Read RX FIFO (PADDR=16'hFFFF) whenever RBDSTA=1.

**Pass criteria:** Read data = data sent on rx, in the same order; no frame is lost; FRERR=0, PRERR=0; RBDSTA=0 after the last read.

### 14. vsuart_rx_frame_formats_test { #test-14 }

**Covered items:** F2.5.2.2  
**Method:** Self-check TM  
**Priority:** High  
**Status:** DONE (finished `26/10/28`)

Verify reception in all frame formats (8/9 data bits, none/even/odd parity, 1/2 stop bits).

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - For each format 8N1, 8N2, 8E1, 8E2, 8O1, 8O2, 9N1, 9N2:
        - Disable UART: UEN=3'b000 -> write PDSEL and SPSEL -> enable UART: UEN=3'b111.
        - Send frames of the same format on rx; read RX FIFO.

**Pass criteria:** PRDATA[7:0] (8-bit mode) or PRDATA[8:0] (9-bit mode) = data sent on rx; FRERR=0, PRERR=0.

### 15. vsuart_rx_baud_mismatch_test { #test-15 }

**Covered items:** F2.5.1.1  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify reception with +-2% baud rate mismatch on rx.

??? info "Steps"
    - Setup: 6. Default Register (9600 bps).
    - Power On Reset; program registers as in 6. Default Register.
    - Send 10 frames on rx with the bit period 2% shorter; read RX FIFO.
    - Send 10 frames on rx with the bit period 2% longer; read RX FIFO.
    - Disable UART: UEN=3'b000 -> BSEL=0 and BRG for 9600 bps -> enable UART: UEN=3'b111. Repeat both cases.

**Pass criteria:** Read data = data sent on rx for all frames; FRERR=0, PRERR=0.

### 16. vsuart_rx_enable_disable_test { #test-16 }

**Covered items:** F2.5.2.4  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify that rx is ignored while UEN[1]=0.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Write UEN[1]=0 (MODE write with PSTRB=4'b0001) while frames are sent on rx.
    - Check RX FIFO stays empty: RBDSTA=0.
    - Write UEN[1]=1; send 1 frame on rx; read RX FIFO.

**Pass criteria:** No data is stored while UEN[1]=0; after re-enabling, read data = data sent on rx.

### 17. vsuart_rx_fifo_full_overflow_test { #test-17 }

**Covered items:** F2.5.4.2, F2.5.4.3, F2.5.6.3  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/18`)

Verify RX FIFO boundaries, the full interrupt (RXISEL=2'b11) and RX FIFO overflow (RBOSTA).

??? info "Steps"
    - Setup: 6. Default Register; RXISEL=2'b11.
    - Power On Reset; program registers as in 6. Default Register.
    - Disable UART: UEN=3'b000 -> RXISEL=2'b11 -> enable UART: UEN=3'b111.
    - Check RBDSTA=0, RBOSTA=0, RXIFS=0.
    - Send 1 frame on rx: RBDSTA=1, RXIFS=0.
    - Send 126 more frames without reading (127 stored): RXIFS=0, RBOSTA=0.
    - Send the 128th frame: RXIFS=1, ifs_rx=1, RBOSTA=0.
    - Send the 129th frame: RBOSTA=1.
    - Read all 128 characters from RX FIFO: RBDSTA=0.
    - Write 1 to IFS[8]: RXIFS=0, ifs_rx=0.

**Pass criteria:** Read data = the first 128 characters sent, in order; the 129th character is dropped; RXIFS asserts at 128 stored characters; RBOSTA asserts only on the 129th frame.

### 18. vsuart_rx_fifo_underflow_test { #test-18 }

**Covered items:** F2.1.2.2, F2.5.4.4  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11`)

Verify PSLVERR on reading an empty RX FIFO.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Check RBDSTA=0; read PADDR=16'hFFFF: PSLVERR=1; RBDSTA stays 0.
    - Send 1 valid frame on rx: RBDSTA=1.
    - Read RX FIFO: PSLVERR=0, PRDATA = data sent on rx.
    - Read RX FIFO again: PSLVERR=1.

**Pass criteria:** Reading an empty RX FIFO gives PSLVERR=1 and does not change the FIFO; a valid read returns the data sent on rx.

### 19. vsuart_rx_irq_test { #test-19 }

**Covered items:** F2.5.6.1, F2.5.6.2  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify RX interrupt generation for RXISEL=2'b0x and 2'b10.

??? info "Steps"
    - Setup: 6. Default Register (RXIE=1).
    - Power On Reset; program registers as in 6. Default Register.
    - Disable UART: UEN=3'b000 -> RXISEL=2'b00 -> enable UART: UEN=3'b111. Send 1 frame: RXIFS=1, ifs_rx=1 after the stop bit. Read RX FIFO until RBDSTA=0; write 1 to IFS[8]: RXIFS=0, ifs_rx=0.
    - Disable UART: UEN=3'b000 -> RXISEL=2'b01 -> enable UART: UEN=3'b111. Repeat the previous step.
    - Disable UART: UEN=3'b000 -> RXISEL=2'b10 -> enable UART: UEN=3'b111. Send 95 frames without reading: RXIFS=0, ifs_rx=0. Send the 96th frame: RXIFS=1, ifs_rx=1. Read all characters; write 1 to IFS[8].

**Pass criteria:** RXIFS and ifs_rx assert at the RX FIFO level selected by RXISEL (1 or 96 characters) and de-assert after writing 1 to IFS[8].

### 20. vsuart_rx_error_detect_test { #test-20 }

**Covered items:** F2.2.2.1, F2.5.3.1, F2.5.3.2  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** OPEN (no finished date; expected `26/10/22`)

Verify framing and parity error detection and read-to-clear of FRERR / PRERR.

??? info "Steps"
    - Setup: 6. Default Register (8O1, ERRIE=1).
    - Power On Reset; program registers as in 6. Default Register.
    - Sent data with parity error and frame error.
    - Read STA: FRERR=1, PRERR=1; read again: both 0.
    - After each case: ERRIFS stays 1 after the STA reads; write 1 to IFS[16]: ERRIFS=0, ifs_err=0.

**Pass criteria:** Each invalid frame sets the expected STA error bit and ERRIFS; reading STA clears FRERR/PRERR; writing 1 to IFS[16] clears ERRIFS and ifs_err.

### 21. vsuart_irq_w1c_clear_test { #test-21 }

**Covered items:** F2.2.3.1, F2.6.1.1  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/24`)

Verify write-1-to-clear of IFS bits and de-assertion of the interrupt pins.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - Set TXIFS (write 1 character), RXIFS (send 1 valid frame) and ERRIFS (send 1 frame with parity error); stop generating events.
    - Write 0 to IFS: all flags unchanged.
    - Write 32'h0000_0001 with PSTRB=4'b0001: only TXIFS=0, ifs_tx=0.
    - Write 32'h0000_0100 with PSTRB=4'b0010: only RXIFS=0, ifs_rx=0.
    - Write 32'h0001_0000 with PSTRB=4'b0100: ERRIFS=0, ifs_err=0.

**Pass criteria:** Writing 1 clears only the selected flag; writing 0 has no effect; each interrupt pin de-asserts after its flag is cleared.

### 22. vsuart_clock_cdc_test { #test-22 }

**Covered items:** F1.1.1, F1.1.2, F2.4.3, F2.4.4.5, F2.5.5.1  
**Method:** Waveform + Self-check TM  
**Priority:** Medium  
**Status:** OPEN (no finished date; expected `26/10/23`)

Verify TX and RX data transfer and TX interrupt events between PCLK and sys_clk domains for every clock configuration.

??? info "Steps"
    - Clock: All rows of 5. Clock Value (vsuart_clock_cdc_base_test, vsuart_clock_cdc_40m_39m_test, vsuart_clock_cdc_140m_100m_test, vsuart_clock_cdc_140m_10m_test).
    - Setup: 6. Default Register; BRG = Fsys_clk / (Oversample x 9600) - 1 with BSEL=1.
    - For each row of 5. Clock Value:
        - Set sys_clk and PCLK; Power On Reset; measure sys_clk and PCLK frequency.
        - Disable UART: UEN=3'b000 -> write BRG, BSEL -> enable UART: UEN=3'b111.
        - Write characters to TX FIFO with back-to-back APB writes (without overflow); capture tx.
        - Send frames on rx at the configured baud rate; read RX FIFO (PADDR=16'hFFFF) when RBDSTA=1.
        - TXISEL=2'b00, TXIE=1: write 16 characters one at a time; after each frame: TXIFS=1, ifs_tx=1; write 1 to IFS[0]: TXIFS=0, ifs_tx=0.

**Pass criteria:** Clock frequencies match 5. Clock Value; transmitted data = written data and read data = data sent on rx, in order, for every clock row; TXIFS is set once for every character (no interrupt event lost across the clock crossing).

### 23. vsuart_full_duplex_test { #test-23 }

**Covered items:** F2.1.3.3  
**Method:** Scoreboard  
**Priority:** High  
**Status:** DONE (finished `26/11`)

Verify simultaneous transmission and reception with independent data streams.

??? info "Steps"
    - Setup: 6. Default Register.
    - Power On Reset; program registers as in 6. Default Register.
    - At the same time: write 64 random characters to TX FIFO (PADDR=16'hFFFF, PSTRB=4'b0011) and send 64 independent valid frames on rx.
    - Read RX FIFO (PADDR=16'hFFFF) whenever RBDSTA=1.
    - Check TX and RX activity overlap for at least one complete frame.
    - At the end: TBSTA=0, TISTA=1, TRSTA=1, RISTA=1, RBDSTA=0, RBOSTA=0.

**Pass criteria:** Transmitted data = written data and read data = data sent on rx, both in order, without loss; final status shows TX/RX idle and empty FIFOs.

### 24. vsuart_sta_rd_stall_test { #test-24 }

**Covered items:** F2.2.2.2  
**Method:** Self-check TM  
**Priority:** Medium  
**Status:** DONE (finished `26/11/29`)

Verify that an RX error set while PADDR stays on STA does not stall the APB bus on the next STA read.

??? info "Steps"
    - Setup: 6. Default Register (ERRIE=1).
    - Power On Reset; program registers as in 6. Default Register.
    - Read STA: FRERR=0, PRERR=0; leave PADDR on STA with no APB transfer.
    - Send 1 frame with parity error on rx; wait for ifs_err=1.
    - Read STA: transfer completes, PRERR=1; read again: PRERR=0.
    - Write 1 to IFS[16]: ERRIFS=0, ifs_err=0.
    - Repeat with a framing error (FRERR).

**Pass criteria:** No STA read hangs (PREADY not stuck low); error bits read as 1 then 0; ERRIFS cleared by writing 1.

<div class="doc-refs" markdown>
<p class="doc-refs__title">References</p>

- [VSUART Testplan · 3.Test_Scenario](../downloads/VSUART_Testplan.xlsx) <span class="doc-refs__tag">R1.2</span>
- [README · Test results](https://github.com/Vietnamese-Systemware/VSUART/blob/v1.0.0/README.md) <span class="doc-refs__tag">v1.0.0</span>

</div>
