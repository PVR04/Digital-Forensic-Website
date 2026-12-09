window.DF_DATA = window.DF_DATA || { questions: [] };
window.DF_DATA.questions.push(
  {
    id: "u6-q1",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q1",
    marks: 2,
    type: "Theory",
    co: "CO1",
    source: "expert",
    question: "Define digital evidence analysis and list its main stages.",
    solutionHtml: `<p><strong>Digital Evidence Analysis</strong> is the systematic, scientifically validated phase of a forensic investigation in which extracted digital data is evaluated, correlated, and interpreted to answer case questions (<em>who, what, when, where, how</em>) and test competing hypotheses while preserving integrity.</p>
<h4>Main Stages of Digital Evidence Analysis (and the Investigation Pipeline)</h4>
<ul>
  <li><strong>Preparation &amp; Validation:</strong> Verify working-copy hashes against acquisition hashes before touching the copy.</li>
  <li><strong>Examination (Extraction / Reduction):</strong> Parse file systems, filter known files (e.g., NSRL), carve unallocated space, and decode artifacts into a searchable dataset.</li>
  <li><strong>Analysis (Correlation &amp; Hypothesis Testing):</strong> Link artifacts across sources, build normalized UTC timelines, and test both inculpatory (<em>H</em><sub>1</sub>) and innocent/alternative (<em>H</em><sub>2</sub>) explanations.</li>
  <li><strong>Interpretation &amp; Reporting:</strong> State objective findings tied to source artifacts, quantify confidence/limits, and verify reproducibility.</li>
</ul>`,
    examTip: "For 2 marks, state the crisp definition (testing hypotheses & answering 5Ws on a validated copy) and explicitly list the 4–5 stages in order, distinguishing Examination ('what is there') from Analysis ('what does it mean')."
  },
  {
    id: "u6-q2",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q2",
    marks: 2,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "What is the NSRL hash set, and why do examiners use it?",
    solutionHtml: `<p>The <strong>National Software Reference Library (NSRL)</strong>, maintained by NIST, is a curated reference database of cryptographic hash values (MD5/SHA-1/SHA-256) for known, legitimate software, operating system files, and standard applications (the <em>Reference Data Set — RDS</em>).</p>
<h4>Why Examiners Use It</h4>
<ul>
  <li><strong>Known-Good Filtering (Data Reduction):</strong> Automatically excludes tens or hundreds of thousands of benign OS/application files so examiners focus strictly on unknown, user-created, or suspicious files.</li>
  <li><strong>Speed &amp; Triage Efficiency:</strong> Dramatically reduces manual review backlog and false positives while preserving auditability.</li>
</ul>`,
    examTip: "Always mention NIST, 'known-good' hash filtering, and data reduction / triage speed—examiners award full 2 marks when you note that NSRL removes benign files rather than finding malware directly."
  },
  {
    id: "u6-q3",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q3",
    marks: 2,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "List four types of file metadata that are useful in an investigation.",
    solutionHtml: `<p>Four forensically valuable categories of file metadata:</p>
<ol>
  <li><strong>File-System Timestamps (MACB):</strong> Modified, Accessed, MFT/Metadata Changed, and Born (Created) times (e.g., in NTFS <code>$STANDARD_INFORMATION</code> and <code>$FILE_NAME</code>) for timeline reconstruction and timestomping detection.</li>
  <li><strong>Ownership &amp; Permissions:</strong> User SID/UID, group ID, and ACLs that help attribute file creation or access to a specific account.</li>
  <li><strong>EXIF / Media Metadata:</strong> Embedded camera make/model, serial number, capture timestamp, and GPS coordinates inside JPEG/TIFF images.</li>
  <li><strong>Document / Application Metadata:</strong> Author, Last Saved By, Company, revision number, and editing time stored inside DOCX/PDF/XLSX properties.</li>
</ol>`,
    examTip: "Distinguish file-system metadata (MACB, ownership, file size) from embedded/application metadata (EXIF GPS, Office Author) to demonstrate breadth."
  },
  {
    id: "u6-q4",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q4",
    marks: 5,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Explain how hash values are used to validate evidence before and after analysis.",
    solutionHtml: `<p>Cryptographic hash functions (such as <strong>SHA-256</strong>, often paired with <strong>MD5</strong> or SHA-1 for legacy compatibility) produce a fixed-length digital fingerprint of evidence. Because of the <strong>avalanche effect</strong> and <strong>collision/second-preimage resistance</strong>, altering even a single bit completely changes the digest.</p>
<h4>1. Validation Before Analysis (Acquisition &amp; Intake)</h4>
<ul>
  <li><strong>At Acquisition:</strong> While reading source media through a hardware/software write blocker, the imaging tool computes an acquisition hash (e.g., SHA-256) of the physical disk and writes it to the image log (E01/AFF4 metadata).</li>
  <li><strong>Image Verification:</strong> Immediately after imaging, the forensic image's contents are re-hashed; matching digests prove the forensic image is a bit-for-bit exact copy of the original evidence.</li>
  <li><strong>Working-Copy Check:</strong> Before analysis begins, the examiner creates a working copy and hashes it again to confirm no corruption occurred during transfer or storage.</li>
</ul>
<h4>2. Validation During and After Analysis</h4>
<ul>
  <li><strong>Tool &amp; Export Verification:</strong> Extracted artifacts (e.g., EML files, SQLite databases, carved binaries) are individually hashed when exported so findings remain tied to exact byte sequences.</li>
  <li><strong>Post-Analysis Re-Hashing:</strong> After analysis completes, the working copy (and/or sealed master image) is re-hashed and compared against the initial intake hash.</li>
  <li><strong>Evidentiary Proof:</strong> Identical pre- and post-analysis hashes mathematically refute claims of tampering or accidental modification during examination and support admissibility (e.g., under BSA 2023 Section 63).</li>
</ul>`,
    examTip: "Cover the full lifecycle: Source == Image (acquisition), Working Copy before analysis == Intake hash, and Working Copy after analysis == Intake hash. Mention dual-hashing (MD5 + SHA-256) for 5/5."
  },
  {
    id: "u6-q5",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q5",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain the difference between static and dynamic malware analysis, naming one tool for each.",
    solutionHtml: `<p>Malware analysis combines two complementary approaches to understand what a suspicious binary is and what it does:</p>
<table>
  <thead>
    <tr><th>Dimension</th><th>Static Malware Analysis</th><th>Dynamic Malware Analysis</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Execution</strong></td><td>Sample is <strong>not executed</strong>; examined at rest.</td><td>Sample is <strong>executed inside an isolated sandbox/VM</strong> with snapshots.</td></tr>
    <tr><td><strong>Techniques &amp; Artifacts</strong></td><td>Cryptographic hashing, PE header &amp; section inspection, imported APIs (e.g., <code>VirtualAlloc</code>, <code>CreateRemoteThread</code>), printable strings, Shannon entropy (packing detection), YARA matching, disassembly/decompilation.</td><td>Monitoring live process tree, file-system &amp; Registry edits, mutex creation, API calls, and simulated/captured network traffic (DNS, HTTP C2 beacons).</td></tr>
    <tr><td><strong>Strengths</strong></td><td>Safe, fast, reveals dormant code paths (e.g., kill switches or time bombs) not triggered in a sandbox.</td><td>Directly observes unpacked behaviour, decrypted payloads, and actual IOCs even when the binary is obfuscated or packed.</td></tr>
    <tr><td><strong>Limitations</strong></td><td>Defeated by packing, encryption, or anti-disassembly tricks.</td><td>May fail if malware detects the VM/sandbox or requires specific C2 responses.</td></tr>
    <tr><td><strong>Example Tool</strong></td><td><strong>Ghidra</strong> (or IDA Pro, PEStudio, YARA)</td><td><strong>Process Monitor (Procmon)</strong> / <strong>CAPE Sandbox</strong> (or Wireshark, x64dbg)</td></tr>
  </tbody>
</table>`,
    examTip: "Always use a clear comparison table (Execution, Artifacts Observed, Strengths, Limitations, Named Tool) to score full 5 marks cleanly."
  },
  {
    id: "u6-q6",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q6",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain link (association) analysis and how it helps in a financial fraud investigation.",
    solutionHtml: `<p><strong>Link (Association) Analysis</strong> is an investigative technique that extracts entities (people, accounts, devices, IP addresses, phone numbers, companies) and maps the relationships, transactions, and communication paths between them as a graph of <strong>nodes</strong> and <strong>edges</strong>.</p>
<h4>How It Helps in Financial Fraud Investigations</h4>
<ul>
  <li><strong>Uncovering Hidden Collusion:</strong> Links seemingly unrelated vendors, shell companies, and employees via shared bank accounts, common phone numbers, shared IP logins, or common beneficiaries.</li>
  <li><strong>Tracing Money &amp; Approval Flows:</strong> Maps multi-hop fund transfers, split invoices (just below approval thresholds), and kickback loops across ledgers and bank statements.</li>
  <li><strong>Identifying Key Brokers &amp; Hubs:</strong> Graph centrality exposes central mule accounts, compromised credentials, or masterminds coordinating multiple fraudulent transactions.</li>
  <li><strong>Correlating Cyber + Financial Evidence:</strong> Connects digital traces (e-mail headers, VPN IPs, device MACs, login timestamps) directly to financial events (wire approvals, SWIFT/NEFT transfers).</li>
  <li><strong>Clear Courtroom Visualization:</strong> Tools like <strong>Maltego</strong> or <strong>IBM i2 Analyst's Notebook</strong> turn thousands of raw log rows into an intuitive visual diagram for judges and juries.</li>
</ul>`,
    examTip: "Define nodes (entities) and edges (relationships/transactions), then connect to concrete financial fraud patterns (shell vendors, shared IPs/devices, mule hubs) and name a tool like Maltego or i2."
  },
  {
    id: "u6-q7",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q7",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Explain what volatile memory analysis can reveal that disk analysis cannot.",
    solutionHtml: `<p>Volatile memory (RAM) holds the live runtime state of the operating system and vanishes when power is removed. Memory forensics (e.g., with <strong>Volatility 3</strong>) reveals critical evidence absent from disk:</p>
<ul>
  <li><strong>Fileless &amp; In-Memory Malware:</strong> Code injected directly into legitimate processes (process hollowing, DLL injection, reflective PE loading, PowerShell scripts executed in memory) that never touches disk.</li>
  <li><strong>Active &amp; Recently Closed Network Connections:</strong> Live TCP/UDP sockets, listening ports, remote C2 IP addresses, and owning PIDs (<code>windows.netscan</code>).</li>
  <li><strong>Encryption Keys &amp; Plaintext Secrets:</strong> Full-disk encryption keys (BitLocker, VeraCrypt), decrypted documents, plaintext passwords, session tokens, and browser credentials held in RAM.</li>
  <li><strong>Running &amp; Hidden Processes:</strong> Active process trees, command-line arguments (<code>cmdline</code>), loaded kernel drivers/modules, and rootkit-unlinked processes (<code>psscan</code> vs <code>pslist</code>).</li>
  <li><strong>Transient User &amp; System Artifacts:</strong> Clipboard contents, decrypted chat/incognito browsing fragments, and console command history not flushed to disk.</li>
</ul>`,
    examTip: "List 5 distinct volatile-only categories (fileless malware, network sockets, encryption keys/passwords, running process cmdlines/rootkits, clipboard/incognito traces) and cite Volatility 3."
  },
  {
    id: "u6-q8",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q8",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A data block has four symbols with probabilities 0.4, 0.3, 0.2 and 0.1. Calculate its Shannon entropy in bits per symbol, and explain what an entropy close to 8 bits per byte would indicate in a disk region.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Shannon Entropy &nbsp; H = &minus;&sum; p<sub>i</sub> log<sub>2</sub>(p<sub>i</sub>) &nbsp; bits/symbol</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><code>&minus;0.4 &times; log<sub>2</sub>(0.4) = &minus;0.4 &times; (&minus;1.321928) = 0.528771</code></li>
  <li><code>&minus;0.3 &times; log<sub>2</sub>(0.3) = &minus;0.3 &times; (&minus;1.736966) = 0.521090</code></li>
  <li><code>&minus;0.2 &times; log<sub>2</sub>(0.2) = &minus;0.2 &times; (&minus;2.321928) = 0.464386</code></li>
  <li><code>&minus;0.1 &times; log<sub>2</sub>(0.1) = &minus;0.1 &times; (&minus;3.321928) = 0.332193</code></li>
  <li>Sum: <code>H = 0.528771 + 0.521090 + 0.464386 + 0.332193 = 1.846440</code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Shannon entropy <strong>H &approx; 1.8464 bits/symbol</strong>.</div>
<h4>Forensic Interpretation of Entropy &approx; 8 Bits/Byte</h4>
<p>Since a byte has 256 possible values, the theoretical maximum Shannon entropy is log<sub>2</sub>(256) = <strong>8.0 bits/byte</strong> (occurring when all 256 byte values appear with uniform probability). An observed entropy close to 8 bits/byte (typically &gt; 7.5–7.9) in a disk region strongly indicates <strong>encrypted data</strong> (e.g., VeraCrypt/BitLocker containers, ransomware-encrypted files), <strong>compressed archives</strong> (ZIP/7z/JPEG), or <strong>cryptographically random wipe patterns</strong>—rather than plain text or unallocated zeros.</p>`,
    examTip: "Show every individual −p·log2(p) term before summing (1.8464 bits/symbol) and state all three high-entropy causes: encryption, compression, or random/wiped data."
  },
  {
    id: "u6-q9",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q9",
    marks: 5,
    type: "Numerical",
    co: "CO3",
    source: "expert",
    question: "A JPEG header (FF D8 FF) is found at offset 0x4F000 and its footer (FF D9) ends at offset 0x52BFF inclusive. Calculate the carved file size in bytes and KiB, and the number of 4 KiB clusters it occupies.",
    solutionHtml: `<div class="formula-box"><strong>Formulas:</strong> Inclusive Size = End Offset &minus; Start Offset + 1 &nbsp;|&nbsp; 1 KiB = 1,024 bytes &nbsp;|&nbsp; Clusters = &lceil;Size / Cluster Size&rceil;</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Hexadecimal subtraction:</strong><br>
  <code>0x52BFF &minus; 0x4F000 = 0x3BFF</code><br>
  Because the end offset is <em>inclusive</em>, add 1 byte:<br>
  <code>Size (hex) = 0x3BFF + 1 = 0x3C00</code></li>
  <li><strong>Convert 0x3C00 to decimal bytes:</strong><br>
  <code>(3 &times; 4,096) + (12 &times; 256) + 0 + 0 = 12,288 + 3,072 = <strong>15,360 bytes</strong></code><br>
  <em>(Check: 0x52BFF = 338,943; 0x4F000 = 323,584; 338,943 &minus; 323,584 + 1 = 15,360 bytes.)</em></li>
  <li><strong>Convert to KiB:</strong><br>
  <code>15,360 / 1,024 = <strong>15 KiB</strong></code></li>
  <li><strong>Number of 4 KiB clusters (1 cluster = 4,096 bytes):</strong><br>
  <code>15 KiB / 4 KiB = 3.75 &rArr; &lceil;3.75&rceil; = <strong>4 clusters</strong></code> (leaving <code>1 KiB = 1,024 bytes</code> of file slack in the 4th cluster).</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Carved file size = <strong>15,360 bytes (15 KiB)</strong>; occupies <strong>4 clusters</strong> of 4 KiB each.</div>`,
    examTip: "Do not forget the '+ 1' for inclusive offsets! Showing both hex subtraction (0x3C00) and the 1,024-byte slack observation guarantees full marks."
  },
  {
    id: "u6-q10",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q10",
    marks: 5,
    type: "Numerical",
    co: "CO3",
    source: "expert",
    question: "A disk holds 2,400,000 files. 76% match the NSRL known-good set and 1,150 match a known-bad set. How many unknown files remain for manual review?",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Unknown Files = Total Files &minus; Known-Good (NSRL) &minus; Known-Bad</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Total files on disk:</strong> <code>2,400,000</code></li>
  <li><strong>Known-good (NSRL) matches (76%):</strong><br>
  <code>0.76 &times; 2,400,000 = <strong>1,824,000 files</strong></code> (excluded as benign)</li>
  <li><strong>Known-bad matches:</strong> <code><strong>1,150 files</strong></code> (flagged directly for immediate incident response/evidence review, not unknown)</li>
  <li><strong>Remaining unknown files for manual review:</strong><br>
  <code>2,400,000 &minus; 1,824,000 &minus; 1,150 = <strong>574,850 files</strong></code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> <strong>574,850 unknown files</strong> remain for manual review (plus 1,150 known-bad hits prioritized separately).</div>`,
    examTip: "Explicitly subtract both the 1,824,000 known-good and the 1,150 known-bad files, and briefly note that hash filtering reduced the manual workload by ~76.05%."
  },
  {
    id: "u6-q11",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q11",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "An EXIF timestamp reads 2026:03:14 21:05:40 from a phone set to IST, and the file-system modified time is 2026-03-14 15:36:10 UTC. Convert the EXIF time to UTC and find the difference between the two times. What could explain it?",
    solutionHtml: `<div class="formula-box"><strong>Convention:</strong> IST = UTC + 05:30 &rArr; UTC = IST &minus; 05:30</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert EXIF time to UTC:</strong><br>
  <code>2026-03-14 21:05:40 IST &minus; 05:30 = <strong>2026-03-14 15:35:40 UTC</strong></code></li>
  <li><strong>Compare with File-System Modified Time:</strong><br>
  FS Modified = <code>2026-03-14 15:36:10 UTC</code><br>
  EXIF Capture = <code>2026-03-14 15:35:40 UTC</code></li>
  <li><strong>Time Difference:</strong><br>
  <code>15:36:10 &minus; 15:35:40 = <strong>+30 seconds</strong></code> (the file-system modified timestamp is 30 seconds <em>later</em> than the EXIF capture time).</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> EXIF in UTC = <strong>2026-03-14 15:35:40 UTC</strong>; Difference = <strong>30 seconds</strong> (FS modified time is 30 s later).</div>
<h4>Plausible Forensic Explanations</h4>
<ul>
  <li><strong>Upload / Transfer / Messaging Delay:</strong> The user captured the photo at 15:35:40 UTC and transferred, downloaded, or saved a copy to another folder/device 30 seconds later, updating the file-system modified timestamp.</li>
  <li><strong>Post-Capture Processing or Editing:</strong> Re-saving, cropping, or applying a filter/compression ~30 seconds after taking the photo modified the file on disk while preserving the original EXIF capture tag.</li>
  <li><strong>Minor Clock Skew:</strong> A 30-second drift between the phone's camera clock and the target storage/server clock (if copied to an NTP-synced system).</li>
</ul>`,
    examTip: "Normalize to UTC first, state the exact direction ('30 seconds later'), and give 2–3 concrete benign/forensic explanations (transfer/save delay, post-edit, clock skew)."
  },
  {
    id: "u6-q12",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q12",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A network sensor records an average of 4,500 packets per second of 620 bytes each for 2 hours. Calculate the capture size in decimal GB.",
    solutionHtml: `<div class="formula-box"><strong>Formulas:</strong> Total Bytes = Rate (pkt/s) &times; Packet Size (B) &times; Duration (s) &nbsp;|&nbsp; 1 decimal GB = 10<sup>9</sup> bytes</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Duration in seconds:</strong> <code>2 hours = 2 &times; 3,600 = <strong>7,200 seconds</strong></code></li>
  <li><strong>Data rate per second:</strong> <code>4,500 pkt/s &times; 620 bytes/pkt = <strong>2,790,000 bytes/s</strong></code> (2.79 MB/s)</li>
  <li><strong>Total capture size in bytes:</strong><br>
  <code>2,790,000 &times; 7,200 = <strong>20,088,000,000 bytes</strong></code></li>
  <li><strong>Convert to decimal GB (divide by 10<sup>9</sup>):</strong><br>
  <code>20,088,000,000 / 1,000,000,000 = <strong>20.088 GB</strong></code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Capture size = <strong>20,088,000,000 bytes = 20.088 GB</strong> (decimal).</div>`,
    examTip: "Be careful to use 10^9 (decimal GB, as specified in the question and unit conventions) rather than 2^30 (GiB). Mentioning PCAP header overhead as a real-world note adds polish."
  },
  {
    id: "u6-q13",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q13",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe the steps to list running processes and network connections from a memory image using Volatility.",
    solutionHtml: `<p>Using <strong>Volatility 3</strong> (assuming a validated RAM dump such as <code>memdump.raw</code>):</p>
<ol>
  <li><strong>Verify Memory Image Integrity:</strong> Hash the RAM dump (<code>sha256sum memdump.raw</code>) before starting analysis.</li>
  <li><strong>Identify OS &amp; Kernel Profile:</strong> Inspect system banner, build version, and kernel PDB details.<br>
  <code>vol -f memdump.raw windows.info</code></li>
  <li><strong>List Running Processes (Active &amp; Hidden):</strong>
    <ul>
      <li><code>vol -f memdump.raw windows.pslist</code> — walks the active <code>EPROCESS</code> doubly linked list.</li>
      <li><code>vol -f memdump.raw windows.pstree</code> — displays parent-child relationships (PPID &rarr; PID) to spot abnormal spawns (e.g., <code>winword.exe &rarr; cmd.exe</code>).</li>
      <li><code>vol -f memdump.raw windows.psscan</code> — carves pool tags to uncover hidden/unlinked or terminated processes.</li>
      <li><code>vol -f memdump.raw windows.cmdline</code> — extracts full command-line arguments.</li>
    </ul>
  </li>
  <li><strong>List Network Connections &amp; Sockets:</strong><br>
  <code>vol -f memdump.raw windows.netscan</code> (and <code>windows.netstat</code>) — enumerates active/closed TCP/UDP endpoints, local/remote IPs, ports, connection state, and the <strong>owning PID</strong>.</li>
  <li><strong>Correlate &amp; Document:</strong> Map suspicious remote IPs/ports from <code>netscan</code> back to PIDs in <code>pstree</code>/<code>cmdline</code>, inspect loaded DLLs (<code>windows.dlllist</code>), and record timestamps in UTC.</li>
</ol>`,
    examTip: "Name the exact Volatility 3 plugins (windows.info, pslist/pstree/psscan, cmdline, netscan) and explain why cross-checking pslist against psscan catches rootkits."
  },
  {
    id: "u6-q14",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q14",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Differentiate between file carving and file-system-based recovery, and analyse when each one fails.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Feature</th><th>File-System-Based Recovery</th><th>File Carving (Signature / Structure)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>How It Works</strong></td><td>Reads intact file-system structures (<code>$MFT</code>, FAT table, inodes, directory entries) to locate clusters marked deleted/unallocated.</td><td>Scans raw disk/unallocated bytes for known file headers (magic bytes), footers, or internal structural markers—ignoring file-system metadata.</td></tr>
    <tr><td><strong>Metadata Preserved?</strong></td><td><strong>Yes</strong> — recovers original filename, path, and MACB timestamps.</td><td><strong>No</strong> — filename, folder path, and FS timestamps are lost (carved files get generic names).</td></tr>
    <tr><td><strong>Fragmentation</strong></td><td>Handles fragmented files cleanly as long as cluster runs / FAT pointers remain intact.</td><td>Header-footer carvers fail on fragmented files (produce corrupt/truncated output or false positives).</td></tr>
    <tr><td><strong>When It Fails</strong></td><td>
      <ul>
        <li>File system was reformatted or <code>$MFT</code>/FAT entries were overwritten.</li>
        <li>Raw corrupted media or unknown/damaged partition tables.</li>
        <li>SSD TRIM wiped blocks, or FAT entries were zeroed + file fragmented.</li>
      </ul>
    </td>
    <td>
      <ul>
        <li>File is <strong>fragmented</strong> across non-contiguous clusters.</li>
        <li>File lacks a distinct header/footer (e.g., plain text <code>.txt</code>, CSV, raw logs).</li>
        <li>Clusters are overwritten, encrypted, or cleared by <strong>SSD TRIM</strong>.</li>
      </ul>
    </td></tr>
  </tbody>
</table>`,
    examTip: "Contrast metadata preservation and fragmentation handling, and give three explicit failure scenarios for EACH method to earn 5/5."
  },
  {
    id: "u6-q15",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q15",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Compare a super-timeline built with log2timeline/Plaso with a manually built timeline. Analyse the errors that time zones and clock drift can introduce.",
    solutionHtml: `<h4>Super-Timeline (log2timeline / Plaso) vs. Manual Timeline</h4>
<table>
  <thead>
    <tr><th>Aspect</th><th>Super-Timeline (Plaso / Timesketch)</th><th>Manual Timeline</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Coverage</strong></td><td>Automated ingestion of hundreds of artifacts (<code>$MFT</code>, <code>$UsnJrnl</code>, EVTX, Registry, Prefetch, browser SQLite, logs) into one unified UTC stream.</td><td>Hand-picked key events from selected artifacts only.</td></tr>
    <tr><td><strong>Scale &amp; Speed</strong></td><td>Handles millions of events consistently; ideal for discovering unexpected correlations.</td><td>Fast for narrow questions, but labor-intensive and prone to missing cross-artifact links.</td></tr>
    <tr><td><strong>Noise</strong></td><td>Very high volume of background OS noise; requires filtering and analyst triage.</td><td>Low noise, clean narrative, but susceptible to confirmation bias.</td></tr>
  </tbody>
</table>
<h4>Errors Introduced by Time Zones &amp; Clock Drift</h4>
<ul>
  <li><strong>Time-Zone Mismatch:</strong> Mixing NTFS (UTC), FAT32 (local time), IIS/firewall logs (varying offsets), and EXIF (camera local time) without normalizing to <strong>UTC</strong> causes events to appear hours out of order (e.g., an exfiltration appearing before a login).</li>
  <li><strong>DST (Daylight Saving Time) Shifts:</strong> Historical dates evaluated under current DST rules can shift local timestamps by 1 hour.</li>
  <li><strong>Clock Drift / Skew:</strong> Unsynchronized clocks (e.g., an air-gapped BIOS clock off by 4 minutes, or a phone manually set back) create false causal sequences when correlated against NTP-synced server logs—requiring explicit offset measurement before drawing causal conclusions.</li>
</ul>`,
    examTip: "Include a comparison table (coverage, noise, bias) plus concrete examples of UTC normalization failure, DST shifts, and clock drift breaking causality."
  },
  {
    id: "u6-q16",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q16",
    marks: 5,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Analyse the challenges of analysing cloud data (multi-tenancy, jurisdiction, log retention) compared with on-premises evidence.",
    solutionHtml: `<p>Unlike on-premises evidence—where an investigator physically seizes a drive, attaches a write blocker, and images raw sectors—cloud forensics operates over provider-managed abstractions and introduces major technical and legal hurdles:</p>
<ul>
  <li><strong>Multi-Tenancy &amp; Shared Infrastructure:</strong> Physical drives and hypervisors host many unrelated customers. Examiners cannot seize or image raw physical disks without violating other tenants' privacy; acquisition relies on provider APIs, VM snapshots, or logical exports.</li>
  <li><strong>Jurisdiction &amp; Cross-Border Legal Process:</strong> Data, backups, and replicas may span multiple countries under conflicting privacy/sovereignty laws (e.g., GDPR, CLOUD Act, Indian DPDP Act / BSA), slowing warrants and Mutual Legal Assistance Treaties (MLATs).</li>
  <li><strong>Short Log Retention &amp; Ephemerality:</strong> Containers, serverless functions, and auto-scaled VMs are short-lived; once terminated, RAM and ephemeral disks vanish. Default cloud audit logs (CloudTrail, M365 Unified Audit Log) often expire quickly unless preservation holds are issued early.</li>
  <li><strong>Trust &amp; Validation Limits:</strong> Examiners depend on the Cloud Service Provider (CSP) for collection and must verify export hashes and provider documentation rather than controlling hardware write-blocking directly.</li>
</ul>`,
    examTip: "Contrast physical raw imaging (on-prem) against API/snapshot logical acquisition (cloud) across all three named pillars: multi-tenancy, jurisdiction, and ephemeral log retention."
  },
  {
    id: "u6-q17",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q17",
    marks: 10,
    type: "Case-based",
    co: "CO3",
    source: "expert",
    question: "An image shared on social media is suspected to be manipulated. Analyse how metadata, compression artefacts, error level analysis and reverse image search can establish whether it is authentic.",
    solutionHtml: `<p>Establishing the authenticity of a social media image requires correlating independent technical signals while accounting for <strong>benign platform re-encoding</strong> (platforms like WhatsApp, Instagram, and X routinely strip EXIF tags and recompress images on upload).</p>
<h4>1. Metadata Analysis (EXIF / XMP / IPTC)</h4>
<ul>
  <li><strong>What to check:</strong> Camera make/model, lens serial number, capture timestamp (<code>DateTimeOriginal</code>), GPS coordinates, thumbnail embedded inside EXIF (sometimes retains the unedited original!), and <code>Software</code> tags (e.g., <em>Adobe Photoshop</em>, <em>GIMP</em>).</li>
  <li><strong>Forensic caution:</strong> Stripped EXIF on social media is <em>normal</em> and does not prove tampering; similarly, EXIF can be forged. Always seek the original camera/phone file when possible.</li>
</ul>
<h4>2. Compression Artefacts (JPEG Quantization &amp; Double Compression)</h4>
<ul>
  <li><strong>DCT Block &amp; Quantization Tables:</strong> Cameras embed characteristic JPEG quantization tables. If an image is edited and re-saved, it undergoes <strong>double JPEG compression</strong>, creating periodic histogram anomalies in DCT coefficients and misaligned 8&times;8 block grids in pasted regions.</li>
  <li><strong>PRNU (Sensor Noise) Check:</strong> Comparing the image's Photo-Response Non-Uniformity noise pattern against a suspect camera links an uncropped original to a specific sensor—or reveals missing noise in spliced zones.</li>
</ul>
<h4>3. Error Level Analysis (ELA)</h4>
<ul>
  <li><strong>Principle:</strong> Re-saves the suspect JPEG at a known quality (e.g., 95%) and measures the per-pixel error difference. Unaltered regions at uniform compression decay evenly; a region spliced from another source or edited at a different quality level shows noticeably brighter or darker error residuals.</li>
  <li><strong>Limitations:</strong> High-contrast edges naturally show higher ELA residuals, and repeated social-media recompression can wash out subtle differences—so ELA is an investigative <strong>lead, not standalone proof</strong>.</li>
</ul>
<h4>4. Reverse Image Search &amp; Provenance Correlation</h4>
<ul>
  <li><strong>Purpose:</strong> Searching the image (or cropped elements) across Google Lens, TinEye, Yandex, and Bing identifies earlier appearances online, original uncropped versions, and whether an old photo is being recycled out of context (<em>cheapfake / misattribution</em>).</li>
  <li><strong>Synthesis:</strong> Combine reverse search (earlier unedited baseline), metadata/EXIF thumbnails, quantization/DCT anomalies, and ELA residuals to form a balanced conclusion stating confidence and platform-processing caveats.</li>
</ul>`,
    examTip: "For 10 marks, dedicate clear subsections to all 4 techniques AND explicitly highlight social-media caveats (EXIF stripping & recompression) so you do not overstate ELA alone as proof."
  },
  {
    id: "u6-q18",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q18",
    marks: 10,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Evaluate open-source tools (Autopsy, Volatility) against commercial suites (FTK, EnCase, Magnet AXIOM) for a state cyber-cell lab, considering cost, validation, court acceptance and training.",
    solutionHtml: `<p>A state cyber-cell lab handles high case volumes across disk, memory, mobile, and cloud sources under strict budget and courtroom scrutiny. Evaluating both categories across the four criteria:</p>
<table>
  <thead>
    <tr><th>Criterion</th><th>Open-Source (Autopsy, Volatility 3, TSK)</th><th>Commercial Suites (FTK, EnCase, Magnet AXIOM)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Cost &amp; Licensing</strong></td><td><strong>Zero license cost</strong>; scales across unlimited lab workstations and training machines without annual per-seat fees.</td><td><strong>High upfront + annual maintenance</strong> (dongles/seats); strains public-sector budgets if every investigator needs a full license.</td></tr>
    <tr><td><strong>2. Tool Validation</strong></td><td>Source code is <strong>transparent and auditable</strong>; tools can be validated in-house on NIST CFReDS/known-truth images and tested via NIST CFTT.</td><td>Vendor-tested and covered extensively by <strong>NIST CFTT</strong>, though proprietary parsing logic is closed-source.</td></tr>
    <tr><td><strong>3. Court Acceptance</strong></td><td>Widely accepted when paired with proper validation logs, dual hashing, and reproducible documentation (especially Volatility for RAM and TSK/Autopsy).</td><td><strong>Long-established courtroom pedigree</strong>; judges and opposing counsel recognize EnCase/FTK/AXIOM reports, reducing Daubert/expert challenges.</td></tr>
    <tr><td><strong>4. Training &amp; Usability</strong></td><td>Steeper CLI/technical learning curve (especially Volatility 3); slower automated correlation across mobile + cloud + PC in one UI.</td><td>Polished GUIs, automated artifact correlation, built-in reporting templates, and vendor-certified training programs speed up new analysts.</td></tr>
  </tbody>
</table>
<h4>Recommended Hybrid Strategy for a State Cyber-Cell</h4>
<p>Adopt a <strong>tiered hybrid model</strong>: deploy <strong>Autopsy + The Sleuth Kit + Volatility 3 + Eric Zimmerman tools</strong> on all triage and RAM workstations (zero licensing cost, full transparency), and maintain a smaller pool of <strong>Magnet AXIOM / FTK / EnCase</strong> seats for complex multi-device cases, mobile/cloud correlation, and independent cross-tool verification of critical findings.</p>`,
    examTip: "Evaluate all 4 required criteria in a structured matrix and finish with a concrete, realistic recommendation (hybrid deployment + cross-tool verification)."
  },
  {
    id: "u6-q19",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q19",
    marks: 10,
    type: "Case-based",
    co: "CO1",
    source: "expert",
    question: "A defence expert claims the evidence was altered during analysis. Evaluate how hashing, write blockers, tool audit logs and chain-of-custody records would support or refute this claim.",
    solutionHtml: `<p>When opposing counsel alleges post-seizure alteration, the prosecution/examiner must prove <strong>evidence integrity</strong> end-to-end. Each of the four controls either decisively refutes the claim—or exposes a genuine gap if mishandled:</p>
<h4>1. Cryptographic Hashing (MD5 + SHA-256)</h4>
<ul>
  <li><strong>Refutes claim:</strong> If the acquisition SHA-256 hash recorded at seizure matches (a) the image verification hash, (b) the pre-analysis working-copy hash, and (c) the post-analysis hash, it is mathematically infeasible that even a single bit changed during analysis.</li>
  <li><strong>Supports defence if weak:</strong> Missing intake hashes, reliance solely on a broken algorithm without secondary checks, or unexplained hash mismatches undermine integrity.</li>
</ul>
<h4>2. Hardware / Software Write Blockers</h4>
<ul>
  <li><strong>Refutes claim:</strong> Documenting the make, model, serial number, and validation status of the hardware write blocker used during imaging proves no write commands (not even OS mount metadata or access-time updates) reached the original drive, and confirming analysis ran strictly on a read-only working copy.</li>
  <li><strong>Supports defence if absent:</strong> Imaging a live/raw drive without write protection allows OS writes (e.g., <code>System Volume Information</code>) that permanently alter timestamps and unallocated space.</li>
</ul>
<h4>3. Forensic Tool Audit Logs &amp; Reproducibility</h4>
<ul>
  <li><strong>Refutes claim:</strong> Complete tool logs (tool version, command/action timestamps, case database logs, read-only mount flags) show every read operation performed and allow an independent defence expert to repeat the exact steps on a verified copy and get identical results.</li>
  <li><strong>Supports defence if missing:</strong> Unlogged manual edits, unverified scripts, or inability to reproduce exported artifacts cast doubt on methodology.</li>
</ul>
<h4>4. Chain-of-Custody (CoC) Records</h4>
<ul>
  <li><strong>Refutes claim:</strong> An unbroken chronological log (evidence tag, seal numbers, custodian signatures, UTC dates/times, purpose of every transfer and locker access) proves no unauthorized person had physical or logical access to modify the media.</li>
  <li><strong>Supports defence if broken:</strong> Unaccounted time gaps, broken tamper-evident seals, or unsigned transfers give the defence plausible opportunity for tampering.</li>
</ul>
<div class="answer-highlight"><strong>Conclusion:</strong> Integrity is a chain—matching SHA-256 hashes + validated write blocking + complete tool logs + unbroken CoC jointly refute alteration; a failure in any single link weakens evidentiary weight.</div>`,
    examTip: "Notice the prompt says 'support OR refute'—score maximum marks by explaining BOTH sides (what proves integrity vs. what failure would validate the defence's claim) for each of the four controls."
  },
  {
    id: "u6-q20",
    unit: 6,
    unitLabel: "Unit VI",
    qNum: "Q20",
    marks: 10,
    type: "Design",
    co: "CO4",
    source: "expert",
    question: "Design an analysis workflow for a ransomware incident on a corporate file server, covering memory, disk, network and log sources and the order in which you would examine them.",
    solutionHtml: `<p>A ransomware incident requires balancing <strong>rapid containment</strong> with <strong>forensic preservation</strong> in strict <strong>order of volatility (RFC 3227)</strong> so encryption keys, in-memory payloads, and lateral-movement trails are not destroyed.</p>
<h4>Phase 0: Immediate Isolation &amp; Preservation (Before Rebooting!)</h4>
<ul>
  <li>Disconnect network interfaces (or isolate VLAN/EDR containment) <strong>without powering off</strong> the server so RAM remains intact.</li>
  <li>Start continuous documentation and chain-of-custody logs.</li>
</ul>
<h4>Phase 1: Volatile Memory &amp; Live State (Examine First)</h4>
<ul>
  <li><strong>Capture &amp; Hash:</strong> Acquire full RAM dump (e.g., WinPmem/Magnet RAM Capture) + active network connections/routing/ARP tables.</li>
  <li><strong>Analyse with Volatility 3:</strong> Identify active ransomware PIDs (<code>pslist</code>/<code>pstree</code>), command-line flags (<code>cmdline</code>), injected code, active C2 sockets (<code>netscan</code>), and attempt extraction of encryption keys or ransom-note artifacts before process termination.</li>
</ul>
<h4>Phase 2: Network &amp; Perimeter Telemetry (Examine Second)</h4>
<ul>
  <li><strong>Sources:</strong> Firewall logs, IDS/IPS alerts, DNS query logs, proxy logs, VPN/RDP gateway logs, and PCAPs.</li>
  <li><strong>Goal:</strong> Identify initial access vector (e.g., brute-forced RDP, phishing-stolen VPN creds), C2 IPs/domains, data exfiltration spikes (double extortion), and lateral movement across internal subnets.</li>
</ul>
<h4>Phase 3: Server &amp; Central Logs (Examine Third)</h4>
<ul>
  <li><strong>Sources:</strong> Windows Security (<code>4624</code>/<code>4625</code> RDP/network logons, <code>4688</code> process creation, <code>1102</code> log clearing), System (<code>7045</code> malicious service creation), PowerShell Operational logs, and external <strong>SIEM/syslog</strong> (which survives local wiping).</li>
  <li><strong>Goal:</strong> Trace privilege escalation, disabled AV/backup services (<code>vssadmin delete shadows</code>), and attacker dwell time.</li>
</ul>
<h4>Phase 4: Disk Image &amp; Storage Analysis (Examine Fourth)</h4>
<ul>
  <li><strong>Acquire &amp; Verify:</strong> Perform write-blocked disk imaging (E01/raw) of the server and backup repository; compute SHA-256 hashes.</li>
  <li><strong>Analyse on Working Copy:</strong> Recover ransomware binary &amp; ransom note; inspect <code>$MFT</code> / <code>$UsnJrnl</code> for mass file-rename/encryption bursts, Prefetch/Amcache/ShimCache for attacker tools, and check intact Volume Shadow Copies or immutable/offline backups for recovery.</li>
</ul>
<h4>Phase 5: Correlation, Super-Timeline &amp; Reporting</h4>
<ul>
  <li>Normalize all four sources to <strong>UTC</strong> (via Plaso/Timesketch) to produce a unified attack timeline (Initial Access &rarr; Privilege Escalation &rarr; Lateral Movement &rarr; Exfiltration &rarr; Encryption) and deliver actionable IOCs and a court-ready report.</li>
</ul>`,
    examTip: "Explicitly justify the ORDER (Memory -> Network/SIEM Logs -> Disk -> Unified UTC Timeline) using Order of Volatility and double-extortion triage."
  }
);
