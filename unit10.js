window.DF_DATA = window.DF_DATA || { questions: [] };
window.DF_DATA.questions.push(
  {
    id: "u10-q81",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q81",
    marks: 2,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Define anti-forensics and name its four main categories.",
    solutionHtml: `<p><strong>Anti-Forensics</strong> is any deliberate attempt to destroy, hide, alter, or obscure digital evidence—or to impede, slow down, or undermine the reliability of a forensic examination.</p>
<h4>Four Main Categories (Unit X Framework)</h4>
<ol>
  <li><strong>Data Destruction (Destroy):</strong> Wiping tools (SDelete, shred, DBAN), secure erase, SSD TRIM triggers, and physical destruction/degaussing.</li>
  <li><strong>Data Hiding (Hide):</strong> Encryption (full-disk, hidden volumes), steganography, NTFS Alternate Data Streams (ADS), slack space, and HPA/DCO.</li>
  <li><strong>Artifact &amp; Trail Obfuscation (Obscure):</strong> Timestomping, Windows event log clearing (Event 1102), Tor/VPNs, private browsing, and spoofed headers.</li>
  <li><strong>Attacks Against Forensic Tools (Attack Tools):</strong> Malformed files/headers, zip bombs, compression bombs, and forensic-tool detection/evasion.</li>
</ol>`,
    examTip: "Give the exact definition and name all 4 categories from Unit X slides (Destroy, Hide, Obscure, Attack tools) with one concrete example each."
  },
  {
    id: "u10-q82",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q82",
    marks: 2,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "List the main elements of a digital forensic report.",
    solutionHtml: `<p>The eight standard elements of a court-ready digital forensic report:</p>
<ol>
  <li><strong>Title Page &amp; Case Details</strong> (case number, examiner, dates, version)</li>
  <li><strong>Executive Summary</strong> (plain-language findings for non-specialists)</li>
  <li><strong>Scope &amp; Authorisation</strong> (investigative questions and legal basis)</li>
  <li><strong>Evidence &amp; Chain of Custody</strong> (seized items, serial numbers, SHA-256/MD5 hashes)</li>
  <li><strong>Tools &amp; Methodology</strong> (tool versions, repeatable steps)</li>
  <li><strong>Findings</strong> (objective facts in UTC tied to source artefacts)</li>
  <li><strong>Conclusions</strong> (opinions grounded in findings, stating limitations)</li>
  <li><strong>Appendices</strong> (raw headers, timelines, logs, glossary, legal certificates)</li>
</ol>`,
    examTip: "Listing all 8 structured elements in logical order (Title -> Exec Summary -> Scope -> Evidence/CoC -> Tools/Method -> Findings -> Conclusions -> Appendices) secures 2/2."
  },
  {
    id: "u10-q83",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q83",
    marks: 2,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "What are the Host Protected Area (HPA) and Device Configuration Overlay (DCO)?",
    solutionHtml: `<ul>
  <li><strong>Host Protected Area (HPA):</strong> A reserved region at the end of a hard disk introduced in ATA-4, normally used by vendors for BIOS/recovery tools. Because the OS and BIOS only see up to the reported maximum LBA, suspects can use ATA commands (<code>SET MAX ADDRESS</code>) to hide data inside an HPA invisible to standard OS/logical imaging.</li>
  <li><strong>Device Configuration Overlay (DCO):</strong> Introduced in ATA-6, a lower-level firmware feature allowing vendors to restrict the apparent size and reported features of a drive (even hiding an HPA).</li>
</ul>
<p><strong>Forensic Detection:</strong> Forensic hardware imagers/tools (e.g., <code>hdparm -N</code>, <code>disk_stat</code> in TSK) compare the OS-reported max LBA against the drive's native hardware max LBA to detect and acquire hidden HPA/DCO sectors.</p>`,
    examTip: "Define both ATA firmware areas (invisible past reported max LBA) and mention comparing reported vs. native max LBA to detect them."
  },
  {
    id: "u10-q84",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q84",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Explain timestomping and how an examiner detects it.",
    solutionHtml: `<p><strong>Timestomping</strong> is an anti-forensic obfuscation technique in which an attacker alters a file's MACB timestamps (using utilities such as Metasploit <code>timestomp</code>, <code>SetMACE</code>, or PowerShell's <code>.CreationTime</code>) to make malicious files look old or align with legitimate OS files.</p>
<h4>How an Examiner Detects Timestomping (NTFS)</h4>
<ol>
  <li><strong>Compare <code>$STANDARD_INFORMATION ($SI)</code> vs. <code>$FILE_NAME ($FN)</code>:</strong> User-mode tools can freely rewrite <code>$SI</code> timestamps, whereas <code>$FN</code> timestamps are updated only by the Windows kernel. Whenever <strong><code>$SI Born (Created) &lt; $FN Born (Created)</code></strong>, timestomping is strongly indicated.</li>
  <li><strong>Check Sub-Second Precision:</strong> NTFS records timestamps to 100-nanosecond accuracy. Many timestomping tools zero out fractional seconds (e.g., ending in <code>.0000000</code>), creating an immediate anomaly against non-zeroed <code>$FN</code> entries.</li>
  <li><strong>Correlate <code>$UsnJrnl</code> &amp; <code>$LogFile</code>:</strong> Sequence numbers and timestamps in the NTFS journals follow chronological order—an old <code>$SI</code> timestamp paired with a recent <code>$UsnJrnl</code> creation/rename entry exposes tampering.</li>
  <li><strong>Cross-Check External Execution &amp; System Logs:</strong> Compare against Prefetch run times, Amcache first-seen timestamps, Security logs, and browser download histories.</li>
</ol>`,
    examTip: "Name all 4 detection methods: $SI vs $FN ($SI Born < $FN Born), zeroed 100-ns subseconds, $UsnJrnl/$LogFile sequence anomalies, and Prefetch/Amcache correlation."
  },
  {
    id: "u10-q85",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q85",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Explain TRIM and why deleted data is harder to recover from an SSD than from an HDD.",
    solutionHtml: `<h4>Why HDD Deletion Leaves Data Recoverable</h4>
<p>On a traditional magnetic Hard Disk Drive (HDD), deleting a file only updates file-system metadata (marking the <code>$MFT</code> record/FAT entry free); the magnetic sectors retain the old file bytes untouched until new data overwrites them, enabling carving.</p>
<h4>How SSD TRIM Works &amp; Why Recovery Fails</h4>
<ul>
  <li><strong>NAND Flash Physics:</strong> SSDs cannot overwrite flash pages directly in place—a full flash block must first be erased before new data can be written. Without advance cleanup, writes suffer severe performance degradation.</li>
  <li><strong>The <code>TRIM</code> Command (ATA TRIM / SCSI UNMAP / NVMe Deallocate):</strong> When a file is deleted on a TRIM-enabled OS/SSD, the OS immediately notifies the SSD controller which Logical Block Addresses (LBAs) are no longer in use.</li>
  <li><strong>Controller Garbage Collection &amp; Deterministic Zeroes:</strong> The SSD controller unmaps those LBAs and schedules background garbage collection to physically erase the NAND blocks. With <em>Deterministic Read Zero After TRIM (DZAT)</em>, any subsequent forensic read of those deleted sectors immediately returns <code>0x00</code>—rendering file-system recovery and file carving impossible even before any new data is written.</li>
  <li><strong>Forensic Countermeasure:</strong> Image SSDs as quickly as possible (or capture live RAM / Volume Shadow Copies / cloud backups before TRIM/garbage collection completes).</li>
</ul>`,
    examTip: "Contrast HDD metadata-only deletion with SSD NAND erase blocks + TRIM/UNMAP + background garbage collection + DZAT returning zeros."
  },
  {
    id: "u10-q86",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q86",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Explain the difference between encryption and steganography as anti-forensic techniques.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Dimension</th><th>Encryption</th><th>Steganography</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Core Goal</strong></td><td><strong>Hides the meaning (confidentiality)</strong> of data by transforming plaintext into unreadable ciphertext.</td><td><strong>Hides the very existence</strong> of secret data inside an innocent-looking carrier file (BMP/PNG image, WAV audio, video).</td></tr>
    <tr><td><strong>Suspicion Footprint</strong></td><td><strong>Obviously noticeable:</strong> high Shannon entropy (~7.9–8.0 bits/byte), encrypted headers (BitLocker, VeraCrypt, PGP), or encrypted ZIPs tell the examiner secret data is present.</td><td><strong>Covert:</strong> carrier still opens and looks/sounds normal to casual inspection (e.g., modifying 1–2 LSBs per colour channel causes imperceptible change).</td></tr>
    <tr><td><strong>Example Tools / Techniques</strong></td><td>BitLocker, VeraCrypt (including hidden volumes), FileVault, GPG, AES-encrypted archives.</td><td>LSB (Least Significant Bit) substitution, OpenStego, Steghide, silent whitespace/EOF appending.</td></tr>
    <tr><td><strong>Forensic Countermeasures</strong></td><td>Live RAM capture (recover FDE keys before power-off), search for recovery keys in AD/Microsoft accounts, password cracking, look for written keys.</td><td>Hash comparison against original clean carrier, statistical steganalysis (chi-square, RS analysis), high-frequency noise checks, and hunting stego tool execution in Prefetch/Amcache.</td></tr>
  </tbody>
</table>`,
    examTip: "Lead with the crisp rule: 'Encryption hides meaning; steganography hides existence', then contrast entropy visibility, examples, and countermeasures."
  },
  {
    id: "u10-q87",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q87",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Explain the role of technical and administrative peer review in forensic report writing.",
    solutionHtml: `<p>Before any digital forensic report leaves the laboratory for investigators or court, it undergoes two distinct, documented quality-assurance reviews:</p>
<h4>1. Technical Peer Review (Performed by a Qualified Second Examiner)</h4>
<ul>
  <li><strong>Methodology &amp; Tool Validation:</strong> Verifies that accepted, validated forensic tools and sound methods were applied consistently on hash-verified working copies.</li>
  <li><strong>Verification of Figures, Hashes &amp; Timestamps:</strong> Independently re-checks SHA-256/MD5 hashes, epoch/UTC timestamp conversions, numerical calculations, and artefact interpretations.</li>
  <li><strong>Objectivity &amp; Logic Check:</strong> Ensures conclusions do not overstate what the evidence proves, alternative hypotheses were fairly considered, and limitations are explicitly stated.</li>
</ul>
<h4>2. Administrative Review (Performed by Supervisor / QA Reviewer)</h4>
<ul>
  <li><strong>Case Details &amp; Compliance:</strong> Confirms case numbers, exhibit tags, dates, warrant/scope alignment, and chain-of-custody references match lab records.</li>
  <li><strong>Clarity, Formatting &amp; Sign-Off:</strong> Checks grammar, spelling, consistent glossary definitions for non-technical readers, version control, and signatures of both author and reviewers (supporting ISO/IEC 17025 lab accreditation and courtroom credibility).</li>
</ul>`,
    examTip: "Clearly separate Technical Review (methods, hashes, timestamps, unbiased conclusions checked by another examiner) from Administrative Review (case metadata, scope, formatting, sign-off)."
  },
  {
    id: "u10-q88",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q88",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "An 800 × 600, 24-bit BMP image hides data using 2 least significant bits per colour channel. Calculate the maximum payload in bytes and KiB. Can a 300,000-byte file be hidden?",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Max Payload (bits) = Width &times; Height &times; Channels &times; LSBs_per_channel &nbsp;|&nbsp; 1 KiB = 1,024 bytes</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Determine colour channels:</strong> A 24-bit BMP image uses <strong>3 colour channels</strong> (R, G, B at 8 bits each).</li>
  <li><strong>Calculate capacity in bits:</strong><br>
  <code>800 &times; 600 &times; 3 channels &times; 2 bits/channel = 480,000 &times; 6 = <strong>2,880,000 bits</strong></code></li>
  <li><strong>Convert to bytes:</strong><br>
  <code>2,880,000 / 8 = <strong>360,000 bytes</strong></code></li>
  <li><strong>Convert to KiB:</strong><br>
  <code>360,000 / 1,024 = <strong>351.5625 KiB</strong></code></li>
  <li><strong>Can a 300,000-byte file be hidden?</strong><br>
  Since <code>360,000 bytes &ge; 300,000 bytes</code> (leaving <code>60,000 bytes</code> spare for steganographic header/metadata), <strong>YES</strong>, the 300,000-byte file can be hidden.</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Max payload = <strong>360,000 bytes (351.5625 KiB)</strong>. <strong>Yes</strong>, a 300,000-byte file fits inside the image.</div>`,
    examTip: "Explicitly state that 24-bit RGB = 3 channels (not 1!), divide bits by 8 for bytes (360,000 B), divide by 1,024 for KiB (351.5625 KiB), and answer Yes clearly."
  },
  {
    id: "u10-q89",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q89",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A 3-minute uncompressed WAV file (44.1 kHz, 16-bit, stereo) hides data in 1 LSB per sample. Calculate the maximum payload in bytes and MiB.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Total Channel Samples = Duration (s) &times; Sample Rate (Hz) &times; Channels &nbsp;|&nbsp; 1 MiB = 2<sup>20</sup> = 1,048,576 bytes</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Duration in seconds:</strong> <code>3 minutes = 3 &times; 60 = <strong>180 seconds</strong></code></li>
  <li><strong>Total channel samples (stereo = 2 channels):</strong><br>
  <code>180 s &times; 44,100 samples/s/channel &times; 2 channels = <strong>15,876,000 samples</strong></code><br>
  <em>(Note: 16-bit sample depth affects audio resolution/size, while 1 LSB per 16-bit channel sample yields 1 hidden bit per sample.)</em></li>
  <li><strong>Maximum payload in bits &amp; bytes (1 LSB per sample):</strong><br>
  <code>15,876,000 bits / 8 = <strong>1,984,500 bytes</strong></code></li>
  <li><strong>Convert to MiB:</strong><br>
  <code>1,984,500 / 1,048,576 &approx; <strong>1.8926 MiB</strong></code> (exact: 1.892567 MiB).</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Maximum payload = <strong>1,984,500 bytes &approx; 1.8926 MiB</strong>.</div>`,
    examTip: "Do not multiply by 16 bits! You only take 1 LSB per 16-bit sample, and do NOT forget ×2 for stereo channels (15,876,000 bits -> 1,984,500 bytes -> 1.8926 MiB)."
  },
  {
    id: "u10-q90",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q90",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A suspect wipe a 500 GB (5 × 10¹¹ bytes) disk with a 7-pass overwrite at a sustained 120 MB/s. Calculate the time per pass and the total time in hh:mm:ss.",
    solutionHtml: `<div class="formula-box"><strong>Convention:</strong> 1 MB = 10<sup>6</sup> bytes &rArr; 120 MB/s = 1.2 &times; 10<sup>8</sup> bytes/s &nbsp;|&nbsp; Time = Size / Speed</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Time for 1 pass:</strong><br>
  <code>t<sub>pass</sub> = (5 &times; 10<sup>11</sup> bytes) / (120 &times; 10<sup>6</sup> bytes/s) = 5,000 / 1.2 = <strong>4,166.67 seconds</strong></code> (exact: 4,166&#8532; s)</li>
  <li><strong>Convert 1 pass to <code>hh:mm:ss</code>:</strong><br>
  <code>4,166.67 s = 1 hr (3,600 s) + 9 min (540 s) + 26.67 s &approx; <strong>01:09:27</strong></code></li>
  <li><strong>Total time for 7 passes:</strong><br>
  <code>t<sub>total</sub> = 7 &times; 4,166.6667 s = <strong>29,166.67 seconds</strong></code></li>
  <li><strong>Convert total time to <code>hh:mm:ss</code>:</strong><br>
  <code>29,166.67 &divide; 3,600 = 8 hours</code> (<code>28,800 s</code>), remainder <code>366.67 s</code><br>
  <code>366.67 s = 6 minutes (360 s) + 6.67 seconds &approx; <strong>08:06:07</strong></code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Time per pass = <strong>01:09:27</strong> (4,166.67 s); Total 7-pass time = <strong>08:06:07</strong> (29,166.67 s).</div>`,
    examTip: "Notice both 500 GB and 120 MB/s use decimal powers (10^11 and 10^6). Show exact seconds (4,166.67 s and 29,166.67 s) before rounding to hh:mm:ss (01:09:27 and 08:06:07)."
  },
  {
    id: "u10-q91",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q91",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "Three files named report.docx, photo.jpg and notes.txt begin with the bytes 25 50 44 46, 50 4B 03 04 and 4D 5A. Identify the true type of each and explain how signature analysis exposes extension changes.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Filename</th><th>Header Magic Bytes (Hex)</th><th>ASCII</th><th>True File Type Identified</th></tr>
  </thead>
  <tbody>
    <tr><td><code>report.docx</code></td><td><code>25 50 44 46</code></td><td><code>%PDF</code></td><td><strong>PDF Document (<code>.pdf</code>)</strong> — disguised as a Word file</td></tr>
    <tr><td><code>photo.jpg</code></td><td><code>50 4B 03 04</code></td><td><code>PK..</code></td><td><strong>ZIP Archive / OOXML Container</strong> (<code>.zip</code>, <code>.docx</code>, <code>.xlsx</code>, <code>.apk</code>) — disguised as a JPEG image</td></tr>
    <tr><td><code>notes.txt</code></td><td><code>4D 5A</code></td><td><code>MZ</code></td><td><strong>Windows PE Executable / DLL</strong> (<code>.exe</code> / <code>.dll</code>) — high-risk masqueraded binary!</td></tr>
  </tbody>
</table>
<h4>How Signature Analysis Exposes Extension Changes</h4>
<p>File extensions (<code>.docx</code>, <code>.jpg</code>, <code>.txt</code>) are arbitrary labels in directory metadata that a suspect can rename in seconds without altering file content. Operating systems and applications identify binary formats via fixed <strong>magic-number byte signatures</strong> at offset <code>0x00</code> (and sometimes footers like <code>FF D9</code> or <code>%%EOF</code>). Forensic tools (Autopsy, EnCase, FTK, Unix <code>file</code>) parse the raw header bytes of every file and compare them against the declared extension—automatically flagging <strong>extension mismatches</strong> (such as <code>notes.txt</code> hiding an <code>MZ</code> executable).</p>`,
    examTip: "Correctly map all three magic signatures (%PDF, PK.. ZIP/OOXML, MZ PE executable) and explain why comparing offset-0 magic bytes against the metadata extension exposes masquerading."
  },
  {
    id: "u10-q92",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q92",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Write a clear, sourced finding statement for a USB device connection, given its USBSTOR first-install time and an LNK file pointing to the drive.",
    solutionHtml: `<p>A court-ready forensic finding statement must state verifiable facts first, normalize timestamps to <strong>UTC</strong>, cite the exact source artefact for every claim, and avoid stating legal guilt or unsupported intent.</p>
<h4>Model Finding Statement (Unit X Standard)</h4>
<div class="answer-highlight">
  <p><strong>Finding — Removable Storage Connection and File Access:</strong><br>
  At <strong>2026-03-14 18:42:10 UTC</strong> (00:12:10 IST on 15 March 2026), a USB mass-storage device (SanDisk Ultra USB 3.0, Serial Number <code>4C530001231029114205</code>) was first installed and connected to the seized workstation, as recorded in the Windows Registry <code>SYSTEM\ControlSet001\Enum\USBSTOR</code> hive (corroborated by <code>C:\Windows\inf\setupapi.dev.log</code>) and assigned drive letter <code>E:\</code> (<code>SYSTEM\MountedDevices</code>).</p>
  <p>Subsequently, at <strong>2026-03-14 18:44:05 UTC</strong>, a Windows shortcut file (<code>Q1_Financials.xlsx.lnk</code>) was created in the user profile <code>C:\Users\RMehta\AppData\Roaming\Microsoft\Windows\Recent\</code> pointing to target path <code>E:\Q1_Financials.xlsx</code> on volume serial <code>A4B2-9C10</code> (Removable Media).</p>
  <p><strong>Interpretation &amp; Limitation:</strong> These corroborated artefacts are consistent with the SanDisk USB device being connected under user account <code>RMehta</code> and the file <code>E:\Q1_Financials.xlsx</code> being opened/accessed at the stated time; they do not independently identify the physical individual operating the keyboard without corroborating physical-access or authentication logs.</p>
</div>
<h4>Why This Statement Scores Full Marks</h4>
<ul>
  <li>All times normalized to <strong>UTC</strong>; exact Registry/LNK paths and serial numbers cited.</li>
  <li>Separates <strong>Fact</strong> (USBSTOR + LNK entries) from <strong>Interpretation</strong> and explicitly states <strong>Limitation</strong> (account &ne; physical person).</li>
</ul>`,
    examTip: "Model your wording directly after Unit X Slide 10: state exact UTC time + hardware/file details + exact source artifact (USBSTOR / LNK path) + neutral limitation (no 'suspect stole')."
  },
  {
    id: "u10-q93",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q93",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Differentiate between fact, interpretation and opinion in a forensic report, with one example of each.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Category</th><th>Definition &amp; Evidentiary Role</th><th>Forensic Report Example</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Fact (Observation)</strong></td><td>An objective, directly observable, verifiable measurement from the evidence—tool-repeatable with zero speculation.</td><td><em>"The file <code>C:\Windows\Prefetch\SDELETE64.EXE-3A1F09C2.pf</code> records a run count of 3 and a last-run timestamp of <code>2026-03-14 17:21:09 UTC</code>."</em></td></tr>
    <tr><td><strong>2. Interpretation (Analysis)</strong></td><td>Explaining what one or more correlated facts mean technically, often testing competing hypotheses and stating confidence/limits.</td><td><em>"This Prefetch record, together with Security Event <code>1102</code> at <code>17:22:04 UTC</code>, is consistent with the execution of a secure-deletion utility followed by clearing of the Security audit log under account <code>RMehta</code>."</em></td></tr>
    <tr><td><strong>3. Opinion (Expert Conclusion)</strong></td><td>A formal expert judgment drawn from technical training and correlated findings to assist the court—must stay strictly within technical scope (never decide legal guilt!).</td><td><em>"Based on the absence of recoverable user documents in unallocated sectors and the observed execution of <code>SDelete</code>, it is my expert opinion that deliberate file-wiping activity occurred on the system prior to seizure."</em></td></tr>
  </tbody>
</table>`,
    examTip: "Make sure your Opinion example stays within technical expertise ('deliberate wiping occurred') rather than legal guilt ('the suspect is guilty of obstructing justice')."
  },
  {
    id: "u10-q94",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q94",
    marks: 5,
    type: "Case-based",
    co: "CO4",
    source: "expert",
    question: "Analyse how Tor Browser use can be detected on a Windows endpoint after the browser has been deleted.",
    solutionHtml: `<p>Even if a user deletes the Tor Browser folder (which is portable and leaves fewer standard browser traces), Windows and network subsystems still record multiple persistent footprints:</p>
<ol>
  <li><strong>Program Execution Artefacts:</strong>
    <ul>
      <li><code>C:\Windows\Prefetch\</code> entries for <code>TOR.EXE-*.pf</code> or <code>FIREFOX.EXE-*.pf</code> (hash of the Tor Desktop path!) showing run count and last 8 run timestamps.</li>
      <li><code>Amcache.hve</code> and <code>SYSTEM\...\AppCompatCache</code> (ShimCache) retaining the full path and SHA-1 hash of the deleted <code>tor.exe</code> / installer binary.</li>
      <li><code>NTUSER.DAT\...\UserAssist</code> (ROT13-encoded GUI execution count) or BAM/DAM Registry keys.</li>
    </ul>
  </li>
  <li><strong>File-System &amp; Installation Traces:</strong>
    <ul>
      <li><code>$MFT</code> unallocated records, <code>$UsnJrnl:$J</code> (showing creation and deletion of <code>torbrowser-install-*.exe</code> and Tor directories), and <code>$Recycle.Bin</code> (<code>$I</code>/<code>$R</code>).</li>
      <li><code>Zone.Identifier</code> ADS or host browser <code>History</code>/<code>Downloads</code> showing the download of Tor Browser from <code>torproject.org</code>.</li>
      <li>Desktop/Start Menu <code>.lnk</code> files and <code>ShellBags</code> (<code>UsrClass.dat</code>) proving the user browsed the Tor Browser folder.</li>
    </ul>
  </li>
  <li><strong>Memory &amp; Network Evidence:</strong>
    <ul>
      <li><strong>SRUM (<code>SRUDB.dat</code>)</strong> records network bytes transferred by <code>tor.exe</code> / <code>firefox.exe</code>.</li>
      <li><code>RAM</code> / <code>pagefile.sys</code> / <code>hiberfil.sys</code> strings (onion URLs, Tor directory guard IPs) and external firewall/NetFlow logs showing TLS connections to known public Tor entry/guard relays on ports 443/9001.</li>
    </ul>
  </li>
</ol>`,
    examTip: "Hit all 3 artifact layers: Execution (Prefetch/Amcache/ShimCache/UserAssist), File-system/Download ($UsnJrnl/LNK/ShellBags/host browser download), and Network/Memory (SRUM/pagefile/firewall Tor guard IPs)."
  },
  {
    id: "u10-q95",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q95",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Analyse the anti-forensic risks in cloud services and the countermeasures available to an investigator.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Anti-Forensic Risk in Cloud Services</th><th>Investigator Countermeasure</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Ephemeral Compute &amp; Container Destruction:</strong> Suspects spin up short-lived VMs, Docker containers, or serverless functions and terminate them immediately—wiping RAM and unattached ephemeral disks.</td><td>Issue immediate <strong>VM snapshots</strong> and memory captures via cloud APIs before termination; enable automated EDR/agent telemetry forwarding to external immutable storage.</td></tr>
    <tr><td><strong>2. Short Log Retention &amp; Log Deletion:</strong> Default audit logs expire quickly (e.g., 7–90 days), or attackers disable CloudTrail/audit logging after compromising admin keys.</td><td>Send formal <strong>preservation requests / litigation holds</strong> immediately; inspect control-plane logs for <code>StopLogging</code>/<code>DeleteTrail</code> events (missing logs are themselves a finding!).</td></tr>
    <tr><td><strong>3. Cross-Border Jurisdiction &amp; Cloud Encryption:</strong> Data replicated across foreign regions or encrypted with customer-managed keys (BYOK/SSE-C) blocks direct physical seizure and slows warrants.</td><td>Engage early legal process (MLATs / CLOUD Act requests), acquire key-management/KMS audit logs, and seize endpoint/browser devices holding decrypted local copies or OAuth sessions.</td></tr>
    <tr><td><strong>4. Snapshot / Backup Purging:</strong> Attackers delete cloud snapshots, S3 versions, and Recycle Bin/Trash items to erase evidence.</td><td>Enable immutable/Object-Lock backups (WORM), MFA-delete policies, and collect cloud provider billing/API access logs showing who issued delete calls.</td></tr>
  </tbody>
</table>`,
    examTip: "Pair each concrete cloud anti-forensic risk (ephemeral VMs, short retention/StopLogging, multi-region/BYOK, snapshot deletion) with its specific countermeasure."
  },
  {
    id: "u10-q96",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q96",
    marks: 10,
    type: "Case-based",
    co: "CO4",
    source: "expert",
    question: "A PC shows Security event 1102 and a Prefetch entry for a wiping tool, but no user documents. Analyse what the examiner can conclude, and which other sources could recover the missing data.",
    solutionHtml: `<h4>1. What the Examiner Can (and Cannot) Conclude</h4>
<ul>
  <li><strong>Facts Established:</strong>
    <ul>
      <li><strong>Prefetch for Wiping Tool:</strong> Proves the wiping executable (e.g., <code>SDELETE64.EXE</code> or <code>CCLEANER.EXE</code>) actually executed on the system—providing run count, up to 8 execution timestamps, and paths/files touched during startup.</li>
      <li><strong>Security Event ID <code>1102</code>:</strong> Proves the Windows Security audit log was deliberately cleared at a specific UTC timestamp by the recorded user SID (<code>SubjectUserSid</code>).</li>
      <li><strong>Absence of User Documents:</strong> Combined with the above, the missing artefact is itself a positive forensic finding consistent with intentional anti-forensic destruction/cleanup—though without additional records, these two artefacts alone do <strong>not</strong> prove the exact contents of every wiped document or who sat physically at the keyboard.</li>
    </ul>
  </li>
</ul>
<h4>2. Alternative Sources to Recover the Missing Data (or Traces of It)</h4>
<ol>
  <li><strong>Volume Shadow Copies (VSS):</strong> Windows System Restore / shadow snapshots (<code>System Volume Information</code>) frequently retain full prior versions of deleted or wiped user documents unless explicitly purged with <code>vssadmin delete shadows</code>.</li>
  <li><strong>NTFS Metadata &amp; Journals (<code>$MFT</code>, <code>$UsnJrnl</code>, <code>$LogFile</code>):</strong> Even if file content is overwritten, <code>$UsnJrnl</code> and free MFT records often retain the <strong>filenames, folder paths, sizes, and deletion/rename timestamps</strong> (and small resident files if not wiped).</li>
  <li><strong>User Activity &amp; Cache Artefacts (Proving Existence/Content):</strong> <code>$Recycle.Bin</code> (<code>$I</code>/<code>$R</code>), LNK files, Jump Lists, Office MRU / AutoRecover (<code>.asd</code>), Windows Search index (<code>Windows.db</code>), and thumbnail caches (<code>thumbcache_*.db</code>).</li>
  <li><strong>Off-Host &amp; Cloud Copies:</strong> OneDrive/Google Drive/Dropbox sync folders &amp; cloud trash, corporate file servers, e-mail Sent Items/attachments, SIEM/central syslog (retaining logs prior to Event 1102), USB drives, and offline backups.</li>
  <li><strong>Volatile / Swap Storage:</strong> <code>RAM</code>, <code>pagefile.sys</code>, <code>hiberfil.sys</code>, and print spooler files (<code>C:\Windows\System32\spool\PRINTERS</code>) may contain fragments of recently opened documents.</li>
</ol>`,
    examTip: "Include the key Unit X insight ('a missing artefact + wiping trace is itself a finding'), carefully separate fact from unsupported leaps, and list 5 distinct recovery/corroboration sources (VSS, $UsnJrnl, Thumbcache/LNK/MRU, Cloud/Email/SIEM, RAM/pagefile)."
  },
  {
    id: "u10-q97",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q97",
    marks: 10,
    type: "Case-based",
    co: "CO4",
    source: "expert",
    question: "Evaluate the countermeasures available when a seized laptop uses full-disk encryption, and recommend an approach for a laptop found powered on.",
    solutionHtml: `<h4>1. Evaluation of Countermeasures for Full-Disk Encryption (FDE)</h4>
<table>
  <thead>
    <tr><th>Countermeasure</th><th>How It Works &amp; Effectiveness</th><th>Limitations</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Live RAM Acquisition (While Unlocked/On)</strong></td><td>BitLocker/FileVault/VeraCrypt keep the master volume encryption key (VMK/FVEK) in RAM while mounted; tools like Volatility/Elcomsoft/Passware extract the key directly from a RAM dump.</td><td>Ineffective if the laptop is powered off, hibernated cleanly without keys, or rebooted.</td></tr>
    <tr><td><strong>Live Logical / Physical Volume Imaging</strong></td><td>Acquire the already-decrypted mounted volume (e.g., <code>\\.\C:</code> via FTK Imager/KAPE) while logged in or unlocked.</td><td>Modifies live state minimally (must document); leaves unallocated/hidden VeraCrypt containers if encrypted separately.</td></tr>
    <tr><td><strong>Recovery Key / Escrow Hunting</strong></td><td>Check Active Directory (BitLocker AD backup), Microsoft/Apple iCloud account (with lawful authority), MDM/Intune, or physical notes/USB key files seized on scene.</td><td>Unavailable for standalone consumer setups with local-only keys or custom VeraCrypt passphrases.</td></tr>
    <tr><td><strong>Passphrase Recovery &amp; Side-Channels</strong></td><td>Inspect <code>hiberfil.sys</code>/<code>pagefile.sys</code>, password managers, browser autofill, or GPU dictionary attacks on extracted volume headers (BitLocker/VeraCrypt).</td><td>Strong long passphrases (AES-256) are computationally infeasible to brute-force.</td></tr>
  </tbody>
</table>
<h4>2. Recommended Approach for a Laptop Found Powered On</h4>
<ol>
  <li><strong>DO NOT Power Off or Pull the Battery!</strong> Shutting down destroys the FDE keys sitting in RAM and locks the volume.</li>
  <li><strong>Prevent Sleep/Lock &amp; Remote Wipe:</strong> Keep the screen awake (disable auto-lock if unlocked; disconnect Wi-Fi/Ethernet or place in RF isolation if remote wipe is a risk—note BitLocker/FileVault keys remain in memory even on a locked screen unless hibernated!).</li>
  <li><strong>Acquire Volatile Memory (RAM) First:</strong> Capture a full RAM image to an external hashed forensic drive (WinPmem / Magnet RAM Capture) to preserve FDE volume keys and open sessions.</li>
  <li><strong>Acquire the Decrypted Logical Volume + Triage Artefacts:</strong> Image the live mounted decrypted drive (e.g., <code>C:\</code>) and collect high-priority artifacts (KAPE) while unlocked, hashing every output immediately.</li>
  <li><strong>Follow with Dead Encrypted Image:</strong> Only after live RAM and logical decrypted acquisition succeed and are verified, cleanly shut down and take a write-blocked raw physical image of the drive + document any BitLocker recovery IDs.</li>
</ol>`,
    examTip: "Stress the #1 golden rule for a powered-on encrypted laptop: NEVER pull the plug! Capture RAM first (for VMK/FVEK keys), then live decrypted logical volume, then dead physical image."
  },
  {
    id: "u10-q98",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q98",
    marks: 10,
    type: "Theory",
    co: "CO1",
    source: "expert",
    question: "Evaluate the requirements for admitting electronic records under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023, and how they affect the way a forensic report is written.",
    solutionHtml: `<p><strong>Section 63 of the Bharatiya Sakshya Adhiniyam (BSA), 2023</strong> (replacing Section 65B of the Indian Evidence Act, 1872) governs the admissibility of secondary electronic records (copies, forensic images, extracted logs, printouts) as documentary evidence in Indian courts.</p>
<h4>1. Core Requirements Under Section 63 BSA, 2023</h4>
<ul>
  <li><strong>Four Technical &amp; Operational Conditions (Section 63(2)):</strong>
    <ol>
      <li>The computer/device was used regularly to store or process information for lawful/regular activities during that period;</li>
      <li>Information of that kind was regularly fed into the device in the ordinary course of those activities;</li>
      <li>The computer/device was <strong>operating properly</strong> throughout the material period (or any malfunction did not affect the accuracy of the electronic record);</li>
      <li>The output accurately reproduces the information contained in the original electronic record.</li>
    </ol>
  </li>
  <li><strong>Mandatory Dual-Part Certificate (Section 63(4) &amp; Schedule):</strong>
    <ul>
      <li><strong>Part A (Filled by Person in Lawful Control/Charge of the Device):</strong> Identifies the device, describes how the record was produced, confirms operational conditions, and crucially—<strong>records the cryptographic hash value (e.g., SHA-256 / MD5)</strong> of the electronic record!</li>
      <li><strong>Part B (Signed by an Expert):</strong> Certifies the technical accuracy and integrity of the reproduction/extraction process alongside the hash value.</li>
    </ul>
  </li>
</ul>
<h4>2. How Section 63 Affects Forensic Report Writing</h4>
<ul>
  <li><strong>Explicit Hash Manifest Mandatory:</strong> Unlike older practice where hashes could sit only in lab notes, BSA 2023 explicitly embeds hash values into the statutory Schedule certificate—every forensic report must list exact <strong>SHA-256 / MD5 hashes</strong> for the master image, working copy, and exported exhibits (e.g., <code>.eml</code>, SQLite, PDFs).</li>
  <li><strong>Device &amp; Tool Traceability:</strong> The report must record exact device identifiers (make, model, serial number, capacity), validated tool names/versions, and confirmation that hardware write blockers and systems operated properly without errors.</li>
  <li><strong>Clear Separation of Reproduction vs. Expert Opinion:</strong> Reports must document the exact acquisition/extraction chain supporting Part A/Part B certification while keeping factual observations distinct from expert interpretations.</li>
  <li><strong>Reproducibility &amp; Chain of Custody:</strong> Continuous CoC logs and exact UTC commands/queries allow an independent expert or court to verify that the presented copy matches the original bit-for-bit.</li>
</ul>`,
    examTip: "Name the 4 conditions of Sec 63(2), the Schedule's Part A (custodian) + Part B (expert) certificate, and highlight BSA 2023's big upgrade over 65B: explicit hash-value recording in the certificate itself!"
  },
  {
    id: "u10-q99",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q99",
    marks: 10,
    type: "Design",
    co: "CO4",
    source: "expert",
    question: "Draft the outline of a forensic report for a phishing investigation, and write its executive summary in no more than 150 words.",
    solutionHtml: `<h4>Part 1: Forensic Report Outline (Phishing Investigation)</h4>
<ol>
  <li><strong>Title Page &amp; Case Metadata:</strong> Case ID, requesting department, examiner details, examination dates, report version.</li>
  <li><strong>Executive Summary:</strong> Concise plain-language findings for leadership/court (&le; 150 words).</li>
  <li><strong>Scope &amp; Authorisation:</strong> Incident mandate, legal authorization/consent, target mailbox &amp; endpoints.</li>
  <li><strong>Evidence Inventory &amp; Chain of Custody:</strong> Seized/exported <code>.eml</code> files, laptop E01 images, SHA-256 hashes, custodian log.</li>
  <li><strong>Tools &amp; Methodology:</strong> Read-only workflow, tools used (AXIOM, Hindsight, readpst, Volatility, RDAP), UTC normalization.</li>
  <li><strong>Technical Findings:</strong>
    <ul>
      <li><em>6.1 E-mail Header &amp; Authentication Trace:</em> Bottom-up UTC <code>Received:</code> table, originating IP, SPF/DKIM/DMARC failures.</li>
      <li><em>6.2 Lure URL &amp; Attachment Analysis:</em> Decoded payload hash, magic bytes, sandbox IOCs.</li>
      <li><em>6.3 Endpoint &amp; Scope Correlation:</em> Browser history/<code>Zone.Identifier</code>, malware execution (Prefetch/4688), proxy/mail scope.</li>
    </ul>
  </li>
  <li><strong>Conclusions &amp; Limitations:</strong> Root cause, compromised accounts/hosts, attribution limits.</li>
  <li><strong>Appendices &amp; Legal Certificate:</strong> Full raw headers, IOC table, hash manifest, glossary, peer-review sign-off, BSA Sec 63 certificate.</li>
</ol>
<h4>Part 2: Executive Summary (118 Words — Strictly &le; 150 Words)</h4>
<div class="answer-highlight">
  <p>On 14 March 2026, an external phishing e-mail impersonating the Finance Director was delivered to 42 staff mailboxes from public IP <code>198.51.100.44</code>. Header analysis confirmed the message failed SPF and DMARC authentication and used a deceptive look-alike domain registered two days earlier. Correlation of mail server, web proxy, and endpoint records established that three employees clicked the embedded link and one workstation downloaded and executed a malicious payload disguised as an invoice PDF. No evidence of lateral movement to core financial servers was observed at acquisition, though credential exposure occurred on the three affected accounts. All malicious domains, sender IPs, and file hashes were isolated, compromised passwords and active sessions were revoked, and full technical evidence is detailed below.</p>
</div>`,
    examTip: "Count your Executive Summary words carefully in the exam! Here it is 118 words (well under the 150-word cap) and summarizes who/what/when/impact/remediation in plain language without jargon."
  },
  {
    id: "u10-q100",
    unit: 10,
    unitLabel: "Unit X",
    qNum: "Q100",
    marks: 10,
    type: "Design",
    co: "CO4",
    source: "expert",
    question: "Design a lab exercise that demonstrates three anti-forensic techniques and how each is detected.",
    solutionHtml: `<p><strong>Lab Objective:</strong> Enable students to perform three safe, controlled anti-forensic actions inside an isolated Windows VM, acquire a forensic image/artifacts, and prove detection using independent forensic tools.</p>
<h4>Lab Setup</h4>
<ul>
  <li><strong>Environment:</strong> Isolated Windows 10/11 VM (snapshots enabled; pre-baseline taken).</li>
  <li><strong>Student Toolkit:</strong> FTK Imager, MFTECmd, PECmd, EvtxECmd, HxD / PowerShell, <code>file</code> / TrID.</li>
</ul>
<h4>Activity 1 — Timestomping (Artifact Obfuscation)</h4>
<ul>
  <li><strong>Execution:</strong> Create <code>payload_demo.exe</code> today, then use PowerShell (<code>(Get-Item payload_demo.exe).CreationTime = "2020-01-15 09:00:00"</code>) to backdate its creation time by 6 years.</li>
  <li><strong>Detection:</strong> Export <code>$MFT</code> and parse with <code>MFTECmd</code>. Students observe <code>$SI Created</code> (2020) &lt; <code>$FN Created</code> (2026) and check <code>$UsnJrnl</code> to prove the true creation date.</li>
</ul>
<h4>Activity 2 — File Extension Masquerading + Alternate Data Stream (Data Hiding)</h4>
<ul>
  <li><strong>Execution:</strong> Rename a Windows executable (e.g., <code>calc.exe</code>) to <code>notes.txt</code>, and attach a secret text string into an NTFS ADS: <code>cmd /c echo "ExfilPlan" &gt; readme.txt:secret.txt</code>.</li>
  <li><strong>Detection:</strong> Inspect raw header bytes in HxD/Autopsy—students spot magic bytes <code>4D 5A</code> (<code>MZ</code>) contradicting <code>.txt</code>—and run <code>dir /r</code> or FTK/Autopsy ADS parser to uncover <code>readme.txt:secret.txt</code>.</li>
</ul>
<h4>Activity 3 — Event Log Clearing + Secure Deletion Tool (Trace Destruction)</h4>
<ul>
  <li><strong>Execution:</strong> Run <code>sdelete64.exe</code> (Sysinternals) to wipe a test file <code>secret_budget.docx</code>, then clear the Security event log via <code>wevtutil cl Security</code>.</li>
  <li><strong>Detection:</strong> Parse <code>C:\Windows\Prefetch\SDELETE64.EXE-*.pf</code> with <code>PECmd</code> (proves wiping tool execution + referenced path), inspect <code>$UsnJrnl</code> for deletion records, and check <code>Security.evtx</code> for <strong>Event ID <code>1102</code></strong> proving deliberate audit-log clearing.</li>
</ul>
<h4>Lab Deliverable &amp; Grading Rubric</h4>
<p>Students submit a brief peer-reviewed forensic report containing SHA-256 hashes of collected artifacts, UTC timelines, screenshots of all three detections, and one properly sourced finding statement per activity.</p>`,
    examTip: "Include clear Lab Setup (isolated VM!), 3 distinct techniques spanning different categories (e.g., Timestomping, Extension Mismatch/ADS, Wiping + Log Clearing), exact commands, exact detection tools/artifacts, and student deliverables."
  }
);
