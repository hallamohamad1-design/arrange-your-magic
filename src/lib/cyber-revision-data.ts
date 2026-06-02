/* eslint-disable */
// @ts-nocheck
// ── QUESTIONS ───────────────────────────────────────────────────────────────
export const Qs: any[] = [

  /* ====================== CH-1 · Computers & Networks ====================== */
  {
    sec:'CH-1 · Computers & Networks',
    type:'mcq', diff:'easy',
    text:`Which sequence correctly describes the <strong>IPO + Storage cycle</strong> of a computer?`,
    opts:[
      'Output → Process → Input → Storage',
      'Input → Process → Output, with Storage supporting all stages',
      'Storage → Output → Input → Process',
      'Process → Input → Storage → Output'
    ],
    ans:1,
    explain:`A computer takes <b>Input</b> (raw data), runs it through <b>Processing</b> in the CPU, returns <b>Output</b> to the user, and uses <b>Storage</b> (RAM/HDD/SSD) to hold data before, during and after processing.`,
    trap:'"Storage" is part of the cycle but is not strictly between input and output — it supports every stage.'
  },
  {
    sec:'CH-1 · Computers & Networks',
    type:'tf', diff:'easy',
    text:`<strong>TRUE or FALSE:</strong> Raw <em>data</em> and processed <em>information</em> mean exactly the same thing.`,
    ans:false,
    explain:`FALSE. Data is raw, unprocessed input (binary 0s and 1s, unorganised facts). It becomes <b>information</b> only after the CPU processes and gives it context — e.g. a stream of bits becomes a readable email.`,
    trap:'They are often used interchangeably in everyday speech, but in computing they are distinct.'
  },
  {
    sec:'CH-1 · Computers & Networks',
    type:'mcq', diff:'medium',
    text:`Which option lists items that are <em>all</em> classified as <strong>Hardware</strong>?`,
    opts:[
      'Operating System, Browser, Antivirus',
      'CPU, RAM, Motherboard, Hard Disk',
      'Word, Excel, PowerPoint',
      'Drivers, Firmware updates, Apps'
    ],
    ans:1,
    explain:`Hardware = physical components you can touch (CPU, RAM, motherboard, HDD/SSD, peripherals). The other options are all <b>software</b> (system or application).`,
    trap:'Firmware sits between hardware and software but is still software — the question asks for hardware only.'
  },
  {
    sec:'CH-1 · Computers & Networks',
    type:'fill', diff:'medium',
    text:`A <strong>computer network</strong> is a collection of two or more devices connected to share resources and ____________ .`,
    blanks:['data','information','communicate'],
    explain:`A network exists to share <b>data/information</b> and resources (files, printers, internet) and to enable communication between devices.`,
    trap:'Any of "data", "information", or "communicate" is accepted.'
  },
  {
    sec:'CH-1 · Computers & Networks',
    type:'match', diff:'medium',
    text:`Match each <strong>network topology</strong> with its defining characteristic.`,
    pairs:[
      {L:'Bus',  R:'All devices share a single backbone cable'},
      {L:'Star', R:'All devices connect to a central hub/switch'},
      {L:'Ring', R:'Each device connects to exactly two neighbours forming a loop'},
      {L:'Mesh', R:'Every device is connected to every other device'}
    ],
    explain:`Bus = shared backbone (cheap but a single break kills it). Star = central switch (most common in LANs). Ring = closed loop (token passes around). Mesh = full interconnection (high redundancy, expensive).`,
    trap:'Star is the most common LAN topology today — do not confuse it with Mesh.'
  },
  {
    sec:'CH-1 · Computers & Networks',
    type:'mcq', diff:'medium',
    text:`Which classification best describes a network that covers a <strong>single building or campus</strong>?`,
    opts:['PAN','LAN','MAN','WAN'],
    ans:1,
    explain:`<b>LAN</b> (Local Area Network) = single building or campus. PAN = personal (Bluetooth range). MAN = city-wide. WAN = country/global (the Internet is a WAN).`,
    trap:'A university campus is still a LAN, not a MAN.'
  },
  {
    sec:'CH-1 · Computers & Networks',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> An <em>SSD</em> is classified as a processing device, similar to a CPU.`,
    ans:false,
    explain:`FALSE. An SSD is a <b>storage</b> device (non-volatile). The CPU is the processing unit. They support each other but belong to different categories of the IPO cycle.`,
    trap:'SSDs are fast, but speed does not change their role — they store data, they do not process it.'
  },

  /* ====================== SEC-1 · Basics of Encryption ====================== */
  {
    sec:'SEC-1 · Basics of Encryption',
    type:'mcq', diff:'easy',
    text:`<strong>Encryption</strong> is best defined as the process of converting:`,
    opts:[
      'Ciphertext into plaintext using a key',
      'Plaintext into an unreadable form (ciphertext) using an algorithm and a key',
      'Binary signals into electrical voltages',
      'Data packets into network frames'
    ],
    ans:1,
    explain:`Encryption = <b>plaintext → ciphertext</b> using an algorithm + key. Decryption is the reverse direction. The other options describe unrelated processes.`,
    trap:'Option A describes decryption, not encryption.'
  },
  {
    sec:'SEC-1 · Basics of Encryption',
    type:'tf', diff:'easy',
    text:`<strong>TRUE or FALSE:</strong> The Caesar Cipher is a <em>substitution</em> cipher in which each letter is replaced by another letter a fixed number of positions away in the alphabet.`,
    ans:true,
    explain:`TRUE. Caesar is the classic monoalphabetic substitution: each letter is shifted by a fixed key k. Encryption: C = (P + k) mod 26. Decryption: P = (C − k) mod 26.`,
    trap:'It is substitution, not transposition — letters change identity, not position.'
  },
  {
    sec:'SEC-1 · Basics of Encryption',
    type:'fill', diff:'medium',
    text:`Encrypt the word <strong>"HELLO"</strong> using the Caesar Cipher with key <em>k = 3</em>. Ciphertext = ____________ .`,
    blanks:['khoor','KHOOR'],
    explain:`H(7)+3=K, E(4)+3=H, L(11)+3=O, L(11)+3=O, O(14)+3=R → <b>KHOOR</b>.`,
    trap:'Use the alphabet index A=0..Z=25 and apply mod 26 in case of wrap-around.'
  },
  {
    sec:'SEC-1 · Basics of Encryption',
    type:'mcq', diff:'hard',
    text:`The <strong>Columnar Transposition</strong> cipher achieves security by:`,
    opts:[
      'Replacing each letter with another letter using a substitution table',
      'Rearranging the order of the plaintext letters according to a keyword-ordered column read-out',
      'XOR-ing the plaintext with a random one-time pad',
      'Applying a mathematical formula to each letter individually'
    ],
    ans:1,
    explain:`Columnar Transposition is a <b>transposition</b> cipher: the letters keep their identity but their <b>positions</b> are rearranged by writing them into a grid and reading the columns in the order given by the numbered keyword.`,
    trap:'Transposition rearranges; substitution replaces. Do not confuse the two.'
  },
  {
    sec:'SEC-1 · Basics of Encryption',
    type:'mcq', diff:'medium',
    text:`<strong>Sniffing</strong> attacks are a primary motivation for encryption because the attacker:`,
    opts:[
      'Physically steals the user\'s device',
      'Captures data packets travelling on the network and reads them in plaintext',
      'Sends fake emails pretending to be a bank',
      'Encrypts the victim\'s files and demands a ransom'
    ],
    ans:1,
    explain:`Sniffing = passively capturing packets on a network (Wi-Fi, LAN). If traffic is in plaintext, the attacker reads passwords, messages, etc. Encryption defeats sniffing by making captured packets unreadable.`,
    trap:'Sniffing is passive — option D describes ransomware, option C is phishing.'
  },
  {
    sec:'SEC-1 · Basics of Encryption',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> The Caesar Cipher with key k = 0 still provides meaningful encryption.`,
    ans:false,
    explain:`FALSE. k = 0 means every letter shifts by 0 → ciphertext = plaintext. No encryption occurs at all. Equally, k = 26 is also useless (full wrap-around). Only k ∈ {1..25} produces real substitution.`,
    trap:'A "valid" key is not necessarily a useful key.'
  },

  /* ====================== CH-2 · CIA Triad ====================== */
  {
    sec:'CH-2 · Cybersecurity Basics (CIA)',
    type:'mcq', diff:'easy',
    text:`The <strong>CIA Triad</strong> of information security stands for:`,
    opts:[
      'Cryptography, Integrity, Authentication',
      'Confidentiality, Integrity, Availability',
      'Control, Identification, Authorisation',
      'Confidentiality, Identification, Auditing'
    ],
    ans:1,
    explain:`CIA = <b>C</b>onfidentiality (only authorised parties read), <b>I</b>ntegrity (data is not altered), <b>A</b>vailability (systems are reachable when needed).`,
    trap:'Other "C/I/A" expansions exist in security but the canonical triad is Confidentiality, Integrity, Availability.'
  },
  {
    sec:'CH-2 · Cybersecurity Basics (CIA)',
    type:'match', diff:'medium',
    text:`Match each <strong>incident</strong> with the CIA principle it primarily violates.`,
    pairs:[
      {L:'An attacker reads someone\'s emails on a public Wi-Fi network', R:'Confidentiality'},
      {L:'A virus silently modifies an Excel file\'s values',              R:'Integrity'},
      {L:'A DDoS attack brings a banking website offline',                 R:'Availability'},
      {L:'A laptop is stolen and the hard drive is unencrypted',           R:'Confidentiality'}
    ],
    explain:`Sniffing emails and theft of unencrypted disks → leak of data = <b>Confidentiality</b>. Silent modification of files = <b>Integrity</b>. DDoS taking a service offline = <b>Availability</b>.`,
    trap:'A single incident often touches multiple pillars — match the one most directly violated.'
  },
  {
    sec:'CH-2 · Cybersecurity Basics (CIA)',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> Cybersecurity = People + Technology + Processes. Removing any one of these still gives effective security.`,
    ans:false,
    explain:`FALSE. The lecture\'s formula explicitly requires all three. Untrained <b>people</b> can leak credentials; missing <b>technology</b> (firewalls, AV) leaves systems exposed; bad <b>processes</b> create operational gaps. The weakest link defines the security posture.`,
    trap:'A common exam trap: people think technology alone is enough.'
  },
  {
    sec:'CH-2 · Cybersecurity Basics (CIA)',
    type:'mcq', diff:'medium',
    text:`Which of the following is best described as <strong>Phishing</strong> rather than Malware?`,
    opts:[
      'A worm that propagates through OS vulnerabilities',
      'A fake email that imitates a bank and asks the user for their password',
      'A program that secretly logs every keystroke',
      'A virus that infects executable files'
    ],
    ans:1,
    explain:`Phishing is <b>social engineering</b>: tricking a human into revealing credentials or clicking a malicious link. The other options are all malware (worm, keylogger spyware, virus).`,
    trap:'Phishing may deliver malware, but the attack itself is human deception.'
  },
  {
    sec:'CH-2 · Cybersecurity Basics (CIA)',
    type:'mcq', diff:'hard',
    text:`The "<strong>attack surface</strong>" of a system refers to:`,
    opts:[
      'The list of users who have admin privileges',
      'The total set of points (interfaces, services, accounts, code paths) where an attacker can try to enter or extract data',
      'Only the physical hardware exposed to the public',
      'The amount of disk space available for malware'
    ],
    ans:1,
    explain:`The attack surface is the sum of all entry/exit points an attacker could exploit — open ports, exposed APIs, user inputs, third-party libraries, physical access points, employee accounts. Reducing the attack surface is a primary defensive goal.`,
    trap:'It is not just network-facing — it includes software, hardware, and people.'
  },
  {
    sec:'CH-2 · Cybersecurity Basics (CIA)',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> A technical breach that leaks financial records affects <em>Confidentiality</em> only — it has nothing to do with <em>Integrity</em> or <em>Availability</em>.`,
    ans:false,
    explain:`FALSE. A breach often cascades: leaked records (Confidentiality), tampered transactions (Integrity), and service downtime during incident response (Availability). Real breaches usually impact more than one pillar.`,
    trap:'CIA pillars are not isolated buckets — incidents typically span multiple.'
  },

  /* ====================== SEC-2 · Advanced Classical Ciphers ====================== */
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'mcq', diff:'easy',
    text:`<strong>ROT13</strong> is a special case of which cipher?`,
    opts:[
      'Vigenère cipher with keyword "ROT13"',
      'Caesar cipher with a fixed key of k = 13',
      'Playfair cipher using a 5×5 matrix',
      'One-time pad with a 13-character key'
    ],
    ans:1,
    explain:`ROT13 is literally Caesar with <b>k = 13</b>. Because the English alphabet has 26 letters, shifting by 13 twice returns to the original, so encryption and decryption are the same operation.`,
    trap:'The fact that encrypt = decrypt is a property of k=13 mod 26, not a separate algorithm.'
  },
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> Applying ROT13 twice to a message gives back the original plaintext.`,
    ans:true,
    explain:`TRUE. 13 + 13 = 26 ≡ 0 (mod 26). So ROT13(ROT13(M)) = M. This is the famous self-inverse property of ROT13.`,
    trap:'It only works because 13 is exactly half of 26 — it would not hold for any other key.'
  },
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'fill', diff:'medium',
    text:`Encrypt the word <strong>"HELLO"</strong> using <em>ROT13</em>. Ciphertext = ____________ .`,
    blanks:['uryyb','URYYB'],
    explain:`H→U, E→R, L→Y, L→Y, O→B → <b>URYYB</b>. Each letter shifts 13 places forward (wrapping around the alphabet).`,
    trap:'L+13 = 11+13 = 24 → Y, not Z.'
  },
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'mcq', diff:'medium',
    text:`In the <strong>Playfair cipher</strong>, the key is arranged in a:`,
    opts:[
      '4×4 matrix of digits',
      '5×5 matrix of letters (usually merging I and J)',
      '8×8 matrix used for block encryption',
      '26-character linear lookup table'
    ],
    ans:1,
    explain:`Playfair fills a <b>5×5 letter matrix</b> (25 cells) starting with the unique letters of the keyword followed by the remaining alphabet. To fit 26 letters into 25 cells, <b>I and J are merged</b>.`,
    trap:'5×5 = 25 cells, so one letter must be merged — traditionally I and J.'
  },
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'mcq', diff:'hard',
    text:`In Playfair encryption, when the two plaintext letters of a digram fall in the <strong>same row</strong> of the matrix, the rule is:`,
    opts:[
      'Replace each letter with the letter immediately to its right (wrap to the start of the row)',
      'Replace each letter with the letter immediately below it (wrap to the top of the column)',
      'Swap their column positions to form a rectangle',
      'Insert an X between them and repeat the encryption'
    ],
    ans:0,
    explain:`<b>Same row rule:</b> shift each letter one position to the right, wrapping to the start of the row. The "same column" rule moves down with wrap. The "rectangle" rule swaps columns when letters are in different rows and columns.`,
    trap:'There are three Playfair rules — same row, same column, and rectangle. Match each to the correct geometry.'
  },
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> Before encryption, Playfair pairs the plaintext into digrams. If a digram contains two identical letters (e.g. "LL"), a filler letter such as <em>X</em> is inserted between them.`,
    ans:true,
    explain:`TRUE. Playfair operates on pairs of letters. Identical pairs (e.g. "LL", "EE") would map to the same ciphertext pair and leak information, so a filler (usually X) is inserted: "HELLO" → "HE LX LO". If the message ends in an odd letter, X is appended.`,
    trap:'The filler is also added at the end if the message length is odd.'
  },
  {
    sec:'SEC-2 · Advanced Classical Ciphers',
    type:'match', diff:'hard',
    text:`Match each <strong>Playfair situation</strong> with the correct rule applied.`,
    pairs:[
      {L:'Both letters in the same row',                R:'Take the letter to the right of each (wrap)'},
      {L:'Both letters in the same column',             R:'Take the letter below each (wrap)'},
      {L:'Letters in different rows AND columns',       R:'Form a rectangle and swap columns'},
      {L:'Digram contains two identical letters',       R:'Insert a filler letter (X) between them'}
    ],
    explain:`Same row → shift right. Same column → shift down. Rectangle → swap columns (rows stay the same). Identical pair → split with filler X.`,
    trap:'The "rectangle" rule swaps columns, not rows.'
  },

  /* ====================== 🧠 TRICKY / MIXED · Lectures 1–4 ====================== */
  {
    sec:'🧠 Tricky · CH-1 · Computers & Networks',
    type:'mcq', diff:'hard',
    text:`A university links 4 buildings on the same campus using fibre and a central switch room. Each building internally uses Wi-Fi. The <em>overall</em> network is best classified as a:`,
    opts:['PAN','LAN','MAN','WAN'],
    ans:1,
    explain:`Even with multiple buildings, if it stays within a single <b>campus</b> under one administration, it is still a <b>LAN</b> (sometimes called a campus-LAN). MAN spans an entire city across multiple independent sites.`,
    trap:'"Multiple buildings" does NOT automatically upgrade a LAN to a MAN — geography and administration matter.'
  },
  {
    sec:'🧠 Tricky · CH-1 · Computers & Networks',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> RAM is considered <em>permanent</em> storage because data written to it persists even after the computer is switched off.`,
    ans:false,
    explain:`FALSE. RAM is <b>volatile</b> — its contents are lost when power is removed. Permanent (non-volatile) storage = HDD, SSD, ROM, flash.`,
    trap:'RAM is fast and read/write, but speed ≠ persistence.'
  },
  {
    sec:'🧠 Tricky · CH-1 · Computers & Networks',
    type:'mcq', diff:'hard',
    text:`In a <strong>Mesh</strong> topology with <em>n = 6</em> devices fully interconnected, the total number of direct links required is:`,
    opts:['6','12','15','30'],
    ans:2,
    explain:`Full mesh links = n(n−1)/2 = 6·5/2 = <b>15</b>. This explains why mesh is rarely used at scale — links grow quadratically.`,
    trap:'n(n−1) = 30 counts each link twice (once per endpoint). Divide by 2.'
  },
  {
    sec:'🧠 Tricky · CH-1 · Computers & Networks',
    type:'fill', diff:'hard',
    text:`In the IPO model, a <em>scanner</em> is an <strong>Input</strong> device, a <em>printer</em> is an <strong>Output</strong> device, but a <em>touch-screen</em> performs both Input and ____________ .`,
    blanks:['output','Output','OUTPUT'],
    explain:`A touch-screen accepts user touches (<b>Input</b>) and also displays the GUI (<b>Output</b>) — making it a dual-role I/O device.`,
    trap:'Do not confuse storage with output — the screen does not store, it displays.'
  },

  {
    sec:'🧠 Tricky · SEC-1 · Encryption Basics',
    type:'fill', diff:'hard',
    text:`Decrypt the Caesar ciphertext <strong>"WKLV LV IXQ"</strong> with key <em>k = 3</em>. Plaintext = ____________ .`,
    blanks:['this is fun','THIS IS FUN','This is fun'],
    explain:`P = (C − 3) mod 26: W→T, K→H, L→I, V→S | L→I, V→S | I→F, X→U, Q→N ⇒ <b>"THIS IS FUN"</b>.`,
    trap:'Subtract the key when decrypting — adding it gives nonsense.'
  },
  {
    sec:'🧠 Tricky · SEC-1 · Encryption Basics',
    type:'mcq', diff:'hard',
    text:`How many <em>useful</em> distinct keys does the Caesar cipher have over the 26-letter English alphabet?`,
    opts:['24','25','26','27'],
    ans:1,
    explain:`Keys k ∈ {1,2,…,25} give real substitution. k=0 and k=26 both leave the text unchanged. So there are exactly <b>25</b> useful keys — and a brute-force attacker can try them all in a fraction of a second.`,
    trap:'k=0 is mathematically valid but cryptographically useless.'
  },
  {
    sec:'🧠 Tricky · SEC-1 · Encryption Basics',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> A transposition cipher changes the <em>frequency</em> of each letter in the ciphertext compared with the plaintext.`,
    ans:false,
    explain:`FALSE. Transposition only <b>rearranges positions</b> — every letter that appeared in the plaintext still appears, with the same frequency. That is exactly why frequency analysis can detect transposition ciphers.`,
    trap:'Substitution changes frequencies (monoalphabetic preserves the shape of the distribution but maps letters). Pure transposition does not change counts at all.'
  },
  {
    sec:'🧠 Tricky · SEC-1 · Encryption Basics',
    type:'mcq', diff:'hard',
    text:`Kerckhoffs\'s principle states that a cryptosystem should remain secure even if:`,
    opts:[
      'The plaintext is known to the attacker',
      'The algorithm itself is publicly known — only the key must remain secret',
      'The key is shorter than the message',
      'The message is sent over an encrypted channel'
    ],
    ans:1,
    explain:`Kerckhoffs (1883): security must depend on the <b>secrecy of the key</b>, not the secrecy of the algorithm. "Security through obscurity" is considered weak.`,
    trap:'Modern ciphers (AES, RSA) are fully public — their strength lies entirely in key secrecy and key length.'
  },

  {
    sec:'🧠 Tricky · CH-2 · CIA Triad',
    type:'mcq', diff:'hard',
    text:`An attacker silently modifies the "amount" field of bank transfers from 100 → 10,000 without leaking customer data. Which CIA pillar is <em>primarily</em> violated?`,
    opts:['Confidentiality','Integrity','Availability','Authentication'],
    ans:1,
    explain:`Data is being <b>altered</b> in transit/storage without authorisation → <b>Integrity</b> failure. Confidentiality is intact (no data leaked); Availability is intact (system still works).`,
    trap:'Authentication is a control, not a CIA pillar in the classical triad.'
  },
  {
    sec:'🧠 Tricky · CH-2 · CIA Triad',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> Strong encryption alone is sufficient to guarantee all three CIA pillars.`,
    ans:false,
    explain:`FALSE. Encryption mainly protects <b>Confidentiality</b> (and with MACs/signatures, Integrity). It does <b>not</b> protect Availability — an encrypted system can still be taken down by DDoS, power loss, or ransomware.`,
    trap:'Encryption ≠ security. It is one control among many.'
  },
  {
    sec:'🧠 Tricky · CH-2 · CIA Triad',
    type:'match', diff:'hard',
    text:`Match each <strong>defensive control</strong> with the CIA pillar it primarily supports.`,
    pairs:[
      {L:'AES-256 disk encryption',           R:'Confidentiality'},
      {L:'SHA-256 hash + digital signature',  R:'Integrity'},
      {L:'Redundant servers + load balancer', R:'Availability'},
      {L:'Role-based access control (RBAC)',  R:'Confidentiality'}
    ],
    explain:`Encryption hides data (C). Hashes/signatures detect tampering (I). Redundancy keeps services up (A). RBAC restricts who can read data (C).`,
    trap:'RBAC also indirectly supports Integrity, but its primary purpose is to limit access — i.e. Confidentiality.'
  },

  {
    sec:'🧠 Tricky · SEC-2 · Advanced Classical',
    type:'fill', diff:'hard',
    text:`Using the Playfair keyword <strong>"MONARCHY"</strong>, the 5×5 matrix begins:<br><code>M O N A R / C H Y B D / E F G I/J K / L P Q S T / U V W X Z</code><br>Encrypt the digram <strong>"HE"</strong>. Ciphertext digram = ____________ .`,
    blanks:['fc','FC'],
    explain:`H is at (row 2, col 2). E is at (row 3, col 1). Different rows AND different columns → rectangle rule: take the letter in the same row but the other letter\'s column. H→<b>F</b> (row 2, col 1). E→<b>C</b> (row 3, col 2). Digram = <b>FC</b>.`,
    trap:'Rectangle rule swaps COLUMNS, not rows. The row of each letter stays the same.'
  },
  {
    sec:'🧠 Tricky · SEC-2 · Advanced Classical',
    type:'mcq', diff:'hard',
    text:`Why does Playfair merge <strong>I and J</strong> into a single cell?`,
    opts:[
      'I and J sound identical in English',
      'The 5×5 matrix has only 25 cells, but the alphabet has 26 letters — one pair must share',
      'J was not part of the Latin alphabet when Playfair was invented',
      'It increases the key space'
    ],
    ans:1,
    explain:`5 × 5 = 25 cells, but English has 26 letters. One pair must share a cell — historically <b>I/J</b> (sometimes U/V). It is a structural necessity of the 5×5 grid, not a linguistic choice.`,
    trap:'It does not increase the key space — it actually reduces it slightly.'
  },
  {
    sec:'🧠 Tricky · SEC-2 · Advanced Classical',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> ROT13 protects email content from a determined attacker because the shift value is hidden.`,
    ans:false,
    explain:`FALSE. ROT13 has <b>no key</b> at all — the shift is always 13 and publicly known. It is used only for obfuscation (e.g. hiding spoilers), never for real security.`,
    trap:'No key = no security. ROT13 is a convention, not encryption.'
  },
  {
    sec:'🧠 Tricky · SEC-2 · Advanced Classical',
    type:'mcq', diff:'hard',
    text:`A Vigenère-style cipher with a key length equal to the message length, using a truly random non-reused key, is known as:`,
    opts:[
      'Caesar cipher',
      'Playfair cipher',
      'One-Time Pad (OTP) — proven information-theoretically secure',
      'Columnar transposition'
    ],
    ans:2,
    explain:`When key length = message length, the key is truly random, and never reused, the result is the <b>One-Time Pad</b> — the only cipher mathematically proven unbreakable (Shannon, 1949). Reusing the key destroys this property entirely.`,
    trap:'The OTP is unbreakable only under those three strict conditions. In practice, key distribution makes it impractical.'
  },

  /* ============ MASTER SET (full course) ============ */


  // ── 1 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`In symmetric encryption the <strong>identity property</strong> states that D<sub>k</sub>(E<sub>k</sub>(M)) = M.<br>Which of the following correctly applies the identity to DES?`,
    trap:'Students confuse the identity with AES, or think 3DES changes the identity.',
    opts:[
      'D<sub>k1</sub>(E<sub>k2</sub>(M)) = M, where k1 ≠ k2',
      'D<sub>k</sub>(E<sub>k</sub>(M)) = M, using the same 56-bit key for both operations',
      'D<sub>k</sub>(E<sub>k</sub>(M)) = C, because decryption produces ciphertext',
      'D<sub>k</sub>(E<sub>k</sub>(M)) = M only when block size is 128 bits'
    ],
    ans:1,
    explain:`DES is a <em>symmetric</em> algorithm — the same key K is used for both encryption and decryption. The identity Dk(Ek(M))=M holds. DES uses a 56-bit key and 64-bit block. Options A and D are traps: different keys → asymmetric; 128-bit block → AES, not DES.`
  },

  // ── 2 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> In asymmetric encryption, the decryption key (private key) <em>can</em> be calculated from the encryption key (public key) if you have enough computational power and time.`,
    trap:'Sounds true — "enough time and power" fools students into thinking brute-force can always derive it.',
    ans:false,
    explain:`FALSE. The lecture explicitly states: "Decryption key <em>cannot</em> be calculated from encryption key in any reasonable amount of time." The mathematical trapdoor problems (e.g., integer factorisation in RSA) make this computationally infeasible — it is not merely a matter of having "more" resources.`
  },

  // ── 3 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`A student says: <em>"The Caesar Cipher is an <strong>asymmetric</strong> cipher because the encryption key (shift forward) is different from the decryption key (shift backward)."</em><br>Is the student correct?`,
    trap:'"Different operations" makes it sound asymmetric — but the KEY VALUE is the same.',
    opts:[
      'Yes — because encrypting shifts forward and decrypting shifts backward',
      'Yes — because public and private keys are involved',
      'No — the same key value n is used for both; the algorithm is symmetric',
      'No — Caesar Cipher has no key at all'
    ],
    ans:2,
    explain:`The <em>key</em> is the shift value n. Both encryption E=(x+n) mod 26 and decryption D=(x−n) mod 26 use the <strong>same n</strong>. Performing the inverse operation does not make a cipher asymmetric. The Caesar Cipher is a classic symmetric cipher.`
  },

  // ── 4 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`Encrypt the word <strong>"LUXOR"</strong> using Caesar Cipher with shift <em>k = 3</em>.<br>(A=0, B=1, … Z=25, shift forward)`,
    trap:'Students often forget to wrap Z → wrap-around letters like X, Y, Z trap nearly everyone.',
    opts:['OXARU', 'OXAUR', 'OXBUR', 'NXZQR'],
    ans:0,
    explain:`L(11)+3=O(14), U(20)+3=X(23), X(23)+3=A(26 mod 26=0), O(14)+3=R(17), R(17)+3=U(20) → <strong>OXARU</strong>. The classic trap: X+3 wraps to A (not AA or XYZ), because (23+3) mod 26 = 0 = A.`
  },

  // ── 5 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> A 64-bit key has <em>exactly twice</em> the key space of a 63-bit key.`,
    trap:'Students think "1 more bit = a little more security" and answer False.',
    ans:true,
    explain:`TRUE. 2⁶⁴ = 2 × 2⁶³. Each additional bit <strong>doubles</strong> the key space. This is stated directly in the lecture: "Each additional bit added to the key length doubles the security." So going from 63-bit to 64-bit exactly doubles the number of possible keys.`
  },

  // ── 6 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`A cryptanalyst knows the algorithm used, and also has access to several <strong>pairs of chosen ciphertexts and their corresponding plaintexts</strong>.<br>Which attack type BEST describes this?`,
    trap:'"Chosen ciphertext" and "known plaintext" sound equally plausible here — students confuse who is doing the choosing.',
    opts:[
      'Ciphertext-only attack',
      'Known plaintext attack — because the plaintext is known',
      'Chosen ciphertext attack — because the ciphertext was selected and plaintext was obtained',
      'Chosen plaintext attack — because both are available'
    ],
    ans:2,
    explain:`When the <em>attacker selects ciphertext</em> and obtains the corresponding plaintext, that is a <strong>Chosen Ciphertext</strong> attack. The "Known Plaintext" attack (option B) applies when pairs are observed, not chosen. The direction of choosing matters: ciphertext → plaintext = chosen ciphertext; plaintext → ciphertext = chosen plaintext.`
  },

  // ── 7 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'fill', diff:'hard',
    text:`Decrypt the ciphertext <strong>"EASY TO BREAK"</strong> using Caesar Cipher with a shift of <em>−2</em> applied during <em>cryptanalysis</em>.<br>According to the lecture example, the original message was: <code>__________</code>`,
    blanks:['gcua vq dtgcm','GCUA VQ DTGCM'],
    explain:`This is REVERSED from the lecture example! The lecture shows that "GCUA VQ DTGCM" decrypts (shift −2) to "EASY TO BREAK". The trap: the question gives you the PLAINTEXT and asks for the CIPHERTEXT — i.e. encrypt "EASY TO BREAK" with shift +2. E→G, A→C, S→U, Y→A (26 mod 26 used). Answer: <strong>GCUA VQ DTGCM</strong>.`,
  },

  // ── 8 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`Which statement about <strong>3DES</strong> is <em>FALSE</em>?`,
    trap:'Every option has a grain of truth — students must spot which one is actually wrong.',
    opts:[
      '3DES applies the DES algorithm three times on each block',
      '3DES is a symmetric block cipher',
      '3DES uses a 64-bit block size, same as DES',
      '3DES uses a 128-bit block size, making it stronger than DES'
    ],
    ans:3,
    explain:`Option D is FALSE. 3DES does NOT use a 128-bit block size. It still uses DES's original <strong>64-bit block size</strong>. The extra security of 3DES comes from applying DES three times (increasing effective key length), not from changing the block size. AES uses 128-bit blocks — a common trap conflation.`
  },

  // ── 9 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> In the complexity measures of a cryptanalytic attack, if the <em>data complexity</em> is extremely high but the <em>processing complexity</em> and <em>storage requirements</em> are both very low, then the attack is considered <em>difficult</em> to perform.`,
    trap:'Students think "high data complexity = hard attack" without recalling the minimum rule.',
    ans:false,
    explain:`FALSE. The lecture states: "the complexity of an attack is taken to be the <strong>minimum</strong> of the three factors." If processing and storage are both very low, the attack is considered <em>easy</em> — regardless of data complexity being high. The weakest link determines feasibility.`
  },

  // ── 10 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`Using the Caesar Cipher with <strong>k = 3 to the LEFT</strong> (as in the lecture example), what is the ciphertext for the letter <strong>"A"</strong>?`,
    trap:`Many students pick D thinking "shift left by 3" means the ciphertext row starts at D (confusing left-shift with right-shift). But shifting LEFT by 3 means subtracting 3: A(0) − 3 = −3 mod 26 = 23 = X.`,
    opts:['X', 'D', 'C', 'B'],
    ans:0,
    explain:`Shifting <em>left</em> by k=3 means applying the decryption formula direction: (x − 3) mod 26. For A: (0 − 3) mod 26 = −3 mod 26 = <strong>23 = X</strong>. <br><br>The confusion: the lecture table heading says "k=3 to left" and shows the ciphertext row as D,E,F,G… — but that table represents a <em>right-shift</em> (encryption adds 3). A left-shift (subtracting 3) gives A→X. If the question said "k=3 to the RIGHT", the answer would be D.`
  },

  // ── 11 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`Which of the following is the <em>correct</em> formulation of a <strong>Cryptanalyst's primary goal</strong>?`,
    trap:'"Recover the message" sounds correct but the lecture specifies the KEY is the true goal.',
    opts:[
      'Recover the original plaintext message as quickly as possible',
      'Identify the encryption algorithm being used',
      'Recover the encryption key, not just the message',
      'Prove that the ciphertext cannot be broken'
    ],
    ans:2,
    explain:`The lecture is explicit: "The main objective is to <strong>recover key</strong> not just message." Once the key is recovered, ALL future messages can be decrypted — making key recovery far more valuable than decoding a single message.`
  },

  // ── 12 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> AES supports a key size of <em>512 bits</em>, which gives it higher security than its 256-bit mode.`,
    trap:'AES is known to be strong — students may assume "more = exists" without checking the actual spec.',
    ans:false,
    explain:`FALSE. AES supports key sizes of <strong>128, 192, and 256 bits only</strong>. There is no 512-bit AES mode. The trap is assuming that because larger keys are better, AES must offer them — but the standard is fixed at those three sizes.`
  },

  // ── 13 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`At <strong>10⁶ decryptions per microsecond</strong>, a brute-force attack on a <strong>56-bit key</strong> takes approximately <em>10.01 hours</em>.<br>At the same rate, a <strong>32-bit key</strong> takes approximately:`,
    trap:'Students multiply or add blindly — they must apply the "halving per bit removed" principle.',
    opts:[
      'About 5 hours',
      '2.15 milliseconds',
      '35.8 minutes',
      '1142 years'
    ],
    ans:1,
    explain:`From the lecture table: 32-bit key at 10⁶ decryptions/µs = <strong>2.15 milliseconds</strong>. The key space is 2³² ≈ 4.3×10⁹. At 10⁶ per µs = 10¹² per second: 4.3×10⁹ / 10¹² ≈ 0.00215 seconds = 2.15 ms. "35.8 minutes" is for 1 decryption/µs (the trap option — mixing up the two columns).`
  },

  // ── 14 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`For <strong>digital signatures</strong>, how are messages encrypted and decrypted in asymmetric cryptography?`,
    trap:'The reverse of normal encryption — most students get this backwards.',
    opts:[
      'Encrypted with the PUBLIC key, decrypted with the PRIVATE key (same as normal encryption)',
      'Encrypted with the PRIVATE key, decrypted with the PUBLIC key',
      'Encrypted with the PRIVATE key, decrypted with the PRIVATE key (symmetric exception)',
      'No encryption is used — only a hash is computed'
    ],
    ans:1,
    explain:`For <strong>digital signatures</strong>, the sender encrypts with their <strong>private key</strong> and anyone can verify (decrypt) using the <strong>public key</strong>. This is the REVERSE of standard confidential messaging where the public key encrypts. The trap is that option A describes normal encryption — students confuse the two use-cases.`
  },

  // ── 15 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'fill', diff:'hard',
    text:`Using the Caesar decryption formula D<sub>n</sub> = (x − n) mod 26, decrypt the letter <strong>"A"</strong> (x = 0) with key n = 5.<br>Write the numeric result, then the corresponding letter: <code>__</code>`,
    blanks:['v','V'],
    explain:`D = (0 − 5) mod 26 = −5 mod 26 = <strong>21</strong>. In mod arithmetic, −5 + 26 = 21. Letter 21 = <strong>V</strong>. The classic trap: students compute (0−5)=−5 and either stop there or say "invalid", forgetting that mod 26 wraps negatives back into range.`
  },

  // ── 16 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'match', diff:'medium',
    text:`Match each <em>attack type</em> on the LEFT with its <em>defining characteristic</em> on the RIGHT.<br><strong>Trap:</strong> Chosen-Plaintext and Known-Plaintext are deliberately swapped in similar wording.`,
    pairs:[
      { L:'Ciphertext-Only',   R:'Attacker knows only the algorithm and ciphertext; uses statistics' },
      { L:'Known Plaintext',   R:'Attacker has observed pairs of plaintext & ciphertext (not chosen)' },
      { L:'Chosen Plaintext',  R:'Attacker selects specific plaintext and obtains the ciphertext' },
      { L:'Chosen Ciphertext', R:'Attacker selects specific ciphertext and obtains the plaintext' },
      { L:'Chosen Text',       R:'Attacker can select either plaintext or ciphertext to process' },
    ],
    explain:`The key distinction: "Observed" pairs → Known Plaintext. "Attacker selects" → Chosen. Direction chosen: plaintext→ciphertext = Chosen Plaintext; ciphertext→plaintext = Chosen Ciphertext. Chosen Text = both directions freely.`
  },

  // ── 17 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> A Stream Cipher is more appropriate than a Block Cipher when encrypting a single, fixed-length email message.`,
    trap:'Stream ciphers sound "better" in general — but the lecture specifies use-cases.',
    ans:false,
    explain:`FALSE. The lecture states Block Ciphers are "used for a single message" while Stream Ciphers are "used if data is a constant stream of information." A fixed-length email = a single message → <strong>Block Cipher</strong> is the appropriate choice.`
  },

  // ── 18 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`The lecture states the key space for a 26-character permutation cipher is <strong>26! = 4×10²⁶</strong>.<br>At 10⁶ decryptions per microsecond, cracking it takes approximately <em>6.4×10⁶ years</em>.<br>A student claims: <em>"This is weaker than a 128-bit AES key."</em> Is the student correct?`,
    trap:'26! is a huge number, but 2¹²⁸ is astronomically larger. Students may assume 10⁶ years is "safe enough" and say False.',
    opts:[
      'No — 26! ≈ 4×10²⁶ is larger than 2¹²⁸ ≈ 3.4×10³⁸, so the permutation is stronger',
      'Yes — 2¹²⁸ ≈ 3.4×10³⁸ is far larger than 26! ≈ 4×10²⁶, so AES-128 has a bigger key space',
      'No — both are computationally infeasible so they are equivalent in security',
      'Yes — but only because AES uses a more modern algorithm'
    ],
    ans:1,
    explain:`The student is <strong>correct</strong>. 2¹²⁸ ≈ 3.4×10³⁸ >> 26! ≈ 4×10²⁶. AES-128 has roughly 10¹² times more possible keys than a 26-character permutation. The lecture table shows the 26-character permutation takes only 6.4×10⁶ years at 10⁶ decryptions/µs, vs 5.4×10¹⁸ years for AES-128 — a massive difference.`
  },

  // ── 19 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`Which of the following is <em>NOT</em> a valid symmetric algorithm type according to the lecture?`,
    trap:'All four options sound plausible — one is a made-up hybrid term.',
    opts:[
      'Block cipher — encrypts fixed-size blocks (e.g. 64 or 128 bits)',
      'Stream cipher — encrypts data one bit or byte at a time',
      'Hybrid cipher — encrypts using both symmetric and asymmetric keys simultaneously',
      'Both A and B are valid symmetric algorithm types'
    ],
    ans:2,
    explain:`The lecture defines exactly <strong>two types</strong> of symmetric algorithms: Block Ciphers and Stream Ciphers. "Hybrid cipher" is not mentioned as a symmetric algorithm type in the lecture. While hybrid encryption exists in practice (e.g. TLS), it is not a category of symmetric algorithm — it combines both paradigms, not a subtype of symmetric encryption.`
  },

  // ── 20 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`A cryptanalyst has ciphertext "HFY" and suspects the original message is a 3-letter English word. Using <strong>brute-force</strong> on a Caesar Cipher:<br>On <em>average</em>, how many keys must be tried before finding the correct plaintext?`,
    trap:'Students answer 26 (full key space) or 3 (the actual key value) — but the answer is 13 (half on average).',
    opts:[
      '3 — because k=5 and you try 1,2,3',
      '26 — you must try all possible shifts',
      '13 — on average, half of all possible keys must be tried',
      '1 — brute-force always finds the key on the first try'
    ],
    ans:2,
    explain:`The lecture states: "On average, <strong>half</strong> of all possible keys must be tried to achieve success." Since Caesar Cipher has 26 possible keys, the average number of attempts is 26/2 = <strong>13</strong>. Students confuse "worst case" (26) with "average case" (13), or confuse the actual key value (5) with the search count.`
  },

  // ════════════════════════════════════════════════════════════════
  // ── LECTURE 8 — Cyberattacks & Vulnerabilities Part II ──────────
  // ════════════════════════════════════════════════════════════════

  // ── 21 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`In a <strong>MITM attack</strong>, the hacker intercepts communication between a user and a web server.<br>Which statement BEST describes what "Man-in-the-Middle" means?`,
    trap:'"Without any knowledge" applies to BOTH parties — students forget the server is also unaware, only flagging the user.',
    opts:[
      'The hacker is physically located between the user and the server',
      'The hacker intercepts the connection without the knowledge of either the user OR the server',
      'The hacker only intercepts the user\'s side of communication',
      'The hacker must be on the same network as the server'
    ],
    ans:1,
    explain:`The lecture states the hacker intercepts "without any knowledge of <strong>both</strong> user and server." Both parties believe they are communicating directly with each other — neither the user nor the server is aware of the interception. Options A and D describe physical/network constraints that are not part of the definition.`
  },

  // ── 22 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> DNS Spoofing works by creating a fake copy of a real website, tricking users into entering their credentials on the fake site.`,
    trap:'This sounds exactly like DNS Spoofing — but it is actually the definition of HTTP Spoofing.',
    ans:false,
    explain:`FALSE. This is the definition of <strong>HTTP Spoofing</strong> (creating a fake copy of a real website). <strong>DNS Spoofing</strong> manipulates the internet's "phonebook" (DNS records) to redirect your computer to a fake website by injecting a fake DNS entry — the attack is at the DNS resolution layer, not the website-copying layer.`
  },

  // ── 23 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`An attacker sends a packet with the source IP address set to <em>172.0.0.5</em>, which belongs to a trusted internal server, when the real sender is <em>10.0.0.99</em>. Which MITM sub-type is this?`,
    trap:'Students confuse IP Spoofing with DNS Spoofing — both manipulate addresses, but at different layers.',
    opts:[
      'DNS Spoofing — because a domain address is being faked',
      'HTTP Spoofing — because a web server address is faked',
      'IP Spoofing — because the source IP address in network packets is manipulated',
      'SSL Hacking — because the packet is encrypted'
    ],
    ans:2,
    explain:`<strong>IP Spoofing</strong>: the attacker manipulates the <em>source IP address</em> in network packets to make them appear to come from a trusted source. DNS Spoofing targets domain-name-to-IP mapping (the phonebook). The key distinction: IP Spoofing tampers with packet headers; DNS Spoofing tampers with the resolution database.`
  },

  // ── 24 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`In the lecture's MITM diagram (Alice, Bob, Chris), Bob sends money to the wrong account because:<br>Chris replaced <strong>___</strong> with <strong>___</strong>.`,
    trap:'Students mix up which substitution happened — Chris replaced Alice\'s account with his own, not Bob\'s key with his own (that was the earlier step).',
    opts:[
      'Bob\'s public key → Chris\'s public key',
      'Alice\'s account number → Chris\'s account number',
      'Alice\'s message → a completely new message',
      'Bob\'s bank details → Alice\'s bank details'
    ],
    ans:1,
    explain:`According to the lecture diagram: Chris intercepts Alice's message (containing her account 0245985), <strong>replaces Alice's account number with his own account (5895420)</strong>, and forwards it to Bob. Bob — believing he received Alice's real account — sends money to Chris's account instead. The key substitution was the account number, not the key (key replacement was a separate earlier step enabling the interception).`
  },

  // ── 25 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> SSL Hacking (SSL Hijacking) is a MITM attack in which the attacker exploits weaknesses in SSL/TLS to intercept communication between a user and a website — and the lecture diagram shows the attacker answers the user with <em>https://</em> (secure).`,
    trap:'The whole point of SSL hijacking is the attacker DOWNGRADES the connection — they answer with http://, not https://.',
    ans:false,
    explain:`FALSE. In the lecture's SSL Hacking diagram: the user requests <em>https://abc.com</em> (step 1) → attacker forwards to server (step 2) → server responds with <em>https://abc.com</em> (step 3) → but the <strong>attacker answers the user with <em>http://</em> (insecure)</strong> (step 4). This downgrade from HTTPS to HTTP is the core of SSL stripping — the attacker has a secure channel to the server but an insecure one to the user.`
  },

  // ── 26 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`Which of the following SQL injection payloads from the lecture would successfully bypass a login form that runs:<br><code>SELECT * FROM users WHERE username = '[input]'</code>`,
    trap:"Students may pick a valid-looking username string — the correct answer exploits the OR '1'='1' tautology.",
    opts:[
      `<code>admin</code> — because admin is always in the database`,
      `<code>' OR '1'='1</code> — because '1'='1' is always TRUE, bypassing the WHERE clause`,
      `<code>DROP TABLE users</code> — because it deletes the table and grants access`,
      `<code>SELECT * FROM users</code> — because it retrieves all users directly`
    ],
    ans:1,
    explain:`The lecture example shows the original query <code>WHERE username = 'user'</code> replaced with <code>WHERE username = '' OR '1'='1'</code>. Since <strong>'1'='1' is always TRUE</strong>, the WHERE condition is always satisfied — every row is returned and the attacker logs in without a valid username. Option C (DROP TABLE) would crash the database, not grant access. Options A and D are not injections.`
  },

  // ── 27 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> According to the lecture, Spamming always has malicious intent — it is always used to spread malware, viruses, or phishing content.`,
    trap:'Spam is annoying but not ALWAYS malicious — bulk junk mail with no malware is still spam.',
    ans:false,
    explain:`FALSE. The lecture defines spamming as sending <em>junk mails and messages in bulk without permission</em>. It states hackers <strong>also</strong> use spamming for malware/viruses/phishing — meaning spam can be malicious, but it is not <em>always</em> malicious. Spam includes unsolicited commercial advertising, irrelevant content, and junk mail which are not inherently malicious even if unwanted.`
  },

  // ── 28 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`According to the lecture's CIA mind map, a <strong>Spamming</strong> attack affects which of the three CIA triad properties?`,
    trap:'Students pick Confidentiality because spam feels like a privacy issue — but the mind map is precise.',
    opts:[
      'Confidentiality (C) only',
      'Integrity (I) only',
      'Availability (A) only',
      'Confidentiality (C) and Integrity (I)'
    ],
    ans:2,
    explain:`According to the lecture's CIA mind map: Spamming = C: <strong>No</strong>, I: <strong>No</strong>, A: <strong>Yes</strong>. Spamming overloads inboxes or systems, <em>reducing availability</em>. It does NOT compromise confidentiality or integrity directly. Students confuse spam (volume attack) with phishing (which targets confidentiality).`
  },

  // ── 29 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`A Zero-Day vulnerability is discovered on <strong>Monday</strong>. The attacker exploits it on <strong>Monday</strong>. The vendor patches it on <strong>Friday</strong>.<br>Was this a Zero-Day Exploitation?`,
    trap:'Students say "No" because the patch arrived later — but Zero-Day is defined by the exploit happening on/before the patch, when there are 0 days to fix it.',
    opts:[
      'No — because the vendor eventually released a patch',
      'No — because the attack happened on Monday, not on zero-day',
      'Yes — the exploit happened on the same day the vulnerability was known, before any patch existed',
      'Yes — but only if the patch was released within 24 hours'
    ],
    ans:2,
    explain:`<strong>Yes</strong>, this is a Zero-Day Exploitation. The lecture defines it as: "a vulnerability known exactly on the same day when malicious attacks exploit it — almost no time to patch up the vulnerability." The fact that a patch arrived later does not change the classification. At the time of the attack (Monday), there were <em>zero days</em> available for engineers to fix it.`
  },

  // ── 30 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`A hacker sends you an SMS saying: <em>"Your bank account is locked. Click here to verify: bit.ly/b4nk-secure"</em>.<br>What specific type of phishing attack is this?`,
    trap:`Students say "phishing" (generic) or "vishing" (voice) — but SMS-based phishing has its own specific name.`,
    opts:[
      'Vishing — because it involves a financial institution',
      'General phishing — because it is delivered digitally',
      'Smishing — because it is delivered via SMS text message',
      'Spamming — because it is an unsolicited message'
    ],
    ans:2,
    explain:`The lecture lists three phishing types: telephone calls = <strong>Vishing</strong>; emails = <strong>general phishing</strong>; SMS text messages = <strong>Smishing</strong>. Since this attack arrives via SMS, it is <strong>Smishing</strong>. "Vishing" requires a voice call. Confusing smishing with spamming is common — spam is bulk junk without targeting; smishing targets specific victims to steal credentials.`
  },

  // ── 31 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> According to the CIA mind map in the lecture, a <strong>Phishing</strong> attack <em>always</em> compromises all three: Confidentiality, Integrity, and Availability.`,
    trap:'Phishing targeting sensitive data feels like it hits everything — but the table shows Integrity is only "Sometimes" and Availability is No.',
    ans:false,
    explain:`FALSE. The lecture's mind map shows Phishing: C = <strong>Yes</strong>, I = <strong>Sometimes</strong>, A = <strong>No</strong>. Phishing mainly targets confidentiality (stealing passwords, credit cards). Integrity is only sometimes affected (if stolen credentials are used to modify data). Availability is generally not impacted by phishing. It does NOT always compromise all three.`
  },

  // ── 32 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`What is the key difference between <strong>Spoofing</strong> and <strong>Phishing</strong> according to the lecture's comparison slide?`,
    trap:'Both involve deception — students blur the two together. The distinction is whether the attacker hides their identity vs. tricks the victim into volunteering data.',
    opts:[
      'Spoofing uses emails; Phishing uses fake websites',
      'Spoofing tricks victims into providing data directly; Phishing uncovers data through malicious activities',
      'Spoofing uncovers sensitive information to conduct malicious activities; Phishing tricks victims into directly providing access to their personal data',
      'They are the same — both create fake identities to steal data'
    ],
    ans:2,
    explain:`The lecture's Spoofing vs. Phishing slide is precise: <strong>Spoofing</strong> = "uncovers sensitive information to conduct malicious activities" (the attacker fakes an identity/source); <strong>Phishing</strong> = "tricks victims into directly providing access to their personal data" (the victim willingly hands over data, believing the request is legitimate). Option B has the definitions reversed — a classic trap.`
  },

  // ── 33 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`According to the lecture, SQL Injection attacks most badly affect which THREE sectors?`,
    trap:'Government is included — students often pick "healthcare" or "military" which are not mentioned.',
    opts:[
      'Healthcare, military, and education websites',
      'IT banks, e-transaction websites, and government websites',
      'Social media, e-commerce, and financial institutions',
      'Cloud services, mobile apps, and retail websites'
    ],
    ans:1,
    explain:`The lecture explicitly states: "<strong>IT banks, e-transaction websites, and government websites</strong> were the top three fields badly affected by web application attacks predefined by SQL injection attacks." The other options — while plausible targets — are not mentioned in the lecture.`
  },

  // ── 34 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'medium',
    text:`<strong>TRUE or FALSE:</strong> Wi-Fi Eavesdropping can ONLY occur on public Wi-Fi networks — it cannot happen on private or home networks.`,
    trap:'"Public or unsecured" — students fixate on "public" and miss "unsecured", which includes poorly secured home/private networks.',
    ans:false,
    explain:`FALSE. The lecture states Wi-Fi Eavesdropping "can involve a hacker stealing data while on a <strong>public or unsecured</strong> Wi-Fi network." The word "unsecured" includes any network without proper security — including private home or office networks with weak or no encryption. It is not limited to public hotspots.`
  },

  // ── 35 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'match', diff:'hard',
    text:`Match each <strong>Lecture 8 attack type</strong> with its <em>precise definition</em> from the lecture.<br><strong>Trap:</strong> Phishing/Smishing/Vishing and Spoofing/Spamming definitions are deliberately mixed.`,
    pairs:[
      { L:'MITM Attack',         R:'Intercepts connection between user & server without knowledge of either party' },
      { L:'DNS Spoofing',        R:'Manipulates internet\'s "phonebook" to redirect users to a fake website' },
      { L:'SQL Injection',       R:'Appends malicious SQL command to a form field to break and replace original script' },
      { L:'Zero-Day Exploit',    R:'Exploits a vulnerability on the exact day it is discovered — zero time to patch' },
      { L:'Smishing',            R:'Phishing attack delivered via SMS text messages' },
    ],
    explain:`Key distinctions: MITM = interception; DNS Spoofing = phonebook manipulation; SQL Injection = form field SQL command; Zero-Day = same-day exploit with no patch time; Smishing = SMS-based phishing (not vishing=voice, not general phishing=email).`
  },

  // ── 36 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`The lecture states that in 2024, approximately <strong>361.6 billion emails</strong> were sent daily. This is compared to 14.5 billion in 2018.<br>A student says: <em>"This means spam has grown by about 25× in 6 years."</em> Is the student correct?`,
    trap:'The lecture gives total email figures — not spam-specific figures. Students assume all email growth = spam growth.',
    opts:[
      'Yes — 361.6 / 14.5 ≈ 24.9× growth, so approximately 25× is correct',
      'No — the figures represent total emails sent and received daily, not spam specifically',
      'Yes — all email growth is spam growth since spam dominates email traffic',
      'No — the correct multiplier is 361.6 − 14.5 = 347.1 billion, not a ratio'
    ],
    ans:1,
    explain:`The lecture presents these as statistics about <strong>total emails sent and received daily</strong>, not spam-specific volumes. The student's calculation (361.6/14.5 ≈ 25×) is arithmetically correct but logically wrong — you cannot conclude spam grew 25× from total email statistics alone. The lecture does not separate spam from legitimate email in these figures.`
  },

  // ── 37 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'medium',
    text:`According to the lecture, what is the PRIMARY target of a phishing attack?`,
    trap:'Students say "spread malware" — that is spamming\'s secondary use. Phishing has a distinct primary financial target.',
    opts:[
      'To crash the victim\'s computer system',
      'To spread viruses and malware via email',
      'To obtain credit card numbers, ATM PINs, usernames, passwords, and financial account information',
      'To intercept communications between two parties'
    ],
    ans:2,
    explain:`The lecture is specific: "The main target of the phishing attack is to get the information about the <strong>credit card number, ATM pin codes, user name, passwords</strong> and related information." Once collected, hackers use it for financial theft. Option B (spreading malware) is the secondary use of <em>spamming</em>. Option D describes MITM.`
  },

  // ── 38 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'tf', diff:'hard',
    text:`<strong>TRUE or FALSE:</strong> According to the lecture's CIA mind map, a <strong>MITM attack</strong> affects Availability (A) — because it disrupts the connection between the two parties.`,
    trap:`It seems logical that intercepting a connection would disrupt it — but MITM targets C and I, not A.`,
    ans:false,
    explain:`FALSE. The lecture's CIA mind map shows MITM: C = <strong>Yes</strong>, I = <strong>Yes</strong>, A = <strong>No</strong>. MITM attacks <em>intercept and relay</em> communications — the connection continues to function (both parties still communicate), so availability is not disrupted. The attack targets confidentiality (data theft) and integrity (data manipulation), not availability.`
  },

  // ── 39 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`Which of the following is listed as a way to <strong>avoid MITM attacks</strong> in the lecture?`,
    trap:'Using VPN sounds like the most technical/correct answer — but the lecture\'s MITM prevention list does not include VPN; VPN is listed under Wi-Fi Eavesdropping protection specifically.',
    opts:[
      'Use a VPN (Virtual Private Network)',
      'Use bookmarks for frequently visited pages',
      'Enable two-factor authentication on all accounts',
      'Use end-to-end encrypted messaging apps'
    ],
    ans:1,
    explain:`The lecture's "How to avoid MITM Attacks?" slide lists: (1) Use a spam filter, (2) Don't click emailed links or attachments, (3) <strong>Use bookmarks for frequently visited pages</strong>, (4) Manually search for frequently visited URLs, (5) Use a trusted antivirus program. <strong>VPN</strong> is mentioned separately under "How to protect from Wi-Fi Eavesdropping" — not the general MITM prevention list. Options C and D are not mentioned in the lecture.`
  },

  // ── 40 ──
  {
    sec:'Lec 5 · Cryptography (Tricky)',
    type:'mcq', diff:'hard',
    text:`Google paid over <strong>US$3 million</strong> in bug bounty rewards in 2017, rising to over <strong>US$17.1 million</strong> in 2025, to people called "white hat hackers."<br>What does this relate to in the context of Zero-Day Exploitation?`,
    trap:'Students link bug bounties to SQL injection or general hacking — the lecture specifically connects them to Zero-Day vulnerability discovery.',
    opts:[
      'Google pays hackers to perform SQL Injection attacks to test its databases',
      'Google pays researchers to find and responsibly report Zero-Day vulnerabilities before malicious actors exploit them',
      'Google pays "white hat hackers" to intercept MITM attacks on its network',
      'Google pays spammers to stop sending junk mail to Gmail users'
    ],
    ans:1,
    explain:`The lecture mentions the $3M/$17.1M bug bounty figures directly in the <strong>Zero-Day Exploitation</strong> section. White hat hackers (ethical researchers) are paid to discover vulnerabilities and report them responsibly — giving engineers time to patch before a Zero-Day exploit can occur. This is the defensive countermeasure to Zero-Day attacks: find it before the malicious attacker does.`
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"What does the term <em>malware</em> stand for?",
    opts:["Malicious Hardware", "Malicious Software", "Managed Software", "Mandatory Software"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Malware = <strong>Mal</strong>icious Soft<strong>ware</strong> — software maliciously developed to install without user consent."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"Which of the following is NOT a category of malware shown in the lecture?",
    opts:["Ransomware", "Adware", "Firmware", "Spyware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Firmware is hardware-embedded software, not a malware category. The lecture lists: Viruses, Worms, Trojans, Rootkits, Spyware, Adware, and Ransomware."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"A computer virus is primarily in the form of:",
    opts:["Image files", "Executable files", "Text files", "Database files"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Viruses exist as executable files; they require the user to run them before activating."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"Which symptom is associated with a virus-infected computer?",
    opts:["Faster boot time", "Increased hard disk capacity", "Frequent appearance of pop-ups", "Improved network speed"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Frequent pop-ups and annoyances are a listed virus symptom. Faster performance and increased capacity would not result from infection."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"What does a Trojan Horse disguise itself as?",
    opts:["A network firewall", "Legitimate software", "An operating system update", "An antivirus scan"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"A Trojan horse disguises itself as legitimate software to trick the user into installing it."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"Which type of malware is designed to obtain administrator-level privileges while hiding its presence?",
    opts:["Adware", "Spyware", "Rootkit", "Worm"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"A Rootkit gains administrator-level OS privileges while hiding its presence from the user."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"Which of the following is a valid countermeasure against viruses?",
    opts:["Disabling the firewall", "Keeping antivirus software updated", "Opening all email attachments", "Using older operating systems"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Keeping antivirus software updated is a key virus countermeasure listed in the lecture."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"How many types of rootkits were presented in the lecture?",
    opts:["3", "4", "5", "6"],
    ans:3,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture diagrams show exactly <strong>6</strong> rootkit types: Hardware/Firmware, Bootloader, Memory, Application, Kernel-mode, and Virtual."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"Which of the following is a source of virus propagation?",
    opts:["Encrypted emails from known contacts", "Visiting infected websites", "Using a VPN", "Running updated antivirus software"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Visiting infected websites is explicitly listed as a virus propagation source."
  },
  {
    sec:"Lec 9 · Malware Basics",
    type:'mcq', diff:"medium",
    text:"STAR stands for Security Technology and Response. It is used to defend against which malware?",
    opts:["Adware", "Ransomware", "Rootkit", "Spyware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"STAR (Security Technology and Response) is recommended specifically as an anti-<strong>rootkit</strong> tool in the lecture."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A virus executes as soon as it is copied to a flash drive. <span class=\"trick-badge\">⚡ TRICKY",
    opts:["True — copying triggers execution", "False — a virus only activates when the executable file is run", "True — all files auto-execute on portable media", "False — a virus never uses flash drives as a propagation source"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"FALSE — viruses are executable programs and do NOT activate by merely being copied; they must be <em>run</em> on the target machine."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"According to the lecture statistics, what percentage of cyber infections in 2016 were Trojan-horse based? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["50.00 %", "99.99 %", "74.99 %", "25.01 %"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture cites the exact figure of <strong>74.99%</strong> for Trojan-based infections in 2016."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Can a Trojan horse replicate itself the way a computer virus or worm can? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Yes — all malware can self-replicate", "Yes — Trojans replicate faster than viruses", "No — Trojan horses cannot replicate as viruses or worms do", "No — Trojans can only replicate in online environments"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture explicitly states: <em>'Trojan horses cannot replicate as the virus or computer worms can do.'</em>"
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A rootkit intercepts your request to run antivirus software. What does it return to the user? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It deletes the antivirus immediately", "It allows the antivirus to run but disables updates", "It responds with fake responses, preventing the OS from receiving the real request", "It reroutes the antivirus scan to a safe partition"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"A rootkit intercepts OS requests and returns <strong>fake responses</strong>, preventing real antivirus or security tools from functioning."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Which rootkit type operates at the deepest level of privilege according to the lecture's privilege diagram? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Application rootkit", "User-mode rootkit", "Bootloader rootkit", "Kernel-mode rootkit"],
    ans:3,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The privilege diagram places <strong>Kernel-mode</strong> rootkits at the deepest (innermost) ring — the most privileged level."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A user receives an email from a known contact containing an attachment. According to the lecture, should they open it without scanning? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Yes — known contacts are always safe", "Yes — email attachments never carry viruses", "No — even contacts' emails can be compromised; the lecture warns against opening unknown attachments and advises scanning all media", "No — all emails must be deleted immediately"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Even emails from known contacts can carry infected attachments if the sender's account was compromised. The lecture advises never opening attachments from unknown sources and always scanning storage media."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"According to Kaspersky Lab research, what was the second biggest cyber threat in 2018? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Trojan Spy", "Trojan DDoS", "Trojan Dropper", "Trojan Ransom"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"According to Kaspersky Lab research cited in the lecture, <strong>Trojan Dropper</strong> was the second biggest threat in 2018."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"The \"Blue Screen of Death\" appearing on a computer could indicate infection by which malware? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Adware", "Rootkit", "Trojan Mail Finder", "Trojan Clicker"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The <em>Blue Screen of Death</em> is listed as a rootkit symptom — rootkits interfere at OS level causing critical system errors."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A Trojan Dropper secretly installs itself mainly through which of the following? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Physical access to the computer keyboard", "Exploiting system vulnerabilities and email attachments from untrusted sources", "Tampering with BIOS settings", "Social engineering phone calls only"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Trojan Dropper exploits system vulnerabilities and spreads through <strong>email attachments from untrusted sources</strong> (e.g., .exe, .pif, .avi, .jpg files)."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Which of the following pairs are BOTH types of modern Trojan horse listed in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Memory Trojan and Kernel Trojan", "Backdoor Trojan and Remote Access Trojan", "Worm Trojan and Firmware Trojan", "Firewall Trojan and VPN Trojan"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Backdoor Trojan</strong> and <strong>Remote Access Trojan (RAT)</strong> are both listed under Modern Trojan Horse Types in the lecture."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Malware is defined as software installed WITHOUT the user's consent. Which additional condition must also be true? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It must always encrypt data", "It must cause financial loss only", "It must be developed maliciously to gain access or create problems such as data theft or damage", "It must spread via the Internet only"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Malware must be <em>maliciously developed</em> with the aim of gaining unauthorized access or creating problems such as data theft, damage, spying, or service stoppage."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"If your contacts receive emails you never sent, which malware is most likely responsible? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Hardware rootkit", "Memory rootkit", "Trojan horse", "Bootloader rootkit"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Sending emails from your account to your contacts without your knowledge is a symptom of a <strong>Trojan horse</strong> infection (it spies and uses your credentials)."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Activating Access Control Lists (ACLs) is a countermeasure specifically recommended in the lecture against which threat? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Virus", "Trojan Spy", "Rootkit", "Adware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture lists activating <strong>ACLs</strong> as a rootkit-specific countermeasure (under 'Rootkit Countermeasures')."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A virus slows down your computer. This is classified under which objective category in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Damaging hard drives", "Altering computer functioning", "Sending spamming emails", "Erasing valuable data"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Slowing down computer performance falls under the virus objective of <strong>Altering computer functioning</strong>."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Which countermeasure is recommended for BOTH virus and rootkit protection in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Activating IPS only", "Keeping OS and antivirus/anti-malware software updated and turning on the firewall", "Using STAR tools exclusively", "Activating ACLs exclusively"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Both virus and rootkit countermeasure sections include: keeping the <strong>OS updated</strong>, keeping <strong>antivirus/anti-malware updated</strong>, and turning on the <strong>firewall</strong>."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Hardware/firmware rootkits are shown in the lecture as which privilege level compared to kernel-mode rootkits? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["More privileged than kernel-mode", "Equal privilege to kernel-mode", "Less privileged than kernel-mode (outer ring)", "Hardware rootkits have no privilege level"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"In the concentric-ring privilege diagram, hardware rootkits sit on the <strong>outer rings</strong> (less privileged), while kernel-mode is the innermost (most privileged) ring."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A Trojan horse is described in the lecture as MORE dangerous in which environment compared to standalone systems? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["An offline gaming environment", "An online business environment", "A single-user home environment", "An air-gapped laboratory environment"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture explicitly states Trojans are <em>'very dangerous in an online business environment'</em> despite looking less harmful on standalone systems."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Which of the following virus names from the lecture is NOT a variant of the Mydoom family? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Mydoom.A.exe", "Mydoom.AF.exe", "Shamoon", "Mydoom.AD.exe"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Shamoon</strong> is a separate virus (not a Mydoom variant) listed in the lecture. All Mydoom.X.exe entries are variants of the same family."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Modifications in the <em>dates and times</em> of computer files is listed as a symptom of which malware in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Trojan Horse", "Computer Virus", "Rootkit", "Adware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Modifications in file <strong>dates and times</strong> is listed specifically as a <strong>rootkit</strong> symptom in the lecture."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"What is the key difference between a virus and a worm regarding propagation? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["A virus spreads automatically over a network; a worm requires user action", "A virus requires user execution of an executable file; a worm (like a Trojan) can spread without user execution", "Both require the same user action to spread", "A virus uses email only; a worm uses USB drives only"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"A virus requires the user to <em>execute</em> an infected file to activate. Worms self-propagate across networks without needing user execution — the Trojan also does not replicate."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Which Trojan type is designed to conduct Distributed Denial of Service attacks? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Trojan Spy", "Trojan Proxy", "Trojan DDoS", "Trojan Clicker"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Trojan DDoS</strong> is the type designed to launch Distributed Denial of Service attacks."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A rootkit that resides in RAM and disappears when the computer restarts is called: <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Application rootkit", "Bootloader rootkit", "Memory rootkit", "Virtual rootkit"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"A <strong>Memory rootkit</strong> lives in RAM only and disappears (is not persistent) when the system restarts."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"The main objective of a Trojan horse, as stated in the lecture, is to: <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Delete all files on the hard drive immediately upon installation", "Spy on user activities and send data back to its command and control", "Slow down the internet connection only", "Replicate itself across all connected devices"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture states the main objective of a Trojan is to <strong>spy on user activities and send data back to its command and control center</strong>."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"Configuring your browser for a high level of security is a countermeasure against which threat according to the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Rootkit only", "Trojan only", "Virus (listed under virus countermeasures)", "Memory rootkit only"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Configuring the browser for high security is listed under the <strong>virus countermeasures</strong> section (Countermeasures Cont., slide 14)."
  },
  {
    sec:"Lec 9 · Malware Tricky",
    type:'mcq', diff:"hard",
    text:"A virtual rootkit works by hosting the original operating system as a virtual machine. Based on the privilege diagram in the lecture, where does it sit relative to the kernel? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Inside the kernel layer — more privileged", "On the outer ring — less privileged than kernel-mode", "At the same level as the bootloader", "Below hardware level"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The diagram places Virtual rootkits on the <strong>outer/less privileged ring</strong>, outside the kernel-mode layer — meaning they operate at a lower privilege than kernel-mode rootkits."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"What does \"AP\" stand for in wireless network security?",
    opts:["Application Protocol", "Access Point", "Authentication Proxy", "Advanced Protection"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>AP = Access Point</strong> — a key security component in wireless networks mentioned in both the introduction and threat points sections."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"Which of the following is NOT listed as a major threat point in a wireless network?",
    opts:["Wireless network cards", "Bluetooth classic connection", "Ethernet switch ports", "Wireless access point"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Ethernet switch ports are wired infrastructure; the lecture lists only wireless-specific threat points: network cards, Bluetooth classic, BLE, and wireless access points."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"Which wireless encryption protocol was the first introduced, according to the lecture?",
    opts:["WPA", "WPA2", "WEP", "WPA3"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>WEP (Wired Equivalent Privacy)</strong> is the first and oldest wireless encryption standard listed, followed by WPA, WPA2, and WPA3."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"Passive attacks are mainly in the nature of:",
    opts:["Modifying data streams", "Eavesdropping or monitoring transmissions", "Injecting false packets", "Blocking message delivery"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture explicitly defines passive attacks as being <strong>'in the nature of eavesdropping or monitoring of transmissions.'</strong>"
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"How many categories of active attacks are listed in the lecture?",
    opts:["Two", "Three", "Four", "Five"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture lists exactly <strong>four</strong> categories of active attacks: DoS (Interruption), Masquerade, Replay, and Modification."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"What does IoT stand for?",
    opts:["Internet of Technology", "Integration of Tools", "Internet of Things", "Interface of Transfer"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>IoT = Internet of Things</strong> — a network of IP-enabled devices controlled through a control unit."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"Which authentication protocol transmits passwords in readable plaintext?",
    opts:["CHAP", "SPAP", "PAP", "WPA"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>PAP</strong> provides no encryption and transmits passwords as readable plaintext — giving it zero protection from passive attacks."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"According to the lecture, which security standard is developed by ISO to manage information security?",
    opts:["IEEE 802.11", "ISO/IEC 27001 &amp; 27002", "NIST SP 800-53", "RFC 2196"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>ISO/IEC 27001 &amp; 27002</strong> are the cybersecurity standards developed by ISO, also written as ISO 2700X in the lecture."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"The two types of Wireless WAN (WWAN) networks listed in the lecture are:",
    opts:["WEP and WPA networks", "Passive and active networks", "Circuit-switched and packet-switched data networks", "LAN and MAN networks"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture lists <strong>Circuit-switched</strong> and <strong>Packet-switched</strong> data networks as the two WWAN types."
  },
  {
    sec:"Lec 11/12 · Wireless Ordinary",
    type:'mcq', diff:"medium",
    text:"Which OSI layers do IEEE 802.11 wireless protocols operate at?",
    opts:["Application and Transport layers", "Physical and Data Link layers", "Network and Transport layers", "Session and Presentation layers"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"IEEE 802.11 protocols operate at the <strong>Physical and Data Link layers</strong> of the OSI model — shown in the protocol stack diagram."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"A passive attacker intercepts all traffic between Bob and Alice but never modifies a single bit. Which security property is directly threatened? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Integrity", "Availability", "Confidentiality", "Authentication"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The comparison table states passive attacks threaten <strong>Confidentiality</strong>, while active attacks threaten Integrity and Availability."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"According to the lecture, active attacks are \"hard to stop but easy to detect.\" Which countermeasure approach does this drive for active attacks? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Prevention only", "Detection and Recovery", "Encryption only", "Avoidance"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture states: <strong>'Active attacks – focus on Detection and Recovery'</strong> because they are hard to stop but easy to detect."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"Darth captures a message from Bob to Alice, then sends it to Alice again hours later without any modification. Which active attack category is this? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Masquerade", "Modification", "Interruption (DoS)", "Replay"],
    ans:3,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Capturing a valid message and retransmitting it later is the classic <strong>Replay</strong> attack — one of the four active attack categories."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"During a passive attack, the system continues to operate normally and no data is changed. However, in a traffic analysis attack, what exactly does the attacker gain even if the message content is encrypted? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["The encryption key", "Information about communication patterns (who, when, frequency)", "Administrative access to the router", "The plaintext of all messages"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Even with encrypted content, a traffic analysis attacker observes <strong>communication patterns: who talks to whom, when, and how often</strong>."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"CHAP provides \"High\" protection from passive attacks by using a challenge-handshake mechanism. What makes it superior to both PAP and SPAP in this regard? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It uses a longer password", "The password itself is never transmitted over the network", "It encrypts all data packets, not just passwords", "It uses WPA3 encryption internally"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"CHAP uses a challenge-handshake so <strong>the password itself is never transmitted</strong> over the network — making interception useless."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"WEP and WPA are listed in the lecture as causing which specific WLAN vulnerability? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["They cause DoS attacks directly", "They are weak encryption protocols that make it easier for attackers to intercept data", "They are too slow for modern networks", "They lack IP address assignment capability"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture states WEP and WPA are <strong>weak encryption protocols that make it easier for attackers to intercept data</strong>."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture lists MD5, DES, SSH 1.0, and SSL 3.0 under WLAN vulnerabilities. What category do all of these fall into? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Default AP configuration issues", "Protocol vulnerabilities", "Weak encryption examples", "Default or weak passwords"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"MD5, DES, SSH 1.0, and SSL 3.0 are all listed under the <strong>'Weak encryption'</strong> category in the WLAN vulnerabilities section."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"In a packet-switched network, unlike a circuit-switched network, how does each data unit find its way to the destination? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["A dedicated circuit is reserved before transmission", "A switch manages all routing centrally", "No dedicated path is pre-established; each unit only knows the final receiver's address", "Packets travel only through ISP-controlled routes"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"In packet-switched networks, <strong>no dedicated path is established in advance</strong>; each data unit only knows the final receiver's address."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"BLE stands for Bluetooth Low Energy and is listed as a wireless threat point. A student claims BLE is identical to Bluetooth Classic. According to the lecture, is this correct? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Yes — they use the same connection type", "No — the lecture lists them as two separate, distinct threat points", "Yes — BLE is just an older name for Bluetooth Classic", "No — BLE is not considered a threat point in the lecture"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture lists Bluetooth classic and <strong>Bluetooth Low Energy (BLE) as two separate, distinct threat points</strong> in wireless networks."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture states passive attacks are \"easy to stop but hard to detect.\" Which countermeasure approach is therefore recommended for passive attacks? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Detection and Recovery", "Isolation of the network", "Prevention", "Monitoring only"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Passive attacks are 'easy to stop but hard to detect' — therefore the recommended approach is <strong>Prevention</strong>."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"SPAP (Shiva Password Authentication Protocol) provides \"Partial\" protection from passive attacks. What is the reason it is NOT rated \"High\" like CHAP? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It does not support wireless networks", "It encrypts the password but still sends it in some form over the network", "It uses plaintext like PAP", "It uses a challenge-handshake like CHAP but is slower"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"SPAP encrypts the password (better than PAP) but <strong>still sends it in some form</strong> — unlike CHAP which never transmits the actual password."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"Darth pretends to be Bob and sends a fabricated message to Alice without Bob's knowledge. Which active attack is this? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Replay", "Masquerade", "Traffic Analysis", "Interruption"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Masquerade</strong> is the active attack where the attacker impersonates a legitimate user to send fabricated messages."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"Which of the following is listed as a WWAN vulnerability in the lecture, not a WLAN vulnerability? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Default AP configuration", "Weak WEP encryption", "PAP transmitting plaintext credentials over public circuit-switched networks", "Default or weak passwords on access points"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"PAP transmitting plaintext credentials over public circuit-switched networks is specifically a <strong>WWAN vulnerability</strong>; the others are WLAN issues."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"5G is listed in the lecture as an example of which type of network? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["WLAN", "IoT local network", "WWAN (Wireless Wide Area Network)", "Bluetooth mesh network"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture explicitly lists <strong>2G, 3G, 4G, and 5G networks</strong> as main examples of WWAN (Wireless Wide Area Networks)."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture states that in a passive attack \"no data is changed\" and \"the system continues to work normally.\" Does this mean a passive attack causes NO harm? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Yes — since no data is changed, there is no real damage", "No — confidentiality is violated; sensitive information can still be stolen", "Yes — only active attacks are considered real cyberattacks", "No — passive attacks always disrupt system operations"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Despite no data modification, a passive attack <strong>violates Confidentiality</strong> — sensitive data can still be stolen by the eavesdropper."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"The fundamental component to preventing cyberattacks on IT systems, according to the lecture's cybersecurity standards section, is: <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Installing the latest firewall hardware", "Security awareness of the users of IT systems", "Adopting WPA3 across all devices", "Regular penetration testing by experts"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture states: <strong>'the fundamental component to preventing cyberattacks is the security awareness of the users of IT systems.'</strong>"
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"A student says \"ISO 2700X standards only cover selecting security controls.\" According to the lecture, which additional steps do these standards include? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Only selecting and implementing controls", "Selection, Management, Implementation, and Monitoring of information security controls", "Only monitoring and recovering from attacks", "Developing encryption algorithms for wireless networks"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"ISO 2700X covers <strong>Selection, Management, Implementation, and Monitoring</strong> of information security controls — not just selection."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"An active attack that blocks the delivery of a message between Bob and Alice so Alice never receives it corresponds to which specific attack type in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Masquerade", "Replay", "Modification", "Interruption (DoS)"],
    ans:3,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Interruption (DoS)</strong> is the active attack that blocks message delivery — preventing the message from reaching its destination."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture lists \"Insecure web interface\" as an IoT vulnerability. Which numbered vulnerability is it according to the IoT vulnerabilities diagram? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Vulnerability #1", "Vulnerability #3", "Vulnerability #5", "Vulnerability #6"],
    ans:3,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"According to the IoT vulnerabilities diagram, <strong>'Insecure web Interface' is Vulnerability #6</strong>."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"Which pair of protocols are BOTH listed as WWAN authentication protocols in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["WEP and WPA", "PAP and CHAP", "IEEE 802.11b and 802.11g", "DoS and DDoS protocols"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>PAP and CHAP</strong> (along with SPAP) are both listed in the lecture as WWAN authentication protocols."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"In the IEEE 802.11 protocol stack shown in the lecture, the \"MAC\" layer maps to which broader OSI category? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["ISM band radio interface (Physical)", "Wireless data (Data Link)", "Internet layer", "Application layer"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"In the IEEE 802.11 stack, MAC corresponds to <strong>'Wireless data' → Data Link layer</strong> of the OSI model."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"WLAN cybersecurity threats are stated in the lecture to lead to which combination of outcomes? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Only data theft and eavesdropping", "Data loss, malware infections, DoS, DDoS attacks and other scenarios", "Only physical damage to hardware", "Only password cracking"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture states WLAN threats lead to <strong>data loss, malware infections, DoS, DDoS attacks and other scenarios</strong>."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture states active attacks are carried out through worms, viruses, Trojan horses, rootkits, and spyware. This information appears under which topic? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["IoT Vulnerabilities", "WLAN Vulnerabilities", "Passive Attacks vs. Active Attacks (Cont.)", "Wireless WAN Protocols"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"This appears in the <strong>'Passive Attacks vs. Active Attacks Cont.'</strong> section, clarifying that active attacks are carried out through malware."
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"A circuit-switched data network establishes a dedicated path between two endpoints for the entire session. What is the key security problem this creates according to the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["The path is too slow for modern data", "It uses public networks that are open to hackers", "It requires PAP by default", "It cannot support encryption"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture's WWAN vulnerabilities table states circuit-switched networks <strong>use public routes 'that are open to hackers.'</strong>"
  },
  {
    sec:"Lec 11/12 · Wireless Tricky",
    type:'mcq', diff:"hard",
    text:"ISM in the IEEE 802.11 protocol stack diagram stands for: <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Internet Security Management", "Integrated Signal Module", "Industrial, Scientific, and Medical", "Information Systems Monitoring"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"ISM is defined in the lecture's protocol stack caption as standing for <strong>Industrial, Scientific, and Medical</strong>."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Spyware is installed on a computer without letting the user know. What is its main objective?",
    opts:["Encrypt all files on the hard drive", "Monitor online activities, digital marketing campaigns, and personal interests", "Spread across a network by exploiting OS vulnerabilities", "Display pop-up advertisements to the user"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture states spyware's <strong>main objective</strong> is to <strong>monitor online activities, digital marketing campaigns, and personal interests</strong> — not to encrypt files or display ads."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"What is the basic objective of a computer worm?",
    opts:["Steal credit card numbers from a single computer", "Force users to visit pop-up advertisements", "Spread over computers in a network by exploiting vulnerabilities in the OS and networks", "Encrypt files and demand a ransom payment"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture defines a worm's basic objective as spreading over computers <strong>in a network by exploiting vulnerabilities in the OS and networks</strong>."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Which of the following is NOT listed as a type of spyware in the lecture?",
    opts:["Modem hijacker spyware", "Keyboard logger spyware", "Ransomware spyware", "Browser hijacker spyware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The four spyware types listed are: Modem hijacker, Browser hijacker, Keyboard logger, and Commercial spyware. <strong>Ransomware spyware</strong> is not a category — ransomware is a separate malware type."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"What does adware force Internet users to do?",
    opts:["Download malicious software automatically", "Visit a particular web page, pop-up window, or advertisement", "Share personal data with attackers", "Encrypt their browsing history"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture defines adware as a program that <strong>forces Internet users to visit a particular web page, pop-up window, or advertisement</strong>."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Ransomware prevents you from accessing your computer. Which of the following describes what it may do to your data?",
    opts:["Back it up to a secure cloud server", "Only slow it down", "Stolen, deleted, or encrypted", "Compress it to save disk space"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"According to the lecture, ransomware may cause data to be <strong>stolen, deleted, or encrypted</strong> — or the computer itself may become locked."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Which of the following is listed as a source of spyware infection in the lecture?",
    opts:["Trusted antivirus websites", "File sharing / Torrent sites", "Official OS update servers", "Encrypted HTTPS websites only"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>File sharing / Torrent sites</strong> are explicitly listed as a spyware source. The lecture also mentions shareware/freeware and spam emails."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Which worm is famous for spreading via email with the subject line \"ILOVEYOU\"?",
    opts:["Blaster worm", "Code Red worm", "ILOVEYOU worm", "MyDoom worm"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The <strong>ILOVEYOU worm</strong> spread via email with the subject 'ILOVEYOU' and attached file 'LOVE-LETTER-FOR-YOU.TXT.vbs'."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Which countermeasure is recommended against adware in the lecture?",
    opts:["Disable antivirus software to improve browser speed", "Activate pop-up blocker on your browser", "Use only open-source operating systems", "Avoid using a firewall"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Activating a <strong>pop-up blocker</strong> on your browser is the first adware countermeasure listed. Others include activating the firewall, installing anti-adware software, and avoiding free downloads."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Which file extension is associated with the Locky ransomware family?",
    opts:[".djvu", ".locky", ".phobos", ".wallet"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>.locky</strong> is the extension associated with the Locky ransomware family, as shown in the lecture's encrypting ransomware extension table."
  },
  {
    sec:"Lec 10 · Malware II Ordinary",
    type:'mcq', diff:"medium",
    text:"Which of the following is a worm countermeasure listed in the lecture?",
    opts:["Open all email attachments to identify threats early", "Use packet filters on the network", "Disable firewall to allow OS updates", "Avoid using antivirus software for performance"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Use packet filters on the network</strong> is listed as a worm-specific countermeasure that limits worm propagation across network segments."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The first sign a user has spyware on their system is often a noticeable reduction in processor or network speed. Why does spyware cause this symptom? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It deletes system drivers to create space for itself", "It continuously monitors and transmits data in the background, consuming resources", "It encrypts the hard drive, slowing all read/write operations", "It blocks all firewall rules, causing network bottlenecks"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Spyware runs silently in the background, <strong>continuously monitoring activities and transmitting collected data</strong> — consuming processor cycles and network bandwidth, hence the slowdown."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"A worm replicates itself on computers to consume resources. Which THREE resources does the lecture specifically mention it consumes? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["CPU, GPU, and screen resolution", "Bandwidth, hard disk, and memory", "RAM, power supply, and USB ports", "CPU, keyboard buffer, and network card"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture explicitly states worms consume <strong>bandwidth, hard disk, and memory</strong> through self-replication."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture lists \"Spyware Preventer\" as a spyware example. This is actually an example of which deceptive tactic? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["A legitimate antivirus tool mistakenly listed as spyware", "Scareware — fake security software that displays false warnings to trick users into paying or installing malware", "A keyboard logger disguised as a prevention tool", "A worm that pretends to be firewall software"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"'Spyware Preventer' shown in the lecture displays alarming fake warning dialogs to scare users. This is classic <strong>scareware</strong> — fake security software that tricks users into paying or installing actual malware."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The CIH worm is shown in the lecture triggering a Windows blue-screen error message. The slide shows \"Virus.Win9x.CIH in action in 2023!\" What does this imply? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["CIH only affects Windows 9x and is harmless on modern systems", "Old malware like CIH can still be activated and cause damage on systems even decades later", "CIH was re-released by hackers in 2023 as a new variant", "Windows 9x systems are still widely used in 2023"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The slide shows the CIH virus triggering a blue screen in 2023, demonstrating that <strong>old malware can remain active and cause damage on systems even decades after creation</strong>."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"In the adware attack diagram, what is the CORRECT sequence of steps from victim to attacker? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Attacker requests ad → Malicious server delivers → Victim installs app → Pop-up shown", "Victim installs app → Malicious server monitors → Intercepted info sent to attacker → Attacker requests ad → Pop-up shown to victim", "Victim downloads adware → Firewall blocks it → Attacker bypasses firewall → Pop-up shown", "Attacker plants malware → Victim installs OS → System monitor runs → Ads delivered"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The adware attack diagram shows: <strong>Victim installs app → Malicious server monitors → Info sent to attacker → Attacker requests ad → Pop-up shown to victim</strong>."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"Both spyware and worms list \"system performance slows down\" as a symptom. What is the KEY difference in WHY they cause this slowdown? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Spyware corrupts the CPU; worms delete RAM modules", "Spyware slows performance due to covert monitoring and data transmission; worms consume bandwidth, hard disk, and memory through self-replication across the network", "Both cause slowdown for exactly the same reason — they are the same type of malware", "Spyware consumes bandwidth; worms only affect the display adapter"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Spyware slows performance through <strong>covert monitoring and background data transmission</strong>; worms cause slowdown by <strong>self-replicating and consuming bandwidth, hard disk, and memory</strong> across the network."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture's spyware countermeasures say \"Always close advertisement pop-up windows — do NOT click OK, NO, YES, or any other link.\" Why is clicking NO or the X button also dangerous? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It is safe to click NO but dangerous to click YES only", "Any click — including NO, YES, or X — can trigger the spyware installation, since all buttons may be coded to execute the same malicious action", "The X button sends your IP address to the attacker only", "It is always safe to click NO because that declines the installation"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture warns against clicking <em>any</em> button on suspicious pop-ups because <strong>every button — including NO, YES, or X — may be programmed to trigger the spyware installation</strong>."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"A ransomware symptom listed in the lecture is \"Disabled security software.\" Why would ransomware specifically target antivirus tools and firewalls? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["To speed up the encryption process by freeing up CPU cycles", "To avoid detection and removal before it completes its attack, encrypting files without interference", "Antivirus software is needed to decrypt files after ransom is paid", "Firewalls slow down the ransom payment network connection"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Ransomware disables security software <strong>to avoid detection and removal</strong>, allowing it to complete encryption of files without being blocked by antivirus or firewall tools."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The WannaCry-style ransomware screen in the lecture demands payment in Bitcoin. Why is Bitcoin specifically used for ransom payments? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Bitcoin transactions are faster than bank transfers", "Bitcoin is the only currency that can decrypt files", "Bitcoin transactions are pseudonymous and difficult to trace, helping attackers avoid identification", "Attackers can only accept Bitcoin as no other currency is digital"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Bitcoin (and other cryptocurrencies) are used because their transactions are <strong>pseudonymous and difficult to trace</strong>, making it harder for law enforcement to identify attackers."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The Blaster worm is shown triggering a forced system shutdown with the message \"Windows must now restart because the Remote Procedure Call (RPC) service terminated unexpectedly.\" What type of worm behavior does this demonstrate? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Email worm behavior — it spreads via the RPC email service", "Payload delivery — exploiting an OS service vulnerability (RPC) to crash the system and force reboots", "Cryptoworm behavior — encrypting the RPC service files", "Adware behavior — the shutdown message is a fake advertisement"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The Blaster worm exploited the Windows RPC service vulnerability, using it to <strong>crash the OS service and force system reboots</strong> — classic payload delivery through OS vulnerability exploitation."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture lists 6 types of ransomware. Which TWO types both threaten to publish sensitive data unless a ransom is paid? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Locker Ransomware and Scareware", "Encrypting Ransomware and Master Boot Record Ransomware", "Doxware/Leakware and Mobile Device Ransomware", "Scareware and Encrypting Ransomware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Doxware/Leakware</strong> threatens to publish sensitive data publicly. <strong>Mobile Device Ransomware</strong> targets phones and may threaten to expose personal photos/data — both involve data exposure threats."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"A spyware symptom is \"Search engine and other preferences change.\" Which type of spyware from the lecture is MOST directly responsible for this specific symptom? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Commercial spyware", "Modem hijacker spyware", "Browser hijacker spyware", "Keyboard logger spyware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Changing search engine settings and browser preferences is the signature behavior of <strong>browser hijacker spyware</strong>, which redirects browsers to attacker-controlled sites."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The ransomware countermeasures list both IDS and IPS. What is the functional difference between them? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["IDS encrypts traffic; IPS decrypts traffic", "IDS monitors and alerts on suspicious activity; IPS actively blocks or prevents detected threats", "IDS is hardware-based; IPS is software-based only", "They are identical tools with different brand names"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>IDS (Intrusion Detection System)</strong> monitors and alerts on suspicious activity without blocking it; <strong>IPS (Intrusion Prevention System)</strong> actively blocks or prevents detected threats in real time."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"In the malware detection examples screenshot, multiple threats are listed with risk levels. Which alert level appears MOST frequently for Trojan-type threats shown? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["High Risk", "Low Risk", "Middle Risk", "Critical Risk"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"In the malware detection screenshot, Trojan types (Trojan:JS/Redirector.I, Trojan-Downloader, Trojan-Dropper, Trojan-Spy) most frequently appear at <strong>Middle Risk</strong> level."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"A worm symptom states \"In extreme cases, emails sent to your contacts without your knowledge.\" How does a worm cause this, given that worms spread via network vulnerabilities, not email accounts? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Worms cannot send emails — this must be a different malware type", "Some worms (like email worms) carry a payload that accesses the victim's email client to spread copies of themselves to the contact list", "The worm creates fake email accounts that mimic the victim's address", "The worm hacks the email server directly without touching the victim's machine"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture's diagram shows <strong>Email Worms</strong> as one of the 8 worm types — these specifically carry a payload that accesses the victim's email client to mass-mail copies to the contact list."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The STOP/Djvu ransomware family is associated with which group of file extensions in the lecture's table? <span class=\"trick-badge\">⚡ TRICKY",
    opts:[".locky, .zepto, .odin", ".wallet, .crySiS, .arena", ".npsk, .gero, .bora, .djvu", ".vvv, .zzzzz, .xtbl"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture's ransomware extension table shows STOP/Djvu ransomware is associated with <strong>.npsk, .gero, .bora, and .djvu</strong> extensions."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"Adware has become a tool for digital marketing teams. What distinguishes MALICIOUS adware from legitimate advertising software? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Legitimate advertising always uses pop-up windows; malicious adware uses banners only", "Malicious adware forces users to interact with ads without consent, often bundled with spyware to collect data and redirect browsers", "There is no difference — all adware is malicious by definition", "Legitimate advertising uses encryption; malicious adware does not"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Malicious adware <strong>forces users to view ads without consent</strong>, is often bundled with spyware to harvest user data, and redirects browsers — unlike legitimate advertising which respects user consent."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture lists 8 types of computer worms including \"Ethical Worms.\" Why would a worm ever be considered \"ethical\"? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Ethical worms only spread on government networks with permission", "Ethical worms use self-replication to patch vulnerabilities or remove other malware across a network — using the worm's propagation mechanism for defensive purposes", "Ethical worms are purely theoretical and have never existed in practice", "Ethical worms consume fewer resources than regular worms"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"<strong>Ethical worms</strong> use the same self-replication mechanism as malicious worms, but their payload is beneficial — such as automatically patching vulnerabilities or removing other malware across a network."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The ransomware countermeasures include \"Implement strong email security: MFA.\" Why is Multi-Factor Authentication specifically effective against ransomware delivered via email? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["MFA encrypts all email attachments automatically", "Even if credentials are stolen via phishing, the attacker cannot access the account without the second authentication factor, blocking the initial entry point", "MFA scans attachments for ransomware signatures before delivery", "MFA prevents ransomware from encrypting files once installed"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Since ransomware often enters via phishing emails that steal credentials, <strong>MFA blocks the attacker from using stolen credentials</strong> because they cannot provide the second authentication factor."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The worm countermeasure \"Always keep OS updated with software patches\" directly addresses which worm characteristic stated in the lecture? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Worms consume bandwidth", "Worms spread by exploiting vulnerabilities in the OS and networks — patches close those vulnerabilities", "Worms alter file dates and times on the system", "Worms generate unknown sounds and images"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Worms spread by <strong>exploiting vulnerabilities in the OS and networks</strong> — OS patches and software updates close those vulnerabilities, directly removing the worm's entry point."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"GO Keyboard is listed as a spyware example. It is a mobile keyboard app. Why would a keyboard app be classified as spyware? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It slows down the phone's processor by using too many graphics", "A keyboard app has access to everything typed — passwords, messages, emails — making it ideal for acting as a keyboard logger that secretly transmits data", "It was accidentally included in the lecture as a legitimate app", "It connects to ad servers, making it adware rather than spyware"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"A keyboard app processes <strong>every keystroke the user types</strong> — passwords, banking details, messages — making it a perfect vessel for <strong>keyboard logger spyware</strong> that silently transmits all input."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"CoolWebSearch (CWS) is classified as both a spyware example AND has a removal tool (CWShredder). Which spyware TYPE from the lecture best describes CWS based on its behavior of redirecting search engines? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Modem hijacker spyware", "Commercial spyware", "Browser hijacker spyware", "Keyboard logger spyware"],
    ans:2,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"CoolWebSearch redirects search queries to attacker-controlled pages and modifies browser settings — this is the exact behavior of <strong>browser hijacker spyware</strong>."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture exam question asks to compare Rootkit vs Virus. According to the lecture's answer table, which malware is described as MORE harmful? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["Virus — because it can spread faster than a rootkit", "Rootkit — the lecture states \"It is more harmful\" compared to a virus", "They are equally harmful according to the lecture", "Virus — because it is attached to executable files"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The lecture's comparison table for Q2 explicitly states: <strong>'It (Rootkit) is more harmful'</strong> while the virus is described as 'less harmful as compared.'"
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The .tor extension is listed in the ransomware table associated with \"Onion ransomware.\" What does the name \"Onion\" suggest about how this ransomware operates? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["It encrypts files in multiple overlapping layers like the layers of an onion", "The attacker's command-and-control infrastructure uses the Tor (onion routing) network to anonymize their location", "It was created by a group that used onions as a symbol", "It causes the victim's system to \"peel away\" system files layer by layer"],
    ans:1,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"The '.tor' extension and 'Onion' name refer to the use of the <strong>Tor (The Onion Router) network for anonymous command-and-control communication</strong>, hiding the attacker's identity and location."
  },
  {
    sec:"Lec 10 · Malware II Tricky",
    type:'mcq', diff:"hard",
    text:"The lecture's task asks students to encrypt \"Attack Amazon Website\" using the Affine Cipher with K=(5,22). If A=0 and the formula is E(x) = (5x + 22) mod 26, what is the encrypted value of the first letter 'A' (x=0)? <span class=\"trick-badge\">⚡ TRICKY",
    opts:["W (value 22)", "E (value 4)", "A (value 0)", "Z (value 25)"],
    ans:0,
    trap:'Read carefully — distractors are designed to mislead.',
    explain:"Affine Cipher: E(x) = (5×0 + 22) mod 26 = <strong>22 mod 26 = 22 → W</strong>. The letter 'A' (value 0) encrypts to <strong>'W'</strong>."
  }
];

export const ESSAYS: any[] = [
  { topic:'IPO Cycle & Hardware vs Software',
    q:'Explain the IPO + Storage cycle of a computer and distinguish between hardware and software with examples for each stage.',
    model:'A computer follows the <b>IPO cycle</b>: <b>Input</b> devices (keyboard, mouse, microphone) capture raw data; the <b>CPU</b> performs arithmetic/logical <b>Processing</b>; <b>Output</b> devices (monitor, speaker, printer) deliver processed information; <b>Storage</b> (RAM volatile, HDD/SSD non-volatile) holds data before, during, and after processing. <b>Hardware</b> = physical components you can touch (CPU, RAM, motherboard, GPU, peripherals). <b>Software</b> = instructions executed by hardware, split into <b>system software</b> (OS, drivers, firmware) and <b>application software</b> (Word, browsers, games). Together hardware and software enable the IPO cycle to transform data into useful information.' },

  { topic:'Computer Networks & Topologies',
    q:'Define a computer network, list its main classifications by size, and compare the Star, Bus, Ring, and Mesh topologies.',
    model:'A <b>computer network</b> is a collection of two or more devices interconnected to share resources (files, printers, internet) and exchange data. <b>By size:</b> <b>PAN</b> (personal, e.g. Bluetooth), <b>LAN</b> (single building/campus), <b>MAN</b> (city), <b>WAN</b> (country/global, e.g. the Internet). <b>Topologies:</b> <b>Bus</b> — all devices share one backbone cable; cheap but a single cable break disables all. <b>Star</b> — every device connects to a central switch/hub; most common LAN topology; central device is a single point of failure. <b>Ring</b> — devices form a closed loop, data passes via a token; predictable performance but a single break disrupts the ring. <b>Mesh</b> — every device connects to every other; maximum redundancy and fault tolerance but very expensive in cabling; used in critical infrastructure.' },

  { topic:'Encryption Fundamentals',
    q:'Define encryption and decryption, explain why encryption is essential against sniffing attacks, and illustrate using the Caesar cipher with key k = 3 on the word "HELLO".',
    model:'<b>Encryption</b> = converting plaintext (P) into unreadable ciphertext (C) using an algorithm and a key. <b>Decryption</b> = reversing the process using the key to recover P. Encryption is essential because the Internet transmits data over shared media; an attacker performing <b>sniffing</b> (passive packet capture on Wi-Fi/LAN) can read any plaintext traffic — passwords, messages, banking details. Encrypted traffic is meaningless to the sniffer without the key. <b>Caesar example (k=3):</b> E(x) = (x + 3) mod 26, A=0..Z=25. H(7)→K, E(4)→H, L(11)→O, L→O, O(14)→R → ciphertext <b>KHOOR</b>. Decryption uses D(x) = (x − 3) mod 26 to recover HELLO. Caesar is symmetric (same key both directions) and trivially broken by brute force (only 25 keys), so it is a teaching example, not a real-world cipher.' },

  { topic:'CIA Triad',
    q:'Explain the CIA Triad in cybersecurity. For each pillar give a definition, one real-world threat that violates it, and a defensive control that protects it.',
    model:'The <b>CIA Triad</b> defines the three core goals of information security. <b>Confidentiality</b> — ensure data is read only by authorised parties. <i>Threat:</i> sniffing on public Wi-Fi or stolen unencrypted laptops. <i>Control:</i> encryption (at rest and in transit), access control, MFA. <b>Integrity</b> — ensure data is not modified by unauthorised parties or in transit. <i>Threat:</i> malware silently altering files, man-in-the-middle tampering with packets. <i>Control:</i> cryptographic hashes (SHA-256), digital signatures, version control. <b>Availability</b> — ensure systems and data are accessible when needed. <i>Threat:</i> DDoS attacks, ransomware, hardware failure. <i>Control:</i> redundancy, backups, DDoS mitigation, patching. Effective security must address all three pillars: <b>Cybersecurity = People + Technology + Processes</b>, and the weakest of the three defines the overall posture.' },

  { topic:'Sniffing, Malware, and Phishing',
    q:'Differentiate between sniffing, malware, and phishing. For each, describe how the attack works and one countermeasure.',
    model:'<b>Sniffing</b> = passive capture of network packets on a shared medium (Wi-Fi, hubbed LAN). Attacker reads any plaintext traffic. <i>Countermeasure:</i> end-to-end encryption (HTTPS, VPN, WPA3). <b>Malware</b> = malicious software executed on the victim\'s machine — viruses, worms, trojans, ransomware, spyware, keyloggers. It is an <b>active</b> attack that exploits software vulnerabilities or user action. <i>Countermeasure:</i> antivirus, OS patching, principle of least privilege. <b>Phishing</b> = social engineering: fraudulent emails/SMS/websites impersonating a trusted party to trick the user into revealing credentials or clicking a malicious link. Targets the <b>human</b>, not the machine. <i>Countermeasure:</i> user awareness training, email filtering, MFA so stolen passwords alone are insufficient.' },

  { topic:'ROT13 vs Caesar',
    q:'Explain ROT13. Why is it a special case of the Caesar cipher, and why is the same operation used for both encryption and decryption?',
    model:'<b>ROT13</b> (Rotate by 13) is the Caesar cipher with the key fixed at <b>k = 13</b>. Encryption: C = (P + 13) mod 26; Decryption: P = (C − 13) mod 26. Because the English alphabet contains exactly 26 letters and 13 is its half, applying ROT13 twice yields a total shift of 26 ≡ 0 (mod 26), which returns the original letter. Therefore <b>ROT13(ROT13(M)) = M</b>, and the <b>same operation</b> performs both encryption and decryption. <b>Example:</b> HELLO → URYYB → HELLO. ROT13 is not used for real security (only 1 fixed key, instantly readable) but for obscuring spoilers, puzzles, and as a teaching tool.' },

  { topic:'Playfair Cipher (5×5 Matrix)',
    q:'Describe the Playfair cipher: how the key matrix is built, how the plaintext is prepared, and the three encryption rules. Encrypt the digram "HE" using a 5×5 matrix built from the keyword "MONARCHY".',
    model:'<b>Key matrix:</b> a 5×5 grid is filled with the unique letters of the keyword (e.g. "MONARCHY") followed by the remaining letters of the alphabet, with <b>I and J merged</b> into one cell (26 letters → 25 cells). <b>Plaintext preparation:</b> split into digrams (pairs). If a pair contains two identical letters, insert filler <b>X</b> between them; if the final letter is unpaired, append X. <b>Three encryption rules:</b> (1) <b>Same row</b> → replace each letter with the letter to its <b>right</b> (wrap to start). (2) <b>Same column</b> → replace each letter with the letter <b>below</b> it (wrap to top). (3) <b>Rectangle</b> → letters in different rows and columns form the corners of a rectangle; each letter is replaced by the letter on its own row but in the column of the other letter (swap columns, rows stay). <b>Example:</b> with keyword MONARCHY, the matrix begins M O N A R / C H Y B D / E F G I K / L P Q S T / U V W X Z. The digram "HE" has H at (row 2, col 2) and E at (row 3, col 1) — a rectangle → H is replaced by the letter at (row 2, col 1) = <b>C</b>, and E by the letter at (row 3, col 2) = <b>F</b>. So "HE" → <b>CF</b>. Decryption applies the inverse rules (shift left / up / swap columns).' },
  {topic:"Caesar Cipher", q:"Explain how the Caesar Cipher performs encryption and decryption. Include the formulas, give a worked example encrypting the word \"LUXOR\" with key k=3, and discuss why it is easily broken.", model:"Caesar Cipher is a monoalphabetic substitution cipher. <b>Encryption:</b> E(x) = (x + k) mod 26; <b>Decryption:</b> D(x) = (x − k) mod 26, where letters map A=0…Z=25 and k is the shared shift key (a symmetric key). <b>Example (k=3):</b> L(11)→O, U(20)→X, X(23)→(23+3)mod26=0→A, O(14)→R, R(17)→U ⇒ <b>OXARU</b>. <b>Weakness:</b> only 25 possible keys, so brute-force/exhaustive key search breaks it instantly; it is also vulnerable to frequency analysis because each plaintext letter always maps to the same ciphertext letter."},
  {topic:"Affine Cipher", q:"Describe the Affine Cipher encryption and decryption process. State the formulas, explain the constraint on the key 'a', and encrypt the letter 'A' using a=5, b=22.", model:"Affine cipher combines multiplication and shift. <b>Encryption:</b> E(x) = (a·x + b) mod 26. <b>Decryption:</b> D(y) = a⁻¹·(y − b) mod 26, where a⁻¹ is the modular multiplicative inverse of a mod 26. <b>Constraint:</b> gcd(a,26)=1, otherwise the function is not invertible (no unique decryption). <b>Example (a=5,b=22):</b> E('A')=(5·0+22) mod 26 = 22 → <b>W</b>. It is still a substitution cipher and falls to frequency analysis."},
  {topic:"Vigenère Cipher", q:"Explain how the Vigenère (polyalphabetic) cipher encrypts and decrypts text using a keyword, and why it resists simple frequency analysis better than Caesar.", model:"Vigenère uses a repeating keyword to apply a different Caesar shift to each letter. <b>Encryption:</b> Cᵢ = (Pᵢ + Kᵢ) mod 26; <b>Decryption:</b> Pᵢ = (Cᵢ − Kᵢ) mod 26, where Kᵢ is the keyword letter repeated to the length of the message. Because the same plaintext letter can map to different ciphertext letters depending on position, single-letter frequency analysis is defeated. It is still breakable via the Kasiski examination / index of coincidence once the key length is recovered."},
  {topic:"Symmetric vs Asymmetric", q:"Compare symmetric and asymmetric encryption with respect to keys, speed, key distribution, and typical use. Give one example algorithm of each.", model:"<b>Symmetric:</b> the same secret key encrypts and decrypts — D_k(E_k(M))=M. It is fast and ideal for bulk data but suffers from the key-distribution problem (the key must be shared securely). Example: <b>DES/AES</b>. <b>Asymmetric:</b> a key pair — public key encrypts, private key decrypts; the private key cannot feasibly be derived from the public key (mathematical trapdoor). It solves key distribution and enables digital signatures but is much slower. Example: <b>RSA</b>. In practice both are combined: asymmetric crypto exchanges a symmetric session key, which then encrypts the data."},
  {topic:"DES & 3DES", q:"Describe DES and 3DES: block size, key size, and how 3DES strengthens DES. State whether they are symmetric or asymmetric.", model:"<b>DES (Data Encryption Standard):</b> a symmetric block cipher with a <b>64-bit block</b> and an effective <b>56-bit key</b>; the identity D_k(E_k(M))=M holds with the same key. Its 56-bit key is now too short (brute-forceable). <b>3DES (Triple DES):</b> applies DES three times — typically Encrypt-Decrypt-Encrypt with two or three keys — increasing the effective key length and security while keeping the same <b>64-bit block size</b>. 3DES does NOT use a 128-bit block (that is AES). Both are symmetric."},
  {topic:"AES", q:"Explain why AES replaced DES and outline its key/block characteristics. Is AES symmetric or asymmetric?", model:"<b>AES (Advanced Encryption Standard)</b> is a symmetric block cipher using a <b>128-bit block</b> and key sizes of <b>128, 192, or 256 bits</b>. It replaced DES because DES's 56-bit key was brute-forceable and 3DES is slow. AES uses substitution-permutation rounds (SubBytes, ShiftRows, MixColumns, AddRoundKey) and is fast in hardware/software, making it the modern standard for bulk encryption. Decryption applies the inverse rounds with the same key."},
  {topic:"RSA", q:"Explain the principle of RSA encryption and decryption, including which key is used for each direction and what mathematical problem provides its security.", model:"<b>RSA — equation-first reference</b><br><br><b>Key generation</b><br>• pick two large primes &nbsp;<b>p, q</b><br>• &nbsp;<b>n = p · q</b><br>• &nbsp;<b>φ(n) = (p − 1)(q − 1)</b><br>• choose &nbsp;<b>e</b> &nbsp;with &nbsp;<b>1 &lt; e &lt; φ(n)</b>, &nbsp;<b>gcd(e, φ(n)) = 1</b><br>• &nbsp;<b>d ≡ e⁻¹ (mod φ(n))</b> &nbsp;⇔&nbsp; <b>e · d ≡ 1 (mod φ(n))</b><br>• <b>Public key:</b> {e, n} &nbsp;&nbsp;<b>Private key:</b> {d, n}<br><br><b>Core equations</b><br>• <b>Encryption (public key {e,n}):</b> &nbsp;<b>C = Mᵉ mod n</b>, &nbsp;0 ≤ M &lt; n<br>• <b>Decryption (private key {d,n}):</b> &nbsp;<b>M = Cᵈ mod n</b><br>• <b>Round trip:</b> &nbsp;<b>(Mᵉ)ᵈ mod n = M<sup>ed</sup> mod n = M</b><br>• <b>Correctness (Euler):</b> &nbsp;<b>M<sup>ed</sup> ≡ M<sup>1 + k·φ(n)</sup> ≡ M · (M<sup>φ(n)</sup>)<sup>k</sup> ≡ M (mod n)</b><br>• <b>Fermat form (gcd(M,n)=1):</b> &nbsp;<b>M<sup>φ(n)</sup> ≡ 1 (mod n)</b><br><br><b>Digital signature</b><br>• <b>Sign:</b> &nbsp;<b>S = H(M)<sup>d</sup> mod n</b><br>• <b>Verify:</b> &nbsp;<b>S<sup>e</sup> mod n =? H(M)</b><br><br><b>Worked toy example</b> (p = 3, q = 11)<br>• n = 3 · 11 = <b>33</b>, &nbsp;φ(n) = 2 · 10 = <b>20</b><br>• e = <b>7</b> &nbsp;(gcd(7,20)=1), &nbsp;d = <b>3</b> &nbsp;(7 · 3 = 21 ≡ 1 mod 20)<br>• M = 4 &nbsp;→&nbsp; <b>C = 4⁷ mod 33 = 16384 mod 33 = 16</b><br>• &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp; <b>M = 16³ mod 33 = 4096 mod 33 = 4</b> ✓<br><br><b>Security</b> rests on the hardness of <b>integer factorisation</b> of n: an attacker who factors n recovers p, q, then computes <b>φ(n) = (p−1)(q−1)</b> and finally <b>d = e⁻¹ mod φ(n)</b>. No efficient classical algorithm is known, so the private key cannot be derived from the public key {e, n} in any reasonable time."},
  {topic:"Cryptanalysis Attacks", q:"Define the main cryptanalytic attack models (ciphertext-only, known-plaintext, chosen-plaintext, chosen-ciphertext) and state the cryptanalyst's primary goal.", model:"The cryptanalyst's primary goal is to recover the <b>key</b> (not merely one message). <b>Ciphertext-only:</b> attacker has only ciphertext. <b>Known-plaintext:</b> attacker has matching plaintext/ciphertext pairs that were observed. <b>Chosen-plaintext:</b> attacker chooses plaintexts and obtains their ciphertexts. <b>Chosen-ciphertext:</b> attacker chooses ciphertexts and obtains the corresponding plaintexts. Attack complexity is measured by data, processing, and storage requirements, and the overall difficulty is taken as the <b>minimum</b> of these three."}
];

