// const texts = [
//     "MA00-L",
//     "MA01-L",
//     "MA02-L",
//     "MA03-L",
//     "MD00-L",
//     "MD01-L",
//     "MD02-L",
//     "MD03-L",
//     "DATA00-L",
//     "DATA01-L",
//     "DATA02-L",
//     "DATA03-L",
// ]

// const texts = [
// "MA04-L",
// "MA05-L",
// "MA06-L",
// "MA07-L",
// "MD04-L",
// "MD05-L",
// "MD06-L",
// "MD07-L",
// "DATA04-L",
// "DATA05-L",
// "DATA06-L",
// "DATA07-L",
// ]

// const texts = [
// "I/O-PAUSE-L",
// "C0-L",
// "C1-L",
// "C2-L",
// "BUS-STROBE-L",
// "INTERNAL-I/O-L",
// "NOT-LAST-XFER-L",
// "INT-RQST-L",
// "INITIALIZE-H",
// "SKIP-L",
// "CPMA-DISABLE-L",
// "MS,IR-DISABLE-L",
// ]

// const texts = [
// "MA08-L",
// "MA09-L",
// "MA10-L",
// "MA11-L",
// "MD08-L",
// "MD09-L",
// "MD10-L",
// "MD11-L",
// "DATA08-L",
// "DATA09-L",
// "DATA10-L",
// "DATA11-L",
// ]

// const texts = [
// "EMA0-L",
// "EMA1-L",
// "EMA2-L",
// "MEM-START-L",
// "MD-DIR-L",
// "SOURCE-H",
// "STROBE-H",
// "INHIBIT-H",
// "RETURN-H",
// "WRITE-H",
// "ROM-ADDR-L",
// "LINK-L",
// ]

// const texts = [
// "INT-STROBE-H",
// "BREAK-IN-PROG-L",
// "MA,MS-LOAD-CONT-L",
// "OVERFLOW-L",
// "BREAK-DATA-CONT-L",
// "BREAK-CYCLE-L",
// "LD-ADDR-ENABLE-L",
// "INT-IN-PROG-H",
// "RES1-H",
// "RES2-H",
// "RUN-L",
// "POWER-OK-H",
// ]

// const texts = [
// "TP1-H",
// "TP2-H",
// "TP3-H",
// "TP4-H",
// "TS1-L",
// "TS2-L",
// "TS3-L",
// "TS4-L",
// "LINK-DATA-L",
// "LINK-LOAD-L",
// "IND1-L",
// "IND2-L",
// ]

// const texts = [
// "IR0-L",
// "IR1-L",
// "IR2-L",
// "F-L",
// "D-L",
// "E-L",
// "USER-MODE-L",
// "F-SET-L",
// "PULSE-LA-H",
// "STOP-L",
// "KEY-CONTROL-L",
// "SWITCH-L",
// ]


const texts = [
"0",
"1",
"2",
"3",
"4",
"5",
"6",
"7",
"8",
"9",
"10",
"11",
"12",
"13",
"14",
"15",
]


// texts.reverse();
let output = `(kicad_pcb
\t(version 20260206)
\t(generator "pcbnew")
\t(generator_version "10.0")
`;

texts.forEach((text, index) => {
    const y = index * 2.54;

    if (text.endsWith("-L")) {
        text = text.replace("-L", "");
        text = `~{${text}}`;
    }

    if (text.endsWith("-H")) {
        text = text.replace("-H", "");
    }

    text = text.replace("-", " ");

    output += `
\t(gr_text "${text}"
\t\t(at 0 ${y} 0)
\t\t(layer "F.SilkS")
\t\t(effects
\t\t\t(font (size 1 1) (thickness 0.1))
\t\t\t(justify right)
\t\t)
\t)
`;
});

output += `)`;

console.log(output);

