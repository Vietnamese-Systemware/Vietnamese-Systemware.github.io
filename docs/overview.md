---
title: Documentation overview
---

# VSUART documentation

Reference documentation for VSUART, a UART IP with an APB4 slave interface written in SystemVerilog. For a short introduction, results, and a quick start, see the [project page](vsuart/index.md).

## Sections

### Specification

The specification pages describe the externally visible behavior of the peripheral:

- [Features & frame formats](specification/features.md): supported configurations, frame encoding, and the interactive frame explorer.
- [Interfaces & clocks](specification/interfaces.md): APB signals, serial ports, resets, and clock requirements.
- [Register map](specification/registers.md): offsets, fields, reset values, and access policies.
- [Clock & baud rate](specification/baudrate.md): timing equations, reference configurations, and the baud rate calculator.
- [UART operation](specification/operation.md): configuration, enable sequencing, transmission, and reception.
- [Interrupts & errors](specification/interrupts.md): trigger selection, status flags, and interrupt servicing.

### RTL design

The [Architecture](design/architecture.md) describes the APB subsystem, TX/RX engines, asynchronous FIFOs, clock-domain crossings, and top-level parameters. It is based on the RTL source tree and the functional specification.

### Verification

The [UVM environment](verification/environment.md) presents the environment diagram and component responsibilities. [Tests](verification/tests.md) lists the 24 scenarios from the verification test plan (R1.2) and their status.

## Key parameters

| Item | Project specification |
| --- | --- |
| Host interface | APB4 slave; 16-bit address, 32-bit data, four byte strobes |
| Serial data | 8 bits with no, odd, or even parity; 9 bits with no parity |
| Stop bits | One or two |
| RX oversampling | 4× or 16× |
| FIFO capacity | Up to 128 entries; top-level default 128 × 9 bits |
| Register bank | Six 32-bit CSRs at `0x0000`–`0x0018`; `0x000C` (PRS) reserved |
| FIFO data port | `0xFFFF`: write TX data or read RX data |
| Interrupt outputs | TX, RX, and error |
| System clock | 40–140 MHz |
| APB clock | At most 100 MHz; satisfy `Fsys > Fpclk` |
