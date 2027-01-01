import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const load = (subject) => JSON.parse(readFileSync(new URL(`../src/content/${subject}/videos.json`, import.meta.url), "utf8"));

for (const subject of ["computer-fundamentals", "digital-logic", "computer-organisation", "cpp-oop", "dsa", "dbms", "computer-networks", "general-studies"]) test(`${subject} video list has valid, unique links in every section`, () => {
  const sections = load(subject);
  const videos = sections.flatMap((section) => section.videos);
  assert.equal(new Set(sections.map((section) => section.key)).size, sections.length);
  assert.equal(new Set(videos.map((video) => video.id)).size, videos.length);
  for (const section of sections) assert.ok(section.videos.length, section.key);
  for (const video of videos) {
    assert.match(video.id, /^[\w-]{11}$/);
    assert.ok(video.title && video.channel && video.seconds > 0, video.id);
  }
});

function checkOrder(subject, pairs) {
  const titles = load(subject).flatMap((section) => section.videos.map((video) => video.title));
  for (const [first, later] of pairs) {
    assert.ok(titles.includes(first) && titles.includes(later), `${first} / ${later}`);
    assert.ok(titles.indexOf(first) < titles.indexOf(later), `${first} must come before ${later}`);
  }
}

test("Digital Logic videos come after the lessons they depend on", () => {
  checkOrder("digital-logic", [
    ["Complements: r's and (r-1)'s", "Subtraction using 2's complement"],
    ["Subtraction using 2's complement", "4-bit adder-subtractor"],
    ["BCD and Excess-3 codes", "BCD addition"],
    ["BCD addition", "BCD adder"],
    ["XOR gate properties", "Cyclic redundancy check (CRC)"],
    ["XOR gate properties", "Half adder"],
    ["XNOR gate properties", "Bitwise AND, OR, XOR and NOT (shown in Python)"],
    ["De Morgan's theorems", "Bubbled (alternate) gates"],
    ["Duality theorem", "Self-dual functions"],
    ["Canonical SOP and minterms", "Self-dual functions"],
    ["Canonical SOP and minterms", "Introduction to K-maps"],
    ["4-variable K-map", "BCD to seven-segment decoder"],
    ["Parity bit and Hamming distance", "Parity generator and checker circuits"],
    ["Parity bit and Hamming distance", "Hamming code"],
    ["Full adder", "Carry look-ahead adder"],
    ["Encoders and decoders", "PROM as a logic device"],
    ["Level vs edge triggering", "Latch vs flip-flop"],
    ["JK flip-flop", "Race-around condition"],
    ["Race-around condition", "Master-slave JK flip-flop"],
    ["Preset and clear inputs", "Decade (MOD-10) counter"],
    ["SR characteristic and excitation tables", "Design a synchronous counter"],
    ["Design a synchronous counter", "Unused states and the lockout problem"],
    ["Shift registers: SISO, SIPO, PISO, PIPO", "Ring counter"],
    ["4-variable K-map", "Static and dynamic hazards"],
    ["Counting Boolean and self-dual functions", "Introduction to K-maps"],
    ["Binary-weighted resistor DAC", "Successive-approximation ADC"],
  ]);
});

test("Computer Organisation videos come after the lessons they depend on", () => {
  checkOrder("computer-organisation", [
    ["CPU registers: PC, IR, MAR, MDR and more", "How a basic computer works"],
    ["Common bus using multiplexers", "How a basic computer works"],
    ["What is an instruction format?", "Accumulator CPU: one-address instructions"],
    ["Register indirect mode", "Control sequence for a complete instruction"],
    ["8085 registers", "8085 flags: carry, auxiliary carry and parity"],
    ["8086 memory segmentation", "8086 physical address calculation"],
    ["8085 internal architecture", "8085 interrupts and interrupt types"],
    ["Hardwired control unit", "Hardwired vs microprogrammed control"],
    ["Microprogrammed control unit", "Microinstruction format"],
    ["Shift instructions", "Booth's multiplication algorithm"],
    ["Restoring division", "Non-restoring division"],
    ["Floating-point representation", "IEEE 754 format"],
    ["Memory hierarchy", "What is cache mapping?"],
    ["Associative memory", "Fully associative mapping"],
    ["Direct mapping", "Set-associative mapping"],
    ["Set-associative mapping", "Compulsory, capacity and conflict misses"],
    ["What is paging?", "Virtual memory and page faults"],
    ["What is cache mapping?", "Translation lookaside buffer (TLB)"],
    ["Speedup, efficiency and utilisation", "Pipeline hazards and their types"],
    ["Control hazards", "Delayed branching"],
    ["Data hazards: read after write", "Operand forwarding"],
    ["Daisy-chain priority interrupt", "Daisy chaining, polling and independent request"],
    ["Programmed and interrupt-initiated I/O", "Direct memory access (DMA)"],
    ["Flynn's classification", "Vector and array processors"],
  ]);
});

test("dsa videos come after the lessons they depend on", () => {
  checkOrder("dsa", [
    ["Big O, Omega and Theta notations", "Time complexity of loops"],
    ["Singly linked list and self-referential structure", "Push using a linked list"],
    ["Stack: push and pop", "Infix to postfix using a stack"],
    ["Infix, prefix and postfix notation", "Postfix evaluation"],
    ["Introduction to queues", "Circular queue: why it is needed"],
    ["Preorder, inorder and postorder", "Build a tree from its traversals"],
    ["Binary search tree: insertion", "AVL tree"],
    ["AVL rotations", "Red-black tree insertion"],
    ["Binary search", "What is a recurrence relation?"],
    ["Substitution: T(n) = 2T(n/2) + n", "Merge sort"],
    ["Heap deletion", "Heap sort"],
    ["BFS and DFS", "Topological sort using DFS"],
    ["Union-find", "Kruskal's algorithm"],
    ["Dijkstra's algorithm", "Bellman-Ford algorithm"],
    ["Fractional knapsack", "0/1 knapsack"],
  ]);
});

test("dbms videos come after the lessons they depend on", () => {
  checkOrder("dbms", [
    ["Candidate key and primary key", "Super key and counting super keys"],
    ["Foreign key", "ON DELETE CASCADE"],
    ["Aggregate functions", "HAVING clause"],
    ["GROUP BY clause", "HAVING clause"],
    ["Why joins are needed and their types", "Join vs nested vs correlated subquery"],
    ["Introduction to PL/SQL", "Cursors"],
    ["Functional dependency and its properties", "Attribute closure and candidate keys"],
    ["Attribute closure and candidate keys", "Second normal form"],
    ["Third normal form", "Boyce-Codd normal form"],
    ["Conflict serializability and precedence graph", "View serializability"],
    ["Shared and exclusive locks", "Two-phase locking"],
    ["B-tree structure", "B-tree vs B+ tree"],
    ["Natural join", "Division"],
    ["Converting ER diagrams to tables", "Minimum number of tables: practice question"],
  ]);
});

test("cpp-oop videos come after the lessons they depend on", () => {
  checkOrder("cpp-oop", [
    ["Pointers", "Reference variables"],
    ["Arrays", "Pointer arithmetic"],
    ["Static and dynamic memory allocation", "new and delete"],
    ["Classes and objects", "Constructors"],
    ["Constructors", "Destructors"],
    ["Multiple inheritance", "Diamond problem"],
    ["Diamond problem", "Virtual base class"],
    ["Virtual functions", "Abstract class and pure virtual function"],
    ["Destructors", "Virtual destructor"],
    ["Function and class templates", "What is the STL?"],
  ]);
});

test("computer-networks videos come after the lessons they depend on", () => {
  checkOrder("computer-networks", [
    ["Introduction to networks and the OSI model", "Physical layer"],
    ["Hubs", "Switch vs hub vs bridge"],
    ["Stop-and-wait ARQ", "Go-Back-N ARQ"],
    ["Parity and Hamming distance", "Hamming code"],
    ["CSMA", "CSMA/CD"],
    ["Class C addresses", "Subnetting in classful addressing"],
    ["Classless addressing (CIDR)", "VLSM in CIDR"],
    ["IPv4 header", "IPv6 header and IPv4 vs IPv6"],
    ["Distance vector routing", "RIP vs OSPF"],
    ["TCP header: part 1", "TCP connection establishment"],
    ["Asymmetric key cryptography", "RSA algorithm"],
    ["Cryptographic hash functions", "Digital signature"],
  ]);
});

test("computer-fundamentals videos come after the lessons they depend on", () => {
  checkOrder("computer-fundamentals", [
    ["CPU, ALU and control unit", "CPU registers"],
    ["Memory units: bit to yottabyte", "Primary, cache and secondary memory"],
    ["Types of software", "Operating system and its functions"],
    ["Machine, assembly and high-level languages", "Assembler, compiler and interpreter"],
  ]);
});
