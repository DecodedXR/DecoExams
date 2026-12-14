/* ECE 20001 step-by-step lessons, shared by the Exam 2 and Final labs (rendered by ../teach.js).
   Conventions follow the course: passive sign convention, phasors referenced to cosine, peak phasors unless marked RMS,
   MOSFET saturation I_D = (k/2)(V_GS - V_T)^2. Worked examples are written for this lab; every number was checked by hand. */
window.TEACH = (() => { const R = String.raw; return {

basics: {
  words: [
    [R`Charge \(q\)`, R`An amount of electricity, in coulombs (C). One electron carries \(-1.6\times10^{-19}\) C.`],
    [R`Current \(i\)`, R`How fast charge flows past a point, in amperes (A). 1 A means 1 C passes every second. The arrow shows the direction positive charge moves.`],
    [R`Voltage \(v\)`, R`The energy each coulomb gains or loses between two points, in volts (V). 1 V = 1 joule per coulomb. It is always measured between a + mark and a − mark.`],
    [R`Power \(p\)`, R`How fast energy is delivered, in watts (W). 1 W = 1 joule per second.`],
    ["Absorb / supply", R`An element that absorbs power takes energy out of the circuit (a resistor heating up). One that supplies power puts energy in (a battery).`],
    ["Passive sign convention", R`The rule that tells you whether \(p=vi\) means absorbed or supplied. It depends on which terminal the current arrow enters.`]
  ],
  method: [
    R`<b>Charge from current:</b> the charge moved is the area under \(i(t)\): \(q=\int_{t_1}^{t_2} i\,dt\). For a constant current this is just \(I\times\Delta t\). Convert ms to s first.`,
    R`<b>Power of one element:</b> find the terminal where the current arrow goes in.`,
    R`If it goes into the <b>+</b> terminal, \(p=vi\). If it goes into the <b>−</b> terminal, \(p=-vi\).`,
    R`Read the sign: \(p>0\) means the element absorbs \(p\) watts; \(p\lt 0\) means it supplies \(|p|\) watts.`,
    R`<b>Missing value?</b> Use power balance: the absorbed powers of all elements add up to exactly 0.`
  ],
  ex: [
    { t: "Charge from a changing current",
      q: R`The current into an element is \(i(t)=4t\) A for \(t\ge0\) (\(t\) in seconds). How much charge enters between \(t=0\) and \(t=3\) s?`,
      steps: [
        ["Write the rule.", R`Current is charge per second, so charge is current added up over time: \(q=\int_0^3 i\,dt=\int_0^3 4t\,dt\).`],
        ["Integrate.", R`The antiderivative of \(4t\) is \(2t^2\).`],
        ["Evaluate at the ends.", R`\(2(3)^2-2(0)^2=18-0=18\) C.`],
        ["Check with a picture.", R`The graph of \(4t\) from 0 to 3 is a triangle with base 3 s and height 12 A. Its area is \(\tfrac12\cdot3\cdot12=18\). ✓`]
      ], a: R`\(q=18\) C.` },
    { t: "Exam shape: power balance",
      q: R`One loop has three elements and a 2 A current. Element A is a 10 V source, and the current enters its <b>−</b> terminal. Element B has 6 V across it, and the current enters its +. Element C has unknown voltage \(V_C\), and the current enters its +. Find \(V_C\) and say which elements supply power.`,
      steps: [
        [R`Element A: current enters −, so use \(p=-vi\).`, R`\(p_A=-(10)(2)=-20\) W. Negative means A <b>supplies</b> 20 W.`],
        [R`Element B: current enters +, so \(p=vi\).`, R`\(p_B=(6)(2)=12\) W. Positive: B absorbs 12 W.`],
        ["Element C: same rule.", R`\(p_C=2V_C\).`],
        ["Power balance: the absorbed powers add to 0.", R`\(-20+12+2V_C=0\Rightarrow 2V_C=8\Rightarrow V_C=4\) V.`],
        ["Check with KVL.", R`The 10 V of the source is shared by the other two: \(6+4=10\). ✓ And \(p_C=8\) W is positive, so C absorbs.`]
      ], a: R`\(V_C=4\) V. Only A supplies power (20 W); B absorbs 12 W and C absorbs 8 W.` }
  ],
  traps: [
    R`"Supplies 30 W" means absorbs \(-30\) W. Put the minus sign in before you solve.`,
    R`Look at where the arrow <b>enters</b>, not where the + is drawn by itself. Same \(v\) and \(i\) with the arrow reversed flips the sign of \(p\).`,
    R`Units: mA × ms = μC (\(10^{-3}\cdot10^{-3}=10^{-6}\)). Convert before you multiply.`
  ]
},

kvl: {
  words: [
    ["Node", R`A connection point. All the wire joined together with no element in between is <b>one</b> node, however long it is drawn.`],
    ["Loop", R`Any closed path you can walk around and come back to where you started.`],
    ["Series", R`Elements one after another with nothing branching off between them. They carry the <b>same current</b>.`],
    ["Parallel", R`Elements connected across the same two nodes. They have the <b>same voltage</b>.`],
    [R`\(R_{eq}\)`, R`Equivalent resistance: one resistor that draws the same current as a whole network.`],
    ["Divider", R`A shortcut for how a voltage splits among series resistors, or a current splits among parallel ones.`]
  ],
  method: [
    R`Label every node (circle each blob of connected wire).`,
    R`Combine resistors starting from the end farthest from the source: series add, parallel use \(\frac{R_1R_2}{R_1+R_2}\).`,
    R`Find the total current from the source: \(I=V/R_{eq}\).`,
    R`Walk back out: use the voltage divider on series parts and the current divider (or Ohm's law) on parallel parts.`,
    R`Check one KCL (current in = current out at a node) or one KVL (voltages around a loop add to 0).`
  ],
  ex: [
    { t: "Combine, then split back",
      q: R`A 12 V source drives a 2 Ω resistor in series with a 6 Ω and a 3 Ω that are in parallel. Find the current in the 3 Ω resistor.`,
      steps: [
        ["Combine the parallel pair.", R`\(6\parallel3=\frac{6\cdot3}{6+3}=\frac{18}{9}=2\ \Omega\).`],
        ["Add the series part.", R`\(R_{eq}=2+2=4\ \Omega\).`],
        ["Total current from the source.", R`\(I=\frac{12}{4}=3\) A. All of it flows through the 2 Ω.`],
        ["Voltage across the parallel pair.", R`The pair acts like 2 Ω carrying 3 A: \(V=3\cdot2=6\) V. (Same as the divider \(12\cdot\frac24=6\).)`],
        ["Ohm's law on the 3 Ω.", R`\(I_3=\frac{6}{3}=2\) A.`],
        ["Check KCL.", R`The 6 Ω carries \(\frac66=1\) A, and \(1+2=3\) A, the total. ✓`]
      ], a: R`2 A through the 3 Ω resistor.` },
    { t: "Exam shape: KVL with two sources",
      q: R`One loop holds a 20 V source, a 4 Ω, a 6 Ω, and a 5 V source. Walking clockwise you enter the 20 V source at its − terminal and the 5 V source at its + terminal. Find the clockwise current \(I\) and the voltage across the 6 Ω.`,
      steps: [
        ["Choose a direction and walk.", R`Clockwise, the same way as \(I\). Write each voltage with the sign of the terminal you enter first.`],
        ["20 V source: entered at −.", R`Write \(-20\).`],
        ["Resistors: walking with the current, you enter each at +.", R`Write \(+4I\) and \(+6I\).`],
        ["5 V source: entered at +.", R`Write \(+5\).`],
        ["KVL: the sum is 0.", R`\(-20+4I+6I+5=0\Rightarrow10I=15\Rightarrow I=1.5\) A.`],
        ["Voltage across the 6 Ω.", R`\(6\cdot1.5=9\) V.`],
        ["Check.", R`The 20 V source supplies all the drops: \(4(1.5)+9+5=6+9+5=20\). ✓`]
      ], a: R`\(I=1.5\) A clockwise; the 6 Ω has 9 V across it.` }
  ],
  traps: [
    R`Two resistors are only in series if <b>nothing</b> else connects at the node between them.`,
    R`For three or more in parallel, \(\left(\frac1{R_1}+\frac1{R_2}+\frac1{R_3}\right)^{-1}\): don't forget to flip back at the end.`,
    R`Pick one walking direction for KVL and keep every sign tied to it. Mixing directions halfway is the most common lost point.`
  ]
},

nodal: {
  words: [
    ["Ground (reference)", R`The node you call 0 V. Every other node voltage is measured from it.`],
    ["Node voltage", R`The voltage from a node to ground, written \(V_1, V_2,\dots\)`],
    ["Supernode", R`A bubble drawn around two nodes joined by a voltage source, used because that source's current is unknown.`],
    ["Mesh current", R`A current imagined to circle one "window" of the circuit, usually clockwise.`],
    ["Supermesh", R`One big loop around two windows that share a current source.`],
    ["Dependent source", R`A source (diamond symbol) whose value is set by another voltage or current in the circuit, like \(2I_x\).`]
  ],
  method: [
    R`Pick ground (often the bottom wire). Label the other nodes \(V_1, V_2,\dots\) A voltage source to ground gives its node voltage for free.`,
    R`At each unknown node, add the currents <b>leaving</b> and set the sum to 0. A resistor to another node: \(\frac{V_{\text{here}}-V_{\text{there}}}{R}\). A current source: \(+\) if it points away, \(-\) if it points in.`,
    R`A voltage source between two unknown nodes: draw a supernode, write one KCL for the whole bubble, and add the source equation (like \(V_2-V_1=6\)).`,
    R`A dependent source: write its control variable (\(I_x\) or \(V_x\)) in terms of the node voltages.`,
    R`Solve the equations. Check by computing every current at one node.`,
    R`<b>Mesh instead:</b> one clockwise current per window, KVL around each. A shared resistor carries \(I_1-I_2\) in loop 1's equation.`
  ],
  ex: [
    { t: "One unknown node",
      q: R`Node 1 connects to a 10 V source (referenced to ground) through 2 Ω, to ground through 4 Ω, and to a 1 A current source pointing <b>into</b> node 1. Find \(V_1\).`,
      steps: [
        ["Current leaving through the 2 Ω.", R`The far end is at 10 V: \(\frac{V_1-10}{2}\).`],
        ["Current leaving through the 4 Ω.", R`The far end is ground: \(\frac{V_1-0}{4}\).`],
        ["The current source points in.", R`It counts as \(-1\) in the "leaving" sum.`],
        ["KCL: sum leaving = 0.", R`\(\frac{V_1-10}{2}+\frac{V_1}{4}-1=0\).`],
        ["Clear fractions (multiply by 4) and solve.", R`\(2V_1-20+V_1-4=0\Rightarrow3V_1=24\Rightarrow V_1=8\) V.`],
        ["Check.", R`In from the 10 V side: \(\frac{10-8}{2}=1\) A. In from the source: 1 A. Out to ground: \(\frac84=2\) A. In = out. ✓`]
      ], a: R`\(V_1=8\) V.` },
    { t: "Exam shape: a supernode",
      q: R`A 6 V source sits between nodes 1 and 2, with + at node 2. Node 1 has 2 Ω to ground and a 3 A current source pointing into it. Node 2 has 4 Ω to ground. Find \(V_1\) and \(V_2\).`,
      steps: [
        ["Why a supernode?", R`The current through the 6 V source is unknown, so KCL at node 1 alone would add a new unknown. Draw one bubble around nodes 1 and 2.`],
        ["The source equation.", R`+ is at node 2, so \(V_2-V_1=6\), that is \(V_2=V_1+6\).`],
        ["KCL for the bubble: currents leaving.", R`\(\frac{V_1}{2}+\frac{V_2}{4}-3=0\). (The 6 V source is inside the bubble, so it doesn't appear.)`],
        [R`Substitute \(V_2=V_1+6\).`, R`\(\frac{V_1}{2}+\frac{V_1+6}{4}=3\). Multiply by 4: \(2V_1+V_1+6=12\).`],
        ["Solve.", R`\(3V_1=6\Rightarrow V_1=2\) V, so \(V_2=8\) V.`],
        ["Check.", R`Leaving: \(\frac22+\frac84=1+2=3\) A, which equals the 3 A coming in. ✓`]
      ], a: R`\(V_1=2\) V, \(V_2=8\) V.` },
    { t: "Mesh analysis with a shared resistor",
      q: R`Left window: a 10 V source (pushing clockwise), a 2 Ω, and a 4 Ω shared with the right window. Right window: the shared 4 Ω and another 4 Ω. Find the current in the shared resistor.`,
      steps: [
        ["Assign clockwise currents.", R`\(I_1\) in the left window, \(I_2\) in the right one. In the shared 4 Ω they flow opposite ways, so loop 1 sees \(I_1-I_2\).`],
        ["KVL, loop 1.", R`\(-10+2I_1+4(I_1-I_2)=0\Rightarrow6I_1-4I_2=10\).`],
        ["KVL, loop 2.", R`\(4(I_2-I_1)+4I_2=0\Rightarrow I_1=2I_2\).`],
        ["Substitute.", R`\(6(2I_2)-4I_2=10\Rightarrow8I_2=10\Rightarrow I_2=1.25\) A, \(I_1=2.5\) A.`],
        ["Shared resistor.", R`It carries \(I_1-I_2=1.25\) A, in loop 1's direction.`],
        ["Check KVL on the left.", R`\(2(2.5)+4(1.25)=5+5=10\) V. ✓`]
      ], a: R`1.25 A through the shared 4 Ω.` }
  ],
  traps: [
    R`Write every resistor current as "here minus there" at the node you're standing on. Switching the order for one term breaks the equation.`,
    R`With a supernode, the voltage-source equation is required. Without it you have one equation for two unknowns.`,
    R`Dependent sources are never turned off and never ignored. Always add the equation for their control variable.`
  ]
},

thev: {
  words: [
    ["Terminals a–b", R`The two points where a load connects. The Thévenin circuit describes everything as seen from these two points.`],
    [R`\(V_{th}\)`, R`Thévenin voltage: the voltage between a and b with nothing connected (open circuit).`],
    [R`\(R_{th}\)`, R`Thévenin resistance: the resistance seen looking into a–b with independent sources turned off.`],
    [R`\(I_N\)`, R`Norton current: the current through a plain wire placed across a–b. \(I_N=V_{th}/R_{th}\).`],
    ["Turn a source off", R`Voltage source → wire (0 V). Current source → gap (0 A). Dependent sources stay on.`],
    ["Test source", R`A made-up source \(V_T\) applied at a–b to measure \(R_{th}=V_T/I_T\) when dependent sources are present.`]
  ],
  method: [
    R`Remove the load. Mark terminals a and b.`,
    R`Find \(V_{th}\): the open-circuit voltage at a–b, by a divider, nodal or anything else.`,
    R`Find \(R_{th}\): turn off independent sources, then combine resistors looking in from a–b.`,
    R`If there is a dependent source, combine nothing. Apply \(V_T\) at a–b, find the current \(I_T\) it pushes in, and \(R_{th}=V_T/I_T\).`,
    R`Draw \(V_{th}\) in series with \(R_{th}\), reconnect the load, and solve the one-loop circuit.`
  ],
  ex: [
    { t: "Thévenin of a divider",
      q: R`A 24 V source, then 6 Ω, then 3 Ω to ground. Terminals a–b are across the 3 Ω. Find \(V_{th}\), \(R_{th}\) and \(I_N\), then the current in a 2 Ω load.`,
      steps: [
        [R`\(V_{th}\): nothing is connected, so it is a plain divider.`, R`\(V_{th}=24\cdot\frac{3}{6+3}=8\) V.`],
        [R`\(R_{th}\): turn the 24 V source into a wire.`, R`From a–b you now see the 6 Ω and the 3 Ω side by side: \(6\parallel3=2\ \Omega\).`],
        [R`\(I_N\).`, R`\(I_N=\frac{V_{th}}{R_{th}}=\frac82=4\) A.`],
        ["Attach the load.", R`One loop: \(I=\frac{V_{th}}{R_{th}+R_L}=\frac{8}{2+2}=2\) A.`]
      ], a: R`\(V_{th}=8\) V, \(R_{th}=2\ \Omega\), \(I_N=4\) A; the 2 Ω load carries 2 A.` },
    { t: "Exam shape: a dependent source needs a test source",
      q: R`Between a and b there is a 6 Ω resistor, and in parallel with it a dependent current source \(0.5V_x\) that carries current from a to b, where \(V_x=V_{ab}\). There are no independent sources. Find \(R_{th}\).`,
      steps: [
        ["Why not combine resistors?", R`The dependent source can't be turned off, and it isn't a resistor. Use a test source instead.`],
        ["Apply a test voltage.", R`Put \(V_T\) across a–b. Then \(V_x=V_T\).`],
        ["Current into terminal a.", R`It splits: \(\frac{V_T}{6}\) through the resistor, and \(0.5V_T\) through the dependent source. So \(I_T=\frac{V_T}{6}+0.5V_T=\frac23V_T\).`],
        ["Divide.", R`\(R_{th}=\frac{V_T}{I_T}=\frac{1}{2/3}=1.5\ \Omega\).`],
        ["Does that make sense?", R`It is smaller than the 6 Ω alone, because the dependent source draws extra current. That happens on exams on purpose.`]
      ], a: R`\(R_{th}=1.5\ \Omega\).` }
  ],
  traps: [
    R`Never turn off a dependent source.`,
    R`\(V_{th}\) is measured with the load removed. Leaving the load in gives the load voltage, not \(V_{th}\).`,
    R`Superposition adds voltages and currents, never powers.`
  ]
},

maxpower: {
  words: [
    ["Load", R`Whatever is connected to the terminals and receives the power (\(R_L\) or \(Z_L\)).`],
    [R`\(Z_{th}=R_{th}+jX_{th}\)`, R`The Thévenin impedance. \(R_{th}\) is its real part (resistance), \(X_{th}\) its imaginary part (reactance).`],
    [R`Complex conjugate \(Z^*\)`, R`The same number with the sign of the imaginary part flipped: \((3+j4)^*=3-j4\).`],
    ["Matched load", R`The load that receives the most power possible: \(R_L=R_{th}\) (DC) or \(Z_L=Z_{th}^*\) (AC).`],
    ["Peak vs RMS", R`Peak is the amplitude of the sine. RMS is peak \(/\sqrt2\). The power formula changes by a factor of 2 between them.`]
  ],
  method: [
    R`Find the Thévenin circuit at the load's terminals (\(V_{th}\), \(R_{th}\) or \(Z_{th}\)).`,
    R`Load can be anything: DC \(R_L=R_{th}\); AC \(Z_L=Z_{th}^*\).`,
    R`Power: DC \(P_{max}=\frac{V_{th}^2}{4R_{th}}\). AC with a peak phasor \(\frac{|V_{th}|^2}{8R_{th}}\); with RMS \(\frac{|V_{th}|^2}{4R_{th}}\).`,
    R`Building \(Z_L\): positive imaginary part → inductor (\(\omega L=X\)); negative → capacitor (\(\frac1{\omega C}=|X|\)).`,
    R`Load must be a resistor only: \(R_L=|Z_{th}|\), then compute \(P=\tfrac12|I|^2R_L\) directly.`
  ],
  ex: [
    { t: "DC matching",
      q: R`A 30 V source, then 10 Ω, then 15 Ω across the terminals. What load resistor gets the most power, and how much?`,
      steps: [
        [R`\(V_{th}\) by the divider.`, R`\(30\cdot\frac{15}{25}=18\) V.`],
        [R`\(R_{th}\): short the source.`, R`\(10\parallel15=\frac{150}{25}=6\ \Omega\).`],
        ["Match the load.", R`\(R_L=R_{th}=6\ \Omega\).`],
        ["Maximum power.", R`\(P_{max}=\frac{18^2}{4\cdot6}=\frac{324}{24}=13.5\) W.`],
        ["Check directly.", R`\(I=\frac{18}{6+6}=1.5\) A, \(P=1.5^2\cdot6=13.5\) W. ✓`]
      ], a: R`\(R_L=6\ \Omega\), \(P_{max}=13.5\) W.` },
    { t: "Exam shape: conjugate load, then a resistor-only load",
      q: R`\(Z_{th}=3+j4\ \Omega\), \(V_{th}=10\angle0^\circ\) V (peak), \(\omega=1000\) rad/s. (a) Find the best load, build it from parts, and find \(P_{max}\). (b) If the load must be a single resistor, which one and how much power?`,
      steps: [
        ["(a) Conjugate.", R`\(Z_L=Z_{th}^*=3-j4\ \Omega\).`],
        ["Build it.", R`Negative imaginary part, so a capacitor: \(\frac1{\omega C}=4\Rightarrow C=\frac1{4\cdot1000}=250\ \mu\)F, in series with 3 Ω.`],
        ["Power with a peak phasor.", R`\(P_{max}=\frac{10^2}{8\cdot3}=\frac{100}{24}\approx4.17\) W.`],
        [R`(b) Resistor only: it can't cancel \(j4\).`, R`Use \(R_L=|Z_{th}|=\sqrt{3^2+4^2}=5\ \Omega\).`],
        ["Current.", R`\(I=\frac{10}{(3+j4)+5}=\frac{10}{8+j4}\), so \(|I|=\frac{10}{\sqrt{64+16}}=\frac{10}{\sqrt{80}}\) and \(|I|^2=1.25\).`],
        ["Power in the resistor.", R`\(P=\tfrac12(1.25)(5)=3.125\) W, less than (a), as it must be.`]
      ], a: R`(a) \(Z_L=3-j4\ \Omega\) (3 Ω with 250 μF), \(P_{max}\approx4.17\) W. (b) \(R_L=5\ \Omega\), \(P=3.125\) W.` }
  ],
  traps: [
    R`Matching \(Z_L=Z_{th}\) (no conjugate) adds the reactances instead of cancelling them.`,
    R`8 for peak, 4 for RMS. Read whether the source is given as an amplitude or an RMS value.`,
    R`When the load is fixed and you design the source side, matching does not apply: make the source resistance as small as possible.`
  ]
},

lc: {
  words: [
    [R`Capacitor \(C\)`, R`Two plates separated by an insulator, measured in farads (F). It stores charge \(Q=Cv\) and resists sudden changes in its voltage.`],
    [R`Inductor \(L\)`, R`A coil of wire, measured in henries (H). It stores energy in a magnetic field and resists sudden changes in its current.`],
    [R`\(\frac{dv}{dt}\), \(\frac{di}{dt}\)`, R`How fast the voltage or current is changing. A constant has derivative 0.`],
    [R`Stored energy \(W\)`, R`In joules: \(\tfrac12Cv^2\) for a capacitor, \(\tfrac12Li^2\) for an inductor. Never negative.`]
  ],
  method: [
    R`Current through a capacitor: differentiate its voltage, multiply by \(C\): \(i=C\frac{dv}{dt}\).`,
    R`Voltage across an inductor: differentiate its current, multiply by \(L\): \(v=L\frac{di}{dt}\).`,
    R`Energy at an instant: plug that instant's \(v\) or \(i\) into \(\tfrac12Cv^2\) or \(\tfrac12Li^2\).`,
    R`Combining: inductors like resistors (series add). Capacitors the opposite way (parallel add, series \(\frac{C_1C_2}{C_1+C_2}\)).`,
    R`Series capacitors all hold the same charge \(Q\); each one's voltage is \(Q/C\).`
  ],
  ex: [
    { t: "Inductor voltage and energy",
      q: R`A 50 mH inductor carries \(i(t)=4t^2\) A. Find its voltage and its stored energy at \(t=2\) s.`,
      steps: [
        ["Convert units.", R`\(L=50\) mH \(=0.05\) H.`],
        ["Differentiate the current.", R`\(\frac{di}{dt}=8t\).`],
        [R`Multiply by \(L\).`, R`\(v=0.05\cdot8t=0.4t\) V, so at \(t=2\): \(v=0.8\) V.`],
        [R`Current at \(t=2\).`, R`\(i=4(2)^2=16\) A.`],
        ["Energy.", R`\(W=\tfrac12(0.05)(16)^2=\tfrac12(0.05)(256)=6.4\) J.`]
      ], a: R`\(v(2)=0.8\) V, \(W(2)=6.4\) J.` },
    { t: "Exam shape: combine capacitors, then share the charge",
      q: R`A 6 F capacitor is in series with a parallel pair of 2 F and 1 F, and 10 V is applied across the whole thing. Find the equivalent capacitance, the total energy, and the voltage on the 6 F.`,
      steps: [
        ["Parallel capacitors add.", R`\(2+1=3\) F.`],
        ["Series uses the product over the sum.", R`\(C_{eq}=\frac{6\cdot3}{6+3}=2\) F.`],
        ["Total charge.", R`\(Q=C_{eq}V=2\cdot10=20\) C. In series, the 6 F and the 3 F pair both hold this 20 C.`],
        ["Voltage on the 6 F.", R`\(\frac{Q}{C}=\frac{20}{6}\approx3.33\) V. The pair gets \(\frac{20}{3}\approx6.67\) V, and \(3.33+6.67=10\). ✓`],
        ["Energy.", R`\(W=\tfrac12C_{eq}V^2=\tfrac12\cdot2\cdot100=100\) J.`]
      ], a: R`\(C_{eq}=2\) F, \(W=100\) J, 3.33 V on the 6 F.` }
  ],
  traps: [
    R`Capacitors combine the opposite way to resistors. Writing \(6+3\) for capacitors in series is the classic slip.`,
    R`A constant voltage across a capacitor gives \(i=0\), however large the voltage. Only change pushes current.`,
    R`mF and mH are \(10^{-3}\), μF is \(10^{-6}\). Convert before squaring.`
  ]
},

dcss: {
  words: [
    ["Steady state", R`The circuit after DC sources have been on "a long time": nothing is changing any more.`],
    ["Open circuit", R`A gap: no current can flow. A capacitor in DC steady state acts like one.`],
    ["Short circuit", R`A plain wire: no voltage across it. An inductor in DC steady state acts like one.`],
    [R`\(0^-\) and \(0^+\)`, R`The instant just before and just after a switch moves at \(t=0\).`]
  ],
  method: [
    R`Redraw the circuit: every capacitor becomes a gap, every inductor becomes a wire.`,
    R`Solve the resistor circuit that is left (dividers, KVL, nodal).`,
    R`The capacitor voltage is the voltage across its gap. The inductor current is the current in its wire.`,
    R`If asked, energies: \(\tfrac12Cv_C^2\) and \(\tfrac12Li_L^2\).`,
    R`For a switch problem these are the \(0^-\) values, and \(v_C\) and \(i_L\) carry over to \(0^+\) unchanged.`
  ],
  ex: [
    { t: "One of each",
      q: R`A 12 V source, a 4 Ω resistor and a 2 H inductor are in series, ending at node A. From A to ground there is an 8 Ω resistor with a 0.5 F capacitor in parallel. Find \(i_L\), \(v_C\) and both energies in steady state.`,
      steps: [
        ["Redraw.", R`The inductor becomes a wire; the capacitor becomes a gap. What's left: 12 V, 4 Ω, 8 Ω in one loop.`],
        ["Loop current.", R`\(i_L=\frac{12}{4+8}=1\) A. It flows through the inductor's wire.`],
        ["Capacitor voltage.", R`The gap is across the 8 Ω: \(v_C=1\cdot8=8\) V.`],
        ["Energies.", R`\(W_L=\tfrac12(2)(1)^2=1\) J and \(W_C=\tfrac12(0.5)(8)^2=16\) J.`]
      ], a: R`\(i_L=1\) A, \(v_C=8\) V, \(W_L=1\) J, \(W_C=16\) J.` },
    { t: "Exam shape: a resistor in series with the capacitor",
      q: R`A 20 V source, then 5 Ω, to node A. From A to ground: a 15 Ω resistor, and separately a 10 Ω resistor in series with a capacitor. Find \(v_C\) in steady state.`,
      steps: [
        ["Redraw.", R`The capacitor is a gap, so the 10 Ω branch carries <b>no current</b>.`],
        ["Solve what's left.", R`Only 5 Ω and 15 Ω carry current: \(V_A=20\cdot\frac{15}{20}=15\) V.`],
        ["Voltage across the 10 Ω.", R`No current, so \(0\cdot10=0\) V.`],
        ["KVL down the capacitor branch.", R`\(V_A=0+v_C\), so \(v_C=15\) V.`]
      ], a: R`\(v_C=15\) V. The series 10 Ω drops nothing.` }
  ],
  traps: [
    R`A resistor in series with an open capacitor carries no current, so it has no voltage.`,
    R`A resistor in parallel with a shorted inductor carries no current either: the wire takes it all.`,
    R`Steady-state values are the start and end points of a transient, not its middle.`
  ]
},

first: {
  words: [
    ["Transient", R`The short time right after a switch moves, while voltages and currents travel to their new values.`],
    [R`\(x(0^+)\)`, R`The starting value, right after the switch.`],
    [R`\(x(\infty)\)`, R`The final value, once the new circuit has settled into steady state.`],
    [R`Time constant \(\tau\)`, R`How fast things settle, in seconds. After one \(\tau\) the change is 63% done; after \(5\tau\) it is practically finished.`],
    [R`\(R_{th}\) seen by C or L`, R`The resistance between the capacitor's (or inductor's) two terminals, with the element removed and independent sources off.`],
    [R`\(u(t)\)`, R`The unit step: 0 before \(t=0\), 1 after. It models a switch.`]
  ],
  method: [
    R`<b>Before the switch</b> (\(t\lt 0\)): DC analysis with C open and L short. Get \(v_C(0^-)\) or \(i_L(0^-)\).`,
    R`<b>Start value:</b> \(v_C(0^+)=v_C(0^-)\), \(i_L(0^+)=i_L(0^-)\). (Other quantities can jump; find them from the \(t=0^+\) circuit.)`,
    R`<b>Final value:</b> DC analysis of the circuit after the switch.`,
    R`<b>\(\tau\):</b> find \(R_{th}\) seen by the element in the after-switch circuit. \(\tau=R_{th}C\) or \(\tau=L/R_{th}\). Dependent source? Use a test source.`,
    R`Write \(x(t)=x(\infty)+[x(0^+)-x(\infty)]e^{-t/\tau}\) and check it at \(t=0\) and \(t\to\infty\).`
  ],
  ex: [
    { t: "Charging a capacitor",
      q: R`At \(t=0\) a switch connects a 10 V source through 2 kΩ to an uncharged 5 μF capacitor. Find \(v_C(t)\) and its value at \(t=10\) ms.`,
      steps: [
        ["Start value.", R`Uncharged, and capacitor voltage can't jump: \(v_C(0^+)=0\).`],
        ["Final value.", R`Long after, the capacitor is open, no current flows, so no drop on the resistor: \(v_C(\infty)=10\) V.`],
        ["Time constant.", R`\(\tau=RC=2000\cdot5\times10^{-6}=0.01\) s.`],
        ["Assemble.", R`\(v_C=10+(0-10)e^{-t/0.01}=10-10e^{-100t}\) V.`],
        [R`At \(t=10\) ms (one \(\tau\)).`, R`\(10(1-e^{-1})\approx6.32\) V: 63% of the way.`]
      ], a: R`\(v_C(t)=10-10e^{-100t}\) V; \(v_C(10\text{ ms})\approx6.32\) V.` },
    { t: "Exam shape: an inductor dumps into a resistor",
      q: R`For \(t\lt0\), a 12 V source in series with 2 Ω feeds a 2 H inductor, and a 4 Ω resistor sits in parallel with the inductor. At \(t=0\) a switch disconnects the source and its 2 Ω. Find \(i_L(t)\) and the 4 Ω voltage at \(t=0^+\).`,
      steps: [
        ["Before: DC steady state.", R`The inductor is a wire. It shorts out the 4 Ω (which carries nothing), so \(i_L(0^-)=\frac{12}{2}=6\) A.`],
        ["Start value.", R`Inductor current can't jump: \(i_L(0^+)=6\) A.`],
        ["After: what does the inductor see?", R`Only the 4 Ω. So \(R_{th}=4\ \Omega\) and \(\tau=\frac LR=\frac24=0.5\) s.`],
        ["Final value.", R`No source left, so everything dies out: \(i_L(\infty)=0\).`],
        ["Assemble.", R`\(i_L=0+(6-0)e^{-t/0.5}=6e^{-2t}\) A.`],
        [R`The resistor at \(0^+\).`, R`The 6 A has nowhere to go but the 4 Ω: \(|v|=6\cdot4=24\) V. It jumped from 0 V. Resistor voltages can jump; \(i_L\) can't.`]
      ], a: R`\(i_L(t)=6e^{-2t}\) A for \(t>0\); the 4 Ω has 24 V across it at \(t=0^+\).` }
  ],
  traps: [
    R`\(\tau\) comes from the circuit <b>after</b> the switch, seen from the C or L terminals.`,
    R`\(\tau=L/R\), not \(LR\). Check units: H/Ω = s.`,
    R`Only \(v_C\) and \(i_L\) are continuous. Don't carry a resistor current across the switch.`
  ]
},

phasor: {
  words: [
    [R`Amplitude \(V_m\)`, R`The peak value of the sine, always written as a positive number.`],
    [R`Angular frequency \(\omega\)`, R`In rad/s. \(f=\frac{\omega}{2\pi}\) in Hz (cycles per second), and the period is \(T=1/f\).`],
    [R`Phase \(\phi\)`, R`How far the wave is shifted, in degrees. Positive = leads (peaks earlier).`],
    ["Phasor", R`A complex number \(V_m\angle\phi\) that stores the amplitude and phase. The frequency is left out because it's the same everywhere.`],
    [R`\(j\)`, R`The imaginary unit, \(j^2=-1\). (Engineers use \(j\) because \(i\) means current.)`],
    ["Polar / rectangular", R`Two ways to write a complex number: \(r\angle\theta\) (length and angle) or \(a+jb\) (across and up).`]
  ],
  method: [
    R`Make it a cosine: \(\sin x=\cos(x-90^\circ)\).`,
    R`Make the amplitude positive: a minus sign in front means add (or subtract) 180°.`,
    R`Read off \(V_m\angle\phi\).`,
    R`To add phasors, convert to rectangular, add the parts, and convert back. To multiply or divide, use polar.`,
    R`Polar from rectangular: \(r=\sqrt{a^2+b^2}\), \(\theta=\tan^{-1}(b/a)\), plus 180° if \(a\lt0\).`,
    R`Back to time: \(V_m\angle\phi\to V_m\cos(\omega t+\phi)\).`
  ],
  ex: [
    { t: "A negative sine",
      q: R`Write \(v(t)=-8\sin(500t+20^\circ)\) V as a phasor, and find \(f\).`,
      steps: [
        ["Sine to cosine: subtract 90°.", R`\(-8\cos(500t+20^\circ-90^\circ)=-8\cos(500t-70^\circ)\).`],
        ["Remove the minus: add 180°.", R`\(8\cos(500t-70^\circ+180^\circ)=8\cos(500t+110^\circ)\).`],
        ["Read the phasor.", R`\(\tilde V=8\angle110^\circ\) V.`],
        ["Frequency.", R`\(f=\frac{500}{2\pi}\approx79.6\) Hz.`]
      ], a: R`\(8\angle110^\circ\) V, \(f\approx79.6\) Hz.` },
    { t: "Exam shape: add two sinusoids",
      q: R`Find \(v(t)=3\cos(\omega t)+4\cos(\omega t+90^\circ)\) as one cosine. Then do the same for \(-3\cos(\omega t)+4\cos(\omega t+90^\circ)\).`,
      steps: [
        ["Phasors.", R`\(3\angle0^\circ=3\) and \(4\angle90^\circ=j4\).`],
        ["Add in rectangular.", R`\(3+j4\).`],
        ["Convert to polar.", R`\(r=\sqrt{9+16}=5\), \(\theta=\tan^{-1}(4/3)=53.13^\circ\). So \(v=5\cos(\omega t+53.13^\circ)\).`],
        ["Second sum.", R`\(-3+j4\): the same length 5, but now \(a\lt0\).`],
        ["Fix the angle.", R`The calculator gives \(\tan^{-1}(4/(-3))=-53.13^\circ\), which points into the wrong quadrant. Add 180°: \(126.87^\circ\).`]
      ], a: R`\(5\cos(\omega t+53.13^\circ)\) and \(5\cos(\omega t+126.87^\circ)\).` }
  ],
  traps: [
    R`This course references phasors to <b>cosine</b>. A sine must lose 90° first.`,
    R`\(\tan^{-1}\) only returns angles between −90° and 90°. Check which quadrant \(a+jb\) is in.`,
    R`Never add magnitudes of phasors with different angles: \(3\angle0^\circ+4\angle90^\circ\) is 5, not 7.`
  ]
},

imp: {
  words: [
    [R`Impedance \(Z\)`, R`The AC version of resistance, in ohms, allowed to be complex: \(\tilde V=Z\tilde I\).`],
    [R`Reactance \(X\)`, R`The imaginary part of \(Z\). Positive for an inductor, negative for a capacitor.`],
    [R`Admittance \(Y\)`, R`\(Y=1/Z\), in siemens. Parallel admittances add, just as series impedances do.`],
    ["Leads / lags", R`If the current's angle is bigger than the voltage's, current leads (capacitive). Smaller: current lags (inductive).`]
  ],
  method: [
    R`Turn every source into a phasor (cosine reference).`,
    R`Replace each element: \(Z_R=R\), \(Z_L=j\omega L\), \(Z_C=\frac{1}{j\omega C}=-\frac{j}{\omega C}\).`,
    R`Solve with any DC method (dividers, KVL, nodal, mesh, Thévenin) using complex arithmetic.`,
    R`Divide complex numbers by multiplying top and bottom by the conjugate of the bottom, or in polar form.`,
    R`Convert the answer back to time: \(I_m\angle\theta\to I_m\cos(\omega t+\theta)\).`
  ],
  ex: [
    { t: "A series RL circuit",
      q: R`\(v(t)=10\cos(100t)\) V drives a 3 Ω resistor in series with a 40 mH inductor. Find \(i(t)\).`,
      steps: [
        ["Phasor of the source.", R`\(\tilde V=10\angle0^\circ\).`],
        ["Inductor impedance.", R`\(Z_L=j\omega L=j(100)(0.04)=j4\ \Omega\).`],
        ["Total impedance.", R`\(Z=3+j4=5\angle53.13^\circ\ \Omega\).`],
        ["Ohm's law in polar: divide magnitudes, subtract angles.", R`\(\tilde I=\frac{10\angle0^\circ}{5\angle53.13^\circ}=2\angle-53.13^\circ\) A.`],
        ["Back to time.", R`\(i(t)=2\cos(100t-53.13^\circ)\) A. It lags the voltage, as expected for an inductor.`]
      ], a: R`\(i(t)=2\cos(100t-53.13^\circ)\) A.` },
    { t: "Exam shape: parallel, then a divider",
      q: R`A 10 Ω resistor is in parallel with a capacitor whose impedance is \(-j10\ \Omega\). That pair is in series with a 5 Ω resistor and a source \(20\angle0^\circ\) V. Find the voltage across the parallel pair.`,
      steps: [
        ["Parallel: product over sum.", R`\(Z_p=\frac{10(-j10)}{10-j10}=\frac{-j100}{10-j10}\).`],
        [R`Multiply top and bottom by the conjugate \(10+j10\).`, R`Top: \(-j100(10+j10)=1000-j1000\). Bottom: \(10^2+10^2=200\). So \(Z_p=5-j5\ \Omega\).`],
        ["Voltage divider.", R`\(\tilde V_p=20\cdot\frac{5-j5}{5+(5-j5)}=20\cdot\frac{5-j5}{10-j5}\).`],
        ["Divide.", R`\(\frac{(5-j5)(10+j5)}{10^2+5^2}=\frac{75-j25}{125}=0.6-j0.2\).`],
        ["Multiply and convert.", R`\(20(0.6-j0.2)=12-j4\). Magnitude \(\sqrt{160}\approx12.65\), angle \(\tan^{-1}(-4/12)=-18.43^\circ\).`]
      ], a: R`\(\tilde V_p=12-j4\approx12.65\angle-18.43^\circ\) V.` }
  ],
  traps: [
    R`\(\frac{1}{j}=-j\). So a capacitor's impedance has a <b>minus</b> sign.`,
    R`After adding admittances, flip back to get \(Z\).`,
    R`Different frequencies (or DC plus AC): solve each separately and add in the time domain, never as phasors.`
  ]
},

power: {
  words: [
    [R`Average power \(P\)`, R`The power delivered on average over a cycle, in W. This is what heats a resistor.`],
    ["RMS", R`"Root mean square": the DC value that would deliver the same average power. For a sine, \(X_{rms}=X_m/\sqrt2\).`],
    ["Power factor", R`\(\cos(\theta_v-\theta_i)\): the fraction of \(V\cdot I\) that becomes average power.`],
    [R`Reactive power \(Q\)`, R`Energy that swaps back and forth between the source and the L or C each cycle, in VAR. It averages to 0.`],
    [R`Apparent power \(|S|\)`, R`\(V_{rms}I_{rms}\), in VA. \(S=P+jQ\).`]
  ],
  method: [
    R`Get the voltage and current phasors of the element (peak values).`,
    R`\(P=\tfrac12V_mI_m\cos(\theta_v-\theta_i)\). With RMS values, drop the \(\tfrac12\).`,
    R`For a resistor alone: \(P=\tfrac12I_m^2R=\frac{V_m^2}{2R}\). Inductors and capacitors: \(P=0\).`,
    R`RMS of a piecewise wave: square each level, multiply by how long it lasts, add, divide by the period, take the square root.`
  ],
  ex: [
    { t: "Power from v and i",
      q: R`An element has \(v=100\cos(\omega t+30^\circ)\) V and \(i=4\cos(\omega t-30^\circ)\) A. Find \(P\), the power factor and \(Q\).`,
      steps: [
        ["Phase difference.", R`\(\theta_v-\theta_i=30^\circ-(-30^\circ)=60^\circ\).`],
        ["Average power.", R`\(P=\tfrac12(100)(4)\cos60^\circ=200\cdot0.5=100\) W.`],
        ["Power factor.", R`\(\cos60^\circ=0.5\), lagging (the current's angle is smaller, so it lags: inductive load).`],
        ["Reactive power.", R`\(Q=\tfrac12(100)(4)\sin60^\circ\approx173.2\) VAR.`]
      ], a: R`\(P=100\) W, pf = 0.5 lagging, \(Q\approx173.2\) VAR.` },
    { t: "Exam shape: who absorbs the power?",
      q: R`\(\tilde I=2\angle-53.13^\circ\) A (peak) flows through 3 Ω in series with \(j4\ \Omega\), driven by \(10\angle0^\circ\) V. Find the power absorbed by each element, and check with the source.`,
      steps: [
        ["Resistor.", R`\(P_R=\tfrac12|I|^2R=\tfrac12(4)(3)=6\) W.`],
        ["Inductor.", R`An ideal inductor absorbs 0 W on average.`],
        ["Source delivers.", R`\(\tfrac12(10)(2)\cos(0^\circ-(-53.13^\circ))=10\cdot0.6=6\) W. ✓ It matches.`],
        ["Same thing in RMS.", R`\(I_{rms}=2/\sqrt2=\sqrt2\) A, \(P=I_{rms}^2R=2\cdot3=6\) W, no \(\tfrac12\).`]
      ], a: R`Resistor 6 W, inductor 0 W, source supplies 6 W.` },
    { t: "RMS of a piecewise wave",
      q: R`A voltage is 6 V for 1 s, then 0 V for 2 s, repeating. Find its RMS value.`,
      steps: [
        ["Square each level, times its duration.", R`\(6^2\cdot1+0^2\cdot2=36\).`],
        ["Divide by the period.", R`Period \(=3\) s: \(36/3=12\).`],
        ["Square root.", R`\(\sqrt{12}\approx3.46\) V. (Not the average, which is 2 V.)`]
      ], a: R`\(V_{rms}=\sqrt{12}\approx3.46\) V.` }
  ],
  traps: [
    R`Using \(|Z|\) instead of \(R\) in \(\tfrac12|I|^2R\). Only the resistance absorbs power.`,
    R`Keeping the \(\tfrac12\) with RMS values (or dropping it with peak values).`,
    R`RMS squares first, then averages. Averaging first gives the wrong answer for any wave that changes sign.`
  ]
},

resonance: {
  words: [
    ["Resonance", R`The frequency where the inductor's and capacitor's reactances are equal and cancel.`],
    [R`\(\omega_0\)`, R`Resonant angular frequency, \(\frac1{\sqrt{LC}}\) rad/s. In Hz, \(f_0=\omega_0/2\pi\).`],
    [R`\(|Z(\omega)|\)`, R`The size of the impedance as the frequency changes.`],
    ["Frequency response", R`How an output (current, voltage ratio) changes as the frequency is swept.`]
  ],
  method: [
    R`Compute \(\omega_0=1/\sqrt{LC}\). Watch the units (mH, μF).`,
    R`Series RLC: \(|Z|\) is smallest (\(=R\)) at \(\omega_0\), so the current is largest there.`,
    R`Parallel RLC: \(|Z|\) is largest (\(=R\)) at \(\omega_0\), so the source current is smallest there.`,
    R`At any other \(\omega\), write \(X=\omega L-\frac1{\omega C}\) and use \(|Z|=\sqrt{R^2+X^2}\) (series).`,
    R`To sketch: check \(\omega\to0\) (C open, L short), \(\omega\to\infty\) (L open, C short), and \(\omega_0\).`
  ],
  ex: [
    { t: "Series RLC at and off resonance",
      q: R`\(R=10\ \Omega\), \(L=0.1\) H, \(C=10\ \mu\)F in series with a 20 V (peak) source. Find \(\omega_0\), the current and power at \(\omega_0\), and the current at \(\omega=500\) rad/s.`,
      steps: [
        ["Resonant frequency.", R`\(LC=0.1\cdot10^{-5}=10^{-6}\), so \(\omega_0=\frac1{10^{-3}}=1000\) rad/s (\(f_0\approx159\) Hz).`],
        [R`At \(\omega_0\) the reactances cancel.`, R`\(Z=R=10\ \Omega\), so \(|I|=\frac{20}{10}=2\) A, the largest possible.`],
        ["Power at resonance.", R`\(P=\tfrac12(2)^2(10)=20\) W.`],
        [R`At \(\omega=500\): reactances.`, R`\(\omega L=50\ \Omega\), \(\frac1{\omega C}=\frac{1}{500\cdot10^{-5}}=200\ \Omega\). Net \(X=50-200=-150\ \Omega\).`],
        ["Current.", R`\(|Z|=\sqrt{10^2+150^2}\approx150.3\ \Omega\), \(|I|=\frac{20}{150.3}\approx0.133\) A. Far from resonance, far less current.`]
      ], a: R`\(\omega_0=1000\) rad/s; 2 A and 20 W there; about 0.133 A at 500 rad/s.` },
    { t: "Exam shape: choose L for maximum power",
      q: R`A source at \(\omega=500\) rad/s drives a resistor in series with a 20 μF capacitor and an adjustable inductor. Which \(L\) makes the resistor's power largest?`,
      steps: [
        ["Idea.", R`The resistor's power is largest when the current is largest, which is when \(|Z|\) is smallest, which is resonance at this \(\omega\).`],
        ["Capacitor reactance.", R`\(\frac1{\omega C}=\frac1{500\cdot20\times10^{-6}}=100\ \Omega\).`],
        ["Cancel it.", R`\(\omega L=100\Rightarrow L=\frac{100}{500}=0.2\) H.`],
        ["Check.", R`\(\frac1{\sqrt{LC}}=\frac1{\sqrt{0.2\cdot2\times10^{-5}}}=\frac1{\sqrt{4\times10^{-6}}}=500\). ✓`]
      ], a: R`\(L=0.2\) H.` }
  ],
  traps: [
    R`\(\omega_0\) is in rad/s; divide by \(2\pi\) only if the question asks for Hz.`,
    R`Series resonance gives a minimum \(|Z|\); parallel resonance gives a maximum.`,
    R`It's \(\sqrt{LC}\) under a 1, not \(\sqrt{L/C}\) or \(1/(LC)\).`
  ]
},

xfmr: {
  words: [
    ["Primary / secondary", R`The coil connected to the source / the coil connected to the load.`],
    [R`Turns ratio \(1:n\)`, R`\(n=N_2/N_1\): secondary turns over primary turns. \(n>1\) steps the voltage up.`],
    [R`Mutual inductance \(M\)`, R`How strongly one coil's changing current induces voltage in the other, in henries.`],
    [R`Coupling coefficient \(k\)`, R`\(M/\sqrt{L_1L_2}\), from 0 (no coupling) to 1 (perfect).`],
    ["Dots", R`Marks showing which ends of the two coils rise in voltage together. They set the signs.`],
    ["Reflected impedance", R`What a secondary-side load looks like from the primary: \(Z_L/n^2\).`]
  ],
  method: [
    R`Read \(n=N_2/N_1\) from the ratio \(1:n\).`,
    R`Reflect the load to the primary: \(Z_{in}=Z_L/n^2\). Now the primary side is a one-loop circuit.`,
    R`Solve for \(\tilde I_1\) and \(\tilde V_1\).`,
    R`Cross over: \(\tilde V_2=n\tilde V_1\), \(\tilde I_2=\tilde I_1/n\) (signs as set by the dots).`,
    R`Check: power in = power out.`,
    R`Coupled coils (not ideal): \(\tilde V_1=j\omega L_1\tilde I_1\pm j\omega M\tilde I_2\). Plus when both currents enter dotted ends.`
  ],
  ex: [
    { t: "Ideal transformer, start to finish",
      q: R`A \(10\angle0^\circ\) V (peak) source with a 2 Ω internal resistance drives the primary of a 1:4 ideal transformer. The secondary has a 32 Ω load. Find \(\tilde I_1\), \(\tilde V_2\), \(\tilde I_2\) and the load power.`,
      steps: [
        ["Turns ratio.", R`\(n=4\), so \(n^2=16\).`],
        ["Reflect the load.", R`\(\frac{32}{16}=2\ \Omega\) as seen from the primary.`],
        ["Primary loop.", R`\(\tilde I_1=\frac{10}{2+2}=2.5\) A, and \(\tilde V_1=2.5\cdot2=5\) V.`],
        ["Cross over.", R`\(\tilde V_2=4\cdot5=20\) V and \(\tilde I_2=\frac{2.5}{4}=0.625\) A.`],
        ["Power check.", R`In: \(\tfrac12(5)(2.5)=6.25\) W. Out: \(\frac{20^2}{2\cdot32}=6.25\) W. ✓ (Also, the reflected 2 Ω equals the source's 2 Ω, so this ratio gives maximum power.)`]
      ], a: R`\(\tilde I_1=2.5\) A, \(\tilde V_2=20\) V, \(\tilde I_2=0.625\) A, \(P_L=6.25\) W.` },
    { t: "Exam shape: coupled coils and the dot rule",
      q: R`\(L_1=2\) H, \(L_2=8\) H, \(k=0.75\), \(\omega=10\) rad/s. \(\tilde I_1=1\angle0^\circ\) A and \(\tilde I_2=0.5\angle0^\circ\) A both enter the dotted ends. Find \(M\) and \(\tilde V_1\). What changes if \(\tilde I_2\) leaves its dot instead?`,
      steps: [
        ["Mutual inductance.", R`\(M=k\sqrt{L_1L_2}=0.75\sqrt{16}=3\) H.`],
        ["Both currents enter dots: plus sign.", R`\(\tilde V_1=j\omega L_1\tilde I_1+j\omega M\tilde I_2\).`],
        ["Plug in.", R`\(j(10)(2)(1)+j(10)(3)(0.5)=j20+j15=j35\) V.`],
        [R`If \(\tilde I_2\) leaves its dot: minus sign.`, R`\(j20-j15=j5\) V.`]
      ], a: R`\(M=3\) H; \(\tilde V_1=j35\) V (or \(j5\) V if \(\tilde I_2\) leaves the dot).` }
  ],
  traps: [
    R`Primary to secondary: divide impedance by \(n^2\) going toward the primary, multiply going toward the secondary. Draw an arrow before you do it.`,
    R`Voltage scales by \(n\), current by \(1/n\). They go opposite ways, so power stays the same.`,
    R`Moving one dot flips the sign of the mutual term (and of the ideal-transformer relations).`
  ]
},

semi: {
  words: [
    [R`Electron \(n\)`, R`A free negative carrier in the conduction band. \(n\) is how many per cm³.`],
    [R`Hole \(p\)`, R`A missing electron in the valence band. It moves like a positive charge. \(p\) is how many per cm³.`],
    [R`\(n_i\)`, R`The intrinsic concentration: electrons (and holes) per cm³ in pure silicon, about \(10^{10}\) at room temperature.`],
    [R`Donor \(N_D\) / acceptor \(N_A\)`, R`Dopant atoms per cm³. Donors (group V, like phosphorus) give electrons; acceptors (group III, like boron) create holes.`],
    ["Majority / minority", R`The carrier there is more of / less of. In n-type, electrons are the majority.`],
    ["Depletion region", R`The strip at a pn junction emptied of free carriers, leaving fixed charged ions. \(x_p\) is its length on the p side, \(x_n\) on the n side, \(W=x_p+x_n\) the total.`],
    [R`\(V_T=kT/q\)`, R`The thermal voltage, about 0.026 V at room temperature (300 K).`],
    [R`\(\varepsilon\)`, R`Permittivity of silicon: \(\varepsilon=\varepsilon_r\varepsilon_0=11.7\times8.854\times10^{-14}=1.036\times10^{-12}\) F/cm. Work in cm, then convert: 1 cm = \(10^4\) µm.`]
  ],
  method: [
    R`Decide the type: donors → n-type, acceptors → p-type.`,
    R`Majority carrier ≈ the doping (\(n\approx N_D\) or \(p\approx N_A\)).`,
    R`Minority carrier from the mass action law \(np=n_i^2\): minority = \(n_i^2/\text{majority}\).`,
    R`pn junction, built-in voltage: \(V_{bi}=V_T\ln\frac{N_AN_D}{n_i^2}\) (natural log, \(V_T\approx0.026\) V).`,
    R`Total depletion width: \(W=\sqrt{\frac{2\varepsilon}{q}\left(\frac1{N_A}+\frac1{N_D}\right)V_{bi}}\), with \(q=1.6\times10^{-19}\) C and everything in cm.`,
    R`Split it with the charge balance \(N_Ax_p=N_Dx_n\): \(x_n=W\frac{N_A}{N_A+N_D}\) and \(x_p=W\frac{N_D}{N_A+N_D}\). The lightly doped side gets the wider part.`,
    R`Charge on each side (area \(A\)): \(Q=qN_Dx_nA=qN_Ax_pA\), \(+Q\) on the n side and \(-Q\) on the p side. Peak field at the boundary: \(|E_{max}|=\frac{qN_Dx_n}{\varepsilon}=\frac{2V_{bi}}{W}\).`,
    R`With a voltage \(V_A\) applied (+ on the p side), use \(V_{bi}-V_A\) in place of \(V_{bi}\) in \(W\): forward bias shrinks the strip, reverse bias widens it.`
  ],
  ex: [
    { t: "Carrier densities",
      q: R`Silicon is doped with phosphorus at \(N_D=5\times10^{15}\) cm⁻³; \(n_i=10^{10}\) cm⁻³. Find the type, \(n\) and \(p\).`,
      steps: [
        ["Phosphorus is group V: a donor.", R`So the silicon is n-type.`],
        ["Majority.", R`\(n\approx N_D=5\times10^{15}\) cm⁻³.`],
        [R`Minority from \(np=n_i^2\).`, R`\(p=\frac{(10^{10})^2}{5\times10^{15}}=\frac{10^{20}}{5\times10^{15}}=2\times10^4\) cm⁻³.`]
      ], a: R`n-type; \(n=5\times10^{15}\), \(p=2\times10^4\) cm⁻³.` },
    { t: "Exam shape: a pn junction",
      q: R`A junction has \(N_A=10^{17}\) and \(N_D=10^{15}\) cm⁻³, \(n_i=10^{10}\) cm⁻³, and a total depletion width of 1.01 μm. Find \(x_n\), \(x_p\) and \(V_{bi}\).`,
      steps: [
        ["Charge balance.", R`\(N_Ax_p=N_Dx_n\Rightarrow x_p=\frac{N_D}{N_A}x_n=0.01\,x_n\).`],
        ["Use the total.", R`\(x_n+0.01x_n=1.01\) μm, so \(x_n=1\) μm and \(x_p=0.01\) μm. The light n side holds almost all of it.`],
        ["Built-in voltage.", R`\(\frac{N_AN_D}{n_i^2}=\frac{10^{32}}{10^{20}}=10^{12}\), \(\ln10^{12}\approx27.63\).`],
        ["Multiply.", R`\(V_{bi}=0.026\cdot27.63\approx0.72\) V.`]
      ], a: R`\(x_n=1\) μm, \(x_p=0.01\) μm, \(V_{bi}\approx0.72\) V.` },
    { t: "Width, split and field from the doping alone",
      q: R`Silicon at 300 K with \(N_A=5\times10^{14}\) and \(N_D=10^{15}\) cm⁻³, \(n_i=10^{10}\) cm⁻³ (textbook Exercise 11.8). Find \(V_{bi}\), \(W\), \(x_n\), \(x_p\) and \(|E_{max}|\).`,
      steps: [
        ["Built-in voltage.", R`\(\frac{N_AN_D}{n_i^2}=\frac{5\times10^{29}}{10^{20}}=5\times10^9\), \(\ln(5\times10^9)=22.33\), so \(V_{bi}=0.026\cdot22.33=0.58\) V.`],
        ["The doping term.", R`\(\frac1{N_A}+\frac1{N_D}=2\times10^{-15}+1\times10^{-15}=3\times10^{-15}\) cm³.`],
        ["The constant.", R`\(\frac{2\varepsilon}{q}=\frac{2(1.036\times10^{-12})}{1.6\times10^{-19}}=1.295\times10^7\).`],
        ["Total width.", R`\(W=\sqrt{1.295\times10^7\cdot3\times10^{-15}\cdot0.58}=\sqrt{2.25\times10^{-8}}=1.5\times10^{-4}\) cm \(=1.5\) µm.`],
        ["Split it.", R`\(N_A+N_D=1.5\times10^{15}\). \(x_n=1.5\cdot\frac{5\times10^{14}}{1.5\times10^{15}}=0.5\) µm and \(x_p=1.5\cdot\frac{10^{15}}{1.5\times10^{15}}=1.0\) µm. Check: \(N_Ax_p=5\times10^{14}\cdot1.0=N_Dx_n=10^{15}\cdot0.5\). ✓ The lighter p side is wider.`],
        ["Peak field.", R`\(|E_{max}|=\frac{2V_{bi}}{W}=\frac{2(0.58)}{1.5\times10^{-4}}\approx7.7\times10^3\) V/cm.`]
      ], a: R`\(V_{bi}=0.58\) V, \(W=1.5\) µm, \(x_n=0.5\) µm, \(x_p=1.0\) µm, \(|E_{max}|\approx7.7\) kV/cm.` }
  ],
  traps: [
    R`The minority density is \(n_i^2\) divided by the majority, not \(n_i\) divided by it.`,
    R`The wider depletion region is on the <b>lightly</b> doped side.`,
    R`\(V_{bi}\) uses the natural log (ln), not log₁₀.`,
    R`Units: doping is per cm³, so put \(\varepsilon\) in F/cm and get \(W\) in cm. Multiply by \(10^4\) for µm.`,
    R`Change one doping by a factor \(m\) and \(V_{bi}\) moves by \(V_T\ln m\); you do not need \(n_i\) (COP 11.2).`
  ]
},

diode: {
  words: [
    ["Anode / cathode", R`The triangle side / the bar side. Current can flow from anode to cathode only.`],
    ["ON (forward biased)", R`Conducting: ideal model = a wire (0 V); constant-drop model = a 0.7 V source.`],
    ["OFF (reverse biased)", R`Not conducting: a gap, \(I_D=0\).`],
    [R`\(V_D\), \(I_D\)`, R`Diode voltage (anode minus cathode) and current (anode to cathode).`]
  ],
  method: [
    R`Guess a state for each diode (a good guess: on if a source pushes current in its forward direction).`,
    R`Replace: ON → wire (or 0.7 V); OFF → gap.`,
    R`Solve the circuit.`,
    R`Check every diode: ON needs \(I_D>0\); OFF needs \(V_D\lt 0\) (or \(\lt0.7\) V in the constant-drop model).`,
    R`If any check fails, flip that diode's guess and solve again.`
  ],
  ex: [
    { t: "One diode, two models",
      q: R`A 5 V source, a 1 kΩ resistor and a diode pointing forward, in one loop. Find the current with the ideal model and with the 0.7 V model.`,
      steps: [
        ["Guess.", R`The source pushes current in the diode's forward direction, so guess ON.`],
        ["Ideal model: the diode is a wire.", R`\(I=\frac{5}{1\text{ k}}=5\) mA.`],
        ["Constant-drop: the diode is 0.7 V.", R`KVL: \(5=1000I+0.7\Rightarrow I=4.3\) mA.`],
        ["Check.", R`Both currents are positive, so ON was right.`]
      ], a: R`5 mA (ideal), 4.3 mA (0.7 V model).` },
    { t: "Exam shape: which diode wins?",
      q: R`Two ideal diodes have their anodes at 5 V and 2 V sources and their cathodes tied at node out, with 1 kΩ from out to ground. Find \(V_{out}\) and each diode's state.`,
      steps: [
        ["Try both ON.", R`Then out would be wired to 5 V and to 2 V at once. Impossible, so at least one is off.`],
        ["Guess D1 (5 V) ON, D2 OFF.", R`Out is wired to 5 V: \(V_{out}=5\) V.`],
        ["Check D1.", R`\(I_{D1}=\frac{5}{1\text k}=5\) mA \(>0\). ✓`],
        ["Check D2.", R`\(V_{D2}=2-5=-3\) V \(\lt0\), reverse biased. ✓`],
        ["Name the pattern.", R`Anodes at the inputs with the resistor pulling down: the output follows the highest input. That's an OR gate.`]
      ], a: R`\(V_{out}=5\) V; D1 on (5 mA), D2 off (−3 V).` }
  ],
  traps: [
    R`Always do the check. A wrong guess still gives numbers, just impossible ones (like a negative current through an ON diode).`,
    R`Read which model the question wants: ideal (0 V) or constant drop (0.7 V).`,
    R`Current flows anode → cathode. Draw the arrow on the triangle before you start.`
  ]
},

mosfet: {
  words: [
    ["Gate, drain, source", R`The three terminals. The gate voltage controls current flowing from drain to source.`],
    [R`\(V_{GS}\), \(V_{DS}\)`, R`Gate-to-source and drain-to-source voltages.`],
    [R`Threshold \(V_T\)`, R`The \(V_{GS}\) needed to turn the transistor on.`],
    [R`\(k\)`, R`The transconductance parameter, in mA/V². With k in mA/V², resistances in kΩ and voltages in V, currents come out in mA.`],
    [R`Overdrive \(V_{GS}-V_T\)`, R`How far past the threshold you are. It sets the saturation current and the triode/saturation boundary.`],
    ["Cutoff / triode / saturation", R`Off / acting like a resistor / acting like a current source (the amplifier region).`]
  ],
  method: [
    R`Find \(V_{GS}\). If \(V_{GS}\lt V_T\): cutoff, \(I_D=0\), done.`,
    R`Guess saturation: \(I_D=\frac k2(V_{GS}-V_T)^2\).`,
    R`Find \(V_{DS}\) from KVL around the drain (e.g. \(V_{DS}=V_{DD}-I_DR_D\)).`,
    R`Check \(V_{DS}\ge V_{GS}-V_T\). If true, done.`,
    R`If false, use triode: \(I_D=k\left[(V_{GS}-V_T)V_{DS}-\tfrac12V_{DS}^2\right]\) together with the KVL. Solve the quadratic and keep the root with \(V_{DS}\le V_{GS}-V_T\).`
  ],
  ex: [
    { t: "Saturation holds",
      q: R`\(k=1\) mA/V², \(V_T=1\) V, \(V_{GS}=3\) V, \(V_{DD}=10\) V, \(R_D=2\) kΩ. Find \(I_D\), \(V_{DS}\) and the region.`,
      steps: [
        ["On or off?", R`\(V_{GS}=3>1\): on. Overdrive \(=2\) V.`],
        ["Guess saturation.", R`\(I_D=\frac12(1)(2)^2=2\) mA.`],
        ["KVL at the drain.", R`\(V_{DS}=10-(2\text{ mA})(2\text{ kΩ})=6\) V.`],
        ["Check.", R`\(6\ge2\). ✓ Saturation.`]
      ], a: R`\(I_D=2\) mA, \(V_{DS}=6\) V, saturation.` },
    { t: "Exam shape: the guess fails",
      q: R`Same transistor and \(V_{GS}=3\) V, but \(R_D=6\) kΩ. Find \(I_D\) and \(V_{DS}\).`,
      steps: [
        ["Guess saturation again.", R`\(I_D=2\) mA, so \(V_{DS}=10-2\cdot6=-2\) V.`],
        ["Check.", R`\(-2\ge2\)? No. The guess fails: it's in triode.`],
        ["Triode equation (k = 1, overdrive 2).", R`\(I_D=2V_{DS}-\tfrac12V_{DS}^2\).`],
        [R`Combine with KVL \(V_{DS}=10-6I_D\).`, R`\(V_{DS}=10-6(2V_{DS}-\tfrac12V_{DS}^2)=10-12V_{DS}+3V_{DS}^2\Rightarrow3V_{DS}^2-13V_{DS}+10=0\).`],
        ["Quadratic formula.", R`\(V_{DS}=\frac{13\pm\sqrt{169-120}}{6}=\frac{13\pm7}{6}\): 3.33 V or 1 V.`],
        ["Keep the root that is really triode.", R`Need \(V_{DS}\le2\): \(V_{DS}=1\) V. Then \(I_D=2(1)-\tfrac12(1)^2=1.5\) mA.`],
        ["Check with KVL.", R`\(10-6(1.5)=1\) V. ✓`]
      ], a: R`\(I_D=1.5\) mA, \(V_{DS}=1\) V (triode).` }
  ],
  traps: [
    R`Skipping the region check after guessing saturation.`,
    R`Keeping the wrong quadratic root. Test each one against the region's condition.`,
    R`The gate draws no current, so \(I_S=I_D\). Use it when the resistor is on the source side.`
  ]
}

}; })();

/* Figures for the worked examples (drawn by figSVG in ../teach.js). Key "topic.exampleIndex". */
(() => { const T = window.TEACH, e = Math.exp, F = {
"basics.1": { w: 2, h: 2, c: [["V", 0, 2, 0, 0, "<A: 10 V"], ["E", 0, 0, 2, 0, "B: 6 V"], ["E", 2, 0, 2, 2, "C: V_C"], ["W", 2, 2, 0, 2], ["A", 2, 2, 0, 2, "2 A"]],
  cap: "The 2 A flows clockwise: up through A (into its − end), right through B, down through C." },
"kvl.0": { w: 3, h: 2, c: [["V", 0, 2, 0, 0, "<12 V"], ["R", 0, 0, 2, 0, "2 Ω"], ["R", 2, 0, 2, 2, "<6 Ω"], ["W", 2, 0, 3, 0], ["R", 3, 0, 3, 2, "3 Ω"], ["W", 3, 2, 0, 2], ["N", 2, 0], ["N", 2, 2]],
  cap: "The 6 Ω and 3 Ω share both nodes (dots), so they are in parallel." },
"kvl.1": { w: 2, h: 2, c: [["V", 0, 2, 0, 0, "<20 V"], ["R", 0, 0, 2, 0, "4 Ω"], ["R", 2, 0, 2, 2, "6 Ω"], ["V", 0, 2, 2, 2, "5 V"], ["T", 1, 1, "I ↻"]],
  cap: "Walking clockwise from the bottom left: up through the 20 V (− first), across 4 Ω, down 6 Ω, then left through the 5 V (+ first)." },
"nodal.0": { w: 3, h: 2, c: [["V", 0, 2, 0, 0, "<10 V"], ["R", 0, 0, 2, 0, "2 Ω"], ["R", 2, 0, 2, 2, "<4 Ω"], ["W", 2, 0, 3, 0], ["I", 3, 2, 3, 0, "1 A"], ["W", 3, 2, 0, 2], ["N", 2, 0, "V₁"], ["G", 1, 2]] },
"nodal.1": { w: 3, h: 2, c: [["I", 0, 2, 0, 0, "<3 A"], ["W", 0, 0, 1, 0], ["V", 1, 0, 3, 0, "6 V"], ["R", 1, 0, 1, 2, "2 Ω"], ["R", 3, 0, 3, 2, "4 Ω"], ["W", 0, 2, 3, 2], ["N", 1, 0, "V₁"], ["N", 3, 0, "V₂"], ["G", 2, 2]],
  cap: "The 6 V source joins two unknown nodes, so nodes 1 and 2 form one supernode." },
"nodal.2": { w: 4, h: 2, c: [["V", 0, 2, 0, 0, "<10 V"], ["R", 0, 0, 2, 0, "2 Ω"], ["R", 2, 0, 2, 2, "<4 Ω"], ["W", 2, 0, 4, 0], ["R", 4, 0, 4, 2, "4 Ω"], ["W", 4, 2, 0, 2], ["T", 1, 1.1, "I₁ ↻"], ["T", 3, 1.1, "I₂ ↻"]],
  cap: "The middle 4 Ω is shared: I₁ flows down through it, I₂ flows up." },
"thev.0": { w: 3, h: 2, c: [["V", 0, 2, 0, 0, "<24 V"], ["R", 0, 0, 2, 0, "6 Ω"], ["R", 2, 0, 2, 2, "<3 Ω"], ["W", 2, 0, 3, 0], ["W", 2, 2, 3, 2], ["W", 0, 2, 2, 2], ["o", 3, 0, "a"], ["o", 3, 2, "b"]] },
"thev.1": { w: 2.5, h: 2, c: [["W", 0, 0, 2, 0], ["W", 0, 2, 2, 2], ["R", 1, 0, 1, 2, "<6 Ω"], ["J", 2, 0, 2, 2, "0.5Vₓ"], ["o", 0, 0, ""], ["o", 0, 2, ""], ["T", -0.3, 0, "a"], ["T", -0.3, 2, "b"], ["T", -0.3, 1, "Vₓ"]],
  cap: "The diamond is a dependent source: its current depends on Vₓ = V_ab, so it can't be switched off." },
"maxpower.0": [
  { w: 3.5, h: 2, c: [["V", 0, 2, 0, 0, "<30 V"], ["R", 0, 0, 2, 0, "10 Ω"], ["R", 2, 0, 2, 2, "<15 Ω"], ["W", 2, 0, 3.5, 0], ["R", 3.5, 0, 3.5, 2, "R_L"], ["W", 3.5, 2, 0, 2]] },
  { x: [0, 30], y: [0, 15], eq: false, W: 280, H: 160, ax: ["R_L (Ω)", "P (W)"], tx: [[6, "6"], [12, "12"], [24, "24"]], ty: [[13.5, "13.5"]],
    curves: [{ f: r => 324 * r / (6 + r) ** 2, a: 0, b: 30, c: "hi" }, { f: () => 13.5, a: 0, b: 6, c: "mut", d: 1 }], pts: [[6, 13.5, "peak at R_L = R_th"]],
    cap: "Load power against R_L: it peaks where R_L equals R_th = 6 Ω." }],
"lc.1": { w: 3, h: 2, c: [["V", 0, 2, 0, 0, "<10 V"], ["C", 0, 0, 2, 0, "6 F"], ["C", 2, 0, 2, 2, "<2 F"], ["W", 2, 0, 3, 0], ["C", 3, 0, 3, 2, "1 F"], ["W", 3, 2, 0, 2]] },
"dcss.0": [
  { w: 4, h: 2, c: [["V", 0, 2, 0, 0, "<12 V"], ["R", 0, 0, 1.5, 0, "4 Ω"], ["L", 1.5, 0, 3, 0, "2 H"], ["R", 3, 0, 3, 2, "<8 Ω"], ["W", 3, 0, 4, 0], ["C", 4, 0, 4, 2, "0.5 F"], ["W", 4, 2, 0, 2], ["N", 3, 0, "A"]], cap: "As drawn." },
  { w: 4, h: 2, c: [["V", 0, 2, 0, 0, "<12 V"], ["R", 0, 0, 1.5, 0, "4 Ω"], ["W", 1.5, 0, 3, 0, "wire (was L)"], ["R", 3, 0, 3, 2, "<8 Ω"], ["W", 3, 0, 3.7, 0], ["W", 3, 2, 0, 2], ["o", 3.7, 0, ""], ["W", 3.7, 2, 3, 2], ["o", 3.7, 2, ""], ["T", 4.2, 1, "gap (was C)"]], cap: "In steady state: L becomes a wire, C becomes a gap." }],
"dcss.1": { w: 3, h: 2, c: [["V", 0, 2, 0, 0, "<20 V"], ["R", 0, 0, 2, 0, "5 Ω"], ["R", 2, 0, 2, 2, "<15 Ω"], ["W", 2, 0, 3, 0], ["R", 3, 0, 3, 1, "10 Ω"], ["C", 3, 1, 3, 2, "C"], ["W", 3, 2, 0, 2], ["N", 2, 0, "A"]] },
"first.0": [
  { w: 2.5, h: 2, c: [["V", 0, 2, 0, 0, "<10 V"], ["S", 0, 0, 1, 0, "t = 0"], ["R", 1, 0, 2.5, 0, "2 kΩ"], ["C", 2.5, 0, 2.5, 2, "5 μF"], ["W", 2.5, 2, 0, 2]] },
  { x: [0, 0.05], y: [0, 11], eq: false, W: 280, H: 150, ax: ["t (s)", "v_C (V)"], tx: [[0.01, "τ = 0.01"], [0.03, "0.03"], [0.05, "0.05"]], ty: [[10, "10"], [6.32, "6.32"]],
    curves: [{ f: t => 10 - 10 * e(-100 * t), a: 0, b: .05, c: "hi" }, { f: () => 10, a: 0, b: .05, c: "mut", d: 1 }], pts: [[0.01, 6.32, "63% after one τ"]],
    cap: "v_C(t) = 10 − 10e^(−100t): fast at first, then levelling off at 10 V." }],
"first.1": [
  { w: 3.2, h: 2, c: [["V", 0, 2, 0, 0, "<12 V"], ["R", 0, 0, 1.2, 0, "2 Ω"], ["S", 1.2, 0, 2, 0, "opens at t = 0"], ["R", 2, 0, 2, 2, "<4 Ω"], ["W", 2, 0, 3.2, 0], ["L", 3.2, 0, 3.2, 2, "2 H"], ["W", 3.2, 2, 0, 2]] },
  { x: [-0.5, 2.5], y: [0, 7], eq: false, W: 280, H: 150, ax: ["t (s)", "i_L (A)"], tx: [[0.5, "τ = 0.5"], [1.5, "1.5"]], ty: [[6, "6"]],
    curves: [{ f: () => 6, a: -.5, b: 0, c: "hi" }, { f: t => 6 * e(-2 * t), a: 0, b: 2.5, c: "hi" }], pts: [[0, 6, "can't jump", 8, 16]],
    cap: "i_L stays at 6 A through the switch, then decays as 6e^(−2t)." }],
"phasor.1": { x: [-4, 4], y: [-0.6, 5], W: 280, ax: ["Re", "Im"], vecs: [[0, 0, 3, 0, "3"], [3, 0, 0, 4, "j4"], [0, 0, -3, 4, "−3 + j4"]],
  curves: [{ f: x => 4 * x / 3, a: 0, b: 3, c: "good", arr: 1 }], text: [[1.0, 2.4, "5∠53.13°"], [-1.6, 1.0, "126.87°, not −53.13°"]],
  cap: "Add head to tail: 3 + j4 has length 5. −3 + j4 points into the second quadrant." },
"imp.0": { w: 2, h: 2, c: [["V", 0, 2, 0, 0, "<10∠0° V"], ["R", 0, 0, 2, 0, "3 Ω"], ["L", 2, 0, 2, 2, "j4 Ω"], ["W", 2, 2, 0, 2]], cap: "ω = 100 rad/s, so 40 mH becomes j4 Ω." },
"imp.1": { w: 3, h: 2, c: [["V", 0, 2, 0, 0, "<20∠0° V"], ["R", 0, 0, 2, 0, "5 Ω"], ["R", 2, 0, 2, 2, "<10 Ω"], ["W", 2, 0, 3, 0], ["C", 3, 0, 3, 2, "−j10 Ω"], ["W", 3, 2, 0, 2], ["N", 2, 0, "V_p"]] },
"power.0": { x: [-1, 4.5], y: [-1, 4.5], W: 220, ax: ["", ""], vecs: [[0, 0, 100 / 30 * Math.cos(Math.PI / 6), 100 / 30 * Math.sin(Math.PI / 6), "V (30°)"], [0, 0, 1.6 * Math.cos(-Math.PI / 6), 1.6 * Math.sin(-Math.PI / 6), "I (−30°)"]],
  text: [[1.6, .25, "60°"]], cap: "The current lags the voltage by 60°, so pf = cos 60° = 0.5 lagging." },
"power.2": { x: [0, 6.5], y: [0, 7], eq: false, W: 280, H: 120, ax: ["t (s)", "v (V)"], tx: [[1, "1"], [3, "3"], [6, "6"]], ty: [[6, "6"], [3.46, "3.46"], [2, "2"]], text: [[6.4, 3.85, "rms", "end"], [6.4, 2.4, "average", "end"]],
  curves: [{ p: s => { const k = Math.floor(s), f = s - k, ph = [[0, 0], [0, 6], [1, 6], [1, 0], [3, 0]], seg = k % 4, per = Math.floor(k / 4) * 3; const a = ph[seg], b = ph[seg + 1]; return [per + a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }, a: 0, b: 7.999, n: 800, c: "hi" },
    { f: () => 3.464, a: 0, b: 6.5, c: "good", d: 1 }, { f: () => 2, a: 0, b: 6.5, c: "mut", d: 1 }],
  cap: "RMS (3.46 V) sits above the plain average (2 V): squaring weights the high part more." },
"resonance.0": { x: [0, 3000], y: [0, 2.3], eq: false, W: 290, H: 150, ax: ["ω", "|I| (A)"], tx: [[500, "500"], [1000, "ω₀ = 1000"], [2000, "2000"]], ty: [[2, "2"]],
  curves: [{ f: w => 20 / Math.hypot(10, 0.1 * w - 1e5 / w), a: 20, b: 3000, n: 400, c: "hi" }], pts: [[1000, 2, "R alone: 2 A"], [500, 0.133, "0.133 A", 6, -10]],
  cap: "The current is large only near ω₀, where the L and C reactances cancel." },
"xfmr.0": { w: 4, h: 2, c: [["V", 0, 2, 0, 0, "<10∠0° V"], ["R", 0, 0, 1.6, 0, "2 Ω"], ["W", 1.6, 0, 2, 0], ["L", 2, 0, 2, 2, ""], ["K", 2.36, .25, 2.36, 1.75], ["K", 2.44, .25, 2.44, 1.75], ["L", 2.8, 2, 2.8, 0, ""], ["W", 2.8, 0, 4, 0], ["R", 4, 0, 4, 2, "32 Ω"], ["W", 4, 2, 2.8, 2], ["W", 2, 2, 0, 2],
  ["N", 2.15, .3], ["N", 2.65, .3], ["T", 2.4, -0.3, "1 : 4"]], cap: "Primary on the left (N₁ turns), secondary on the right (N₂ = 4N₁). The dots mark the ends that rise together." },
"semi.1": { x: [-0.6, 1.7], y: [0, 1], eq: false, W: 300, H: 70, ax: ["", ""],
  shade: [{ poly: [[-0.6, 0], [0, 0], [0, 1], [-0.6, 1]], c: "sh2" }, { poly: [[-0.01, 0], [1, 0], [1, 1], [-0.01, 1]] }],
  curves: [{ f: x => 0, a: -0.6, b: 1.7, c: "mut" }, { f: x => 1, a: -0.6, b: 1.7, c: "mut" }, { p: t => [0, t], a: 0, b: 1, c: "ink" }],
  text: [[-0.3, 0.5, "p (10¹⁷)"], [0.5, 0.5, "depletion, x_n = 1 μm"], [1.35, 0.5, "n (10¹⁵)"]],
  cap: "Shaded: the depletion region. On the heavily doped p side it is only 0.01 μm wide, too thin to see." },
"diode.0": { w: 2, h: 2, c: [["V", 0, 2, 0, 0, "<5 V"], ["R", 0, 0, 2, 0, "1 kΩ"], ["D", 2, 0, 2, 2, "D"], ["W", 2, 2, 0, 2]], cap: "The triangle points the way current can flow: down through the diode." },
"diode.1": { w: 3, h: 3, c: [["V", 0, 3, 0, 1, "<5 V"], ["W", 0, 1, 0, 0], ["D", 0, 0, 2, 0, "D1"], ["V", 1, 3, 1, 1.6, "2 V"], ["W", 1, 1.6, 1, 1], ["D", 1, 1, 2, 1, "<D2"], ["W", 2, 1, 2, 0], ["W", 2, 0, 3, 0], ["R", 3, 0, 3, 3, "1 kΩ"], ["W", 0, 3, 3, 3], ["N", 3, 0, "out"], ["G", 1.5, 3]],
  cap: "Both anodes face the sources; both cathodes meet at out." },
"mosfet.0": { w: 2.3, h: 3, c: [["T", 2, -0.35, "+10 V"], ["R", 2, 0, 2, 1, "R_D"], ["M", 1, 2], ["V", 0, 3, 0, 2, "<3 V"], ["W", 0, 2, 1, 2], ["W", 0, 3, 2, 3], ["G", 1, 3], ["N", 2, 1, ""]],
  cap: "V_GS = 3 V is applied gate to source; R_D connects the drain to the 10 V supply." }
};
for (const k in F) { const [t, i] = k.split("."); T[t].ex[+i].fig = F[k]; } })();
