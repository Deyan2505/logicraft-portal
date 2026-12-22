/**
 * dld-concepts.js
 * Educational explanation data for each DLD module in the LogiCraft portal.
 * Sourced from TAU DLD Spring 2025 summarizing documents (Weeks 1–12).
 *
 * Structure per entry:
 *   title    — display name
 *   toolLabel — label for the "How to use" block (varies: simulator / tool / feature)
 *   what     — short student-friendly explanation of the concept
 *   why      — why this topic matters in the course and in practice
 *   howto    — array of 2–3 practical steps for using the simulator/tool
 *   watchout — one common mistake, misconception, or exam trap
 */

const DLD_CONCEPTS = {

  // ── MODULE 1: Bases & Signed Arithmetic ─────────────────────────────────────
  bases: {
    title: "Number Representation & Arithmetic",
    toolLabel: "How to use this simulator",
    what: `Computers store and manipulate all data as binary digits. Signed integers can be represented in three ways: <strong>Sign-Magnitude</strong> (MSB = sign bit), <strong>1's Complement</strong> (flip all bits), and <strong>2's Complement</strong> (flip + add 1). Only 2's complement is used in modern CPUs — it has a single zero and enables a unified adder/subtractor circuit.`,
    why: `This is the foundation of the entire course. Every topic — gates, K-Maps, adders, flip-flops, FSMs — operates on binary values. Overflow detection, sign extension, and arithmetic rules are tested in every exam. Understanding why 2's complement is the standard (and why Sign-Magnitude failed) is a recurring exam question.`,
    howto: [
      `Enter a signed decimal between <strong>−128 and 127</strong> in the Representation Sandbox. Watch all four encodings update in real time — pay attention to how the bit patterns differ near zero (−1, 0, +1).`,
      `In the <strong>4-Bit Adder</strong>, try adding +5 and +4. Notice: the result reads as −7 in 4-bit 2's complement — this is an overflow. The rule: carry-in to MSB ≠ carry-out from MSB.`,
      `Step through values using the ±1 buttons and observe how 2's complement handles the wraparound from +7 → −8 seamlessly without the dual-zero gap of Sign-Magnitude.`
    ],
    watchout: `2's complement range is <strong>asymmetric</strong>: for n bits, min = −2<sup>n−1</sup> but max = 2<sup>n−1</sup>−1. The most negative number (e.g., −128 in 8-bit) has no positive counterpart — attempting to negate it overflows. This trips up many students on exams.`
  },

  // ── MODULE 2: Logic Gates ────────────────────────────────────────────────────
  gates: {
    title: "Logic Gates & Boolean Logic",
    toolLabel: "How to use this simulator",
    what: `Logic gates are the physical implementation of Boolean operators using transistors. Each gate type (AND, OR, NOT, NAND, NOR, XOR) has a fixed truth table. <strong>NAND and NOR are functionally complete</strong> — any Boolean function can be built from just one of these gate types alone. This is why real chips use almost exclusively NAND (CMOS) gates internally.`,
    why: `Gates are the atomic building blocks of every digital system. Functional completeness (Week 3) is a key exam topic. De Morgan's theorem — <strong>(A·B)' = A'+B'</strong> and <strong>(A+B)' = A'·B'</strong> — is used constantly for circuit transformations and NAND/NOR implementation. Understanding propagation delay in gates is the first step toward timing analysis in sequential circuits.`,
    howto: [
      `Select a <strong>gate type</strong> from the dropdown. Toggle inputs A and B and observe the output. Cross-check with the truth table shown on the right.`,
      `Combine gates: wire the output of one gate as input to another. Try building an XOR gate from NAND gates only (needs 4 NANDs) — this tests functional completeness.`,
      `Try to construct a specific Boolean function (e.g., F = AB + C) using the sandbox, then verify it matches the expected truth table row by row.`
    ],
    watchout: `<strong>XOR alone is NOT functionally complete.</strong> A common trap: XOR cannot implement a constant 0 or 1 output, which is required for completeness. Also, do not confuse NAND (output = 0 only when ALL inputs are 1) with NOR (output = 1 only when ALL inputs are 0) — the two are often swapped under exam pressure.`
  },

  // ── MODULE 3: Karnaugh Map Minimizer ─────────────────────────────────────────
  kmaps: {
    title: "Karnaugh Map (K-Map) Minimization",
    toolLabel: "How to use this simulator",
    what: `A Karnaugh Map is a visual grid for simplifying Boolean expressions. Cells represent minterms; <strong>adjacent cells differ by exactly one variable</strong> (Gray code ordering). Rectangular groups of 1s (sizes 1, 2, 4, 8 — wrapping allowed) each eliminate one or more variables from the expression. The result is the minimal Sum of Products (SOP).`,
    why: `Manual Boolean algebra minimization is slow and error-prone. K-Maps provide a fast, systematic shortcut for up to 4–5 variables. The resulting minimal SOP directly maps to a 2-level AND-OR circuit — fewer gates, lower power, smaller die area, and shorter critical path. Don't-care conditions (X) are a powerful tool for achieving even simpler expressions. This is a core exam topic (Week 4–5).`,
    howto: [
      `Click cells to cycle: <strong>0 → 1 → X (don't care) → 0</strong>. Fill in the truth table values from your problem. Don't-cares can be grouped freely to enlarge adjacent groups.`,
      `The solver automatically highlights the largest groups and derives the minimized SOP. Study the groups: each group of 2<sup>k</sup> cells eliminates exactly k variables from the product term.`,
      `Test a known function: enter F = Σm(0,1,2,3) → the entire top two rows should group into a single term <strong>A'B'</strong>. Then add don't-cares to see how they expand groups and simplify further.`
    ],
    watchout: `Groups must be <strong>power-of-2 sized</strong> (1, 2, 4, 8…). Groups of 3, 5, 6, or 7 cells are <strong>never valid</strong>. Groups can wrap around all four edges of the map. A common exam trap: forgetting that a group of 8 covering the entire map simplifies to the constant 1 — no variables remain.`
  },

  // ── MODULE 4: Flip-Flops & Sequential Logic ──────────────────────────────────
  flipflops: {
    title: "Synchronous Flip-Flops & Sequential Logic",
    toolLabel: "How to use this simulator",
    what: `A flip-flop is a 1-bit synchronous memory element: it captures its D input <strong>exactly on the rising clock edge</strong> and holds that value until the next edge. Unlike combinational circuits (no memory), sequential circuits combine flip-flops with logic to create systems that respond to history — counters, shift registers, FSMs, and CPU registers all work this way.`,
    why: `Sequential logic is what gives digital systems state and memory — it is the basis of every processor, FSM, and digital controller. <strong>Setup time (t_su)</strong> and <strong>hold time (t_h)</strong> determine the maximum clock frequency of the system: T<sub>clk</sub> ≥ t<sub>pd_FF</sub> + t<sub>pd_logic</sub> + t<sub>su</sub>. Violating setup/hold leads to metastability — an undefined Q output. This is core material for Weeks 8–10.`,
    howto: [
      `Select a flip-flop type (<strong>D, JK, T, SR</strong>) from the dropdown. Set the input values using the toggle buttons, then click <strong>"Trigger Rising Clock Edge"</strong> — watch Q update according to the characteristic table.`,
      `For <strong>JK</strong>: try J=1, K=1 repeatedly — this is the toggle mode unique to JK. For <strong>T</strong>: T=1 always toggles, T=0 always holds. Compare these behaviors against the analysis table shown.`,
      `For <strong>SR</strong>: deliberately set S=1, R=1 and observe the "invalid" warning — this is the forbidden state. In real design, this combination must be prevented by the circuit surrounding the flip-flop.`
    ],
    watchout: `<strong>SR flip-flop: S=1, R=1 is forbidden.</strong> The output is undefined. The JK flip-flop was designed precisely to resolve this — JK with J=1, K=1 means "toggle." Also: the critical path sets the minimum clock period — you cannot speed up a chip beyond its critical path without redesigning the combinational logic between flip-flops.`
  },

  // ── MODULE 5: Flashcards ────────────────────────────────────────────────────
  flashcards: {
    title: "Smart Revision Flashcards",
    toolLabel: "How to use this tool",
    what: `The flashcard deck contains <strong>72 cards</strong> covering all 12 weeks of the TAU DLD Spring 2025 course — from binary arithmetic and gates to FSMs, memory systems, and Intel 8086 CPU architecture. Each card has a concept on the front and a precise, exam-relevant definition on the back.`,
    why: `<strong>Active recall</strong> — forcing yourself to retrieve an answer before seeing it — is the most effective memorization technique, proven to outperform re-reading and highlighting by a large margin. Even getting a card wrong is valuable: errors trigger the brain's error-correction mechanism, making that concept stick more firmly than ones you got right.`,
    howto: [
      `<strong>Filter by week</strong> before each lecture or recitation to focus only on the relevant material. "All Weeks" mode is best for full exam preparation.`,
      `<strong>Tap a card</strong> — but try to formulate the answer in your head <em>before</em> flipping it. Even 3 seconds of recall attempt is more valuable than instantly flipping.`,
      `Use the <strong>Seen counter</strong> to track your progress. Aim to go through all unseen cards at least once, then shuffle and repeat the ones you hesitated on.`
    ],
    watchout: `Don't read the answers passively. The entire benefit of flashcards comes from the <strong>retrieval attempt</strong>, not from seeing the answer. If you flip cards without guessing first, you're just re-reading — which is far less effective for exam retention.`
  },

  // ── MODULE 6: Quiz Arena ────────────────────────────────────────────────────
  quiz: {
    title: "Recitation Quiz Arena",
    toolLabel: "How to use this tool",
    what: `The Quiz Arena contains multiple-choice questions drawn from <strong>TAU DLD Spring 2025 recitation sessions</strong>, covering all 12 course weeks. Questions test conceptual understanding, circuit analysis, and the kind of multi-step reasoning that appears in actual exams.`,
    why: `<strong>Testing yourself</strong> (not reading) is the highest-value study activity. Wrong answers with explanations are especially powerful: the explanation you read right after a mistake is the one you'll remember longest. Spaced practice — a little each week rather than cramming — builds durable long-term knowledge.`,
    howto: [
      `<strong>Filter by week</strong> to match your current recitation topic. "All Weeks" shuffles everything for full exam simulation.`,
      `Read each answer option carefully before selecting. After submitting, read the <strong>explanation</strong> even if you got it right — the explanation often contains a nuance that appears as a trap in exams.`,
      `After finishing a week, note which questions you got wrong and open the <strong>Flashcards</strong> tab to review those specific concepts in depth.`
    ],
    watchout: `Common DLD exam traps: (1) confusing 1's and 2's complement arithmetic rules; (2) accepting a K-map group of 3 or 6 cells; (3) mixing up Moore (output from state) vs Mealy (output from state+input); (4) forgetting that hold-time violations cannot be fixed by slowing the clock — only by adding delay in the data path.`
  },

  // ── MODULE 7: AI Tutor ──────────────────────────────────────────────────────
  'ai-chat': {
    title: "AI Tutor & Lab Copilot",
    toolLabel: "How to use this tool",
    what: `The AI Tutor uses <strong>Chrome Built-in AI (Gemini Nano)</strong> when available in your browser, or a smart keyword-search engine over all 72 flashcards and quiz explanations built into this page — with no API key required. You can ask anything from concept definitions to step-by-step circuit derivations.`,
    why: `It gives instant, course-grounded answers at any time of day. Instead of general web searches, responses are anchored to the same definitions, terminology, and examples used in the TAU course. The AI can walk through overflow detection, K-map minimization, FSM design, flip-flop analysis, and more in real time.`,
    howto: [
      `Type any question in natural language: <em>"Why does carry-in ≠ carry-out mean overflow?"</em>, <em>"Explain the D flip-flop characteristic table"</em>, or <em>"Walk me through K-map minimization for F = Σm(1,3,5,7)"</em>.`,
      `Use the <strong>Preset Prompts</strong> on the right panel to instantly trigger explanations of the most exam-relevant topics — one click sends a structured question.`,
      `Switch between <strong>English / Hebrew / Both</strong> using the language selector above the chat. "Both" mode gives a full English answer followed by a Hebrew summary — useful for reviewing with Hebrew notes.`
    ],
    watchout: `In <strong>Fallback mode</strong> (shown in the engine badge), answers are keyword-matched from flashcard content. This works well for exact definitions but may be less flexible for novel multi-step problems. For complex derivations or homework, consider entering a <strong>Gemini API key</strong> (free from Google AI Studio) to unlock full cloud AI capability.`
  }

};
