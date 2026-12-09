window.DF_DATA = window.DF_DATA || { questions: [] };

window.DF_DATA.catalog = {
  courseCode: "CSSF4021P",
  courseTitle: "Digital Forensics — 90+ Exam Mastery Hub",
  units: [
    {
      unit: 1,
      label: "Unit I",
      title: "Foundations of Digital Forensics",
      slidePdf: "Unit1_Foundations of Digital Forensics.pdf",
      slidePages: 65,
      qbPdf: "Unit1_Question_Bank_Solutions.pdf",
      qbPages: 26,
      qbHint: "50 Qs (A1–C10) · Official PDF Solutions",
      notes: [
        "9-Stage Digital Evidence Lifecycle: Identification → Collection → Acquisition → Preservation → Examination → Analysis → Interpretation → Documentation (continuous) → Presentation.",
        "Locard's Exchange Principle: Every interaction leaves a trace (USB → Registry USBSTOR; files carried out).",
        "Order of Volatility (RFC 3227): CPU registers/cache → RAM → Network state/ARP/DNS → Disk → Backups/archives.",
        "Hashing: Avalanche effect, preimage/second-preimage/collision resistance. MD5 is cryptographically broken (collision attacks); prefer SHA-256 + dual-hashing.",
        "Standards & Indian Law: ISO/IEC 27037 (identification/collection/preservation), NIST SP 800-86, IT Act 2000, BSA 2023 Sec 63, BNSS 2023, DPDP Act 2023."
      ]
    },
    {
      unit: 2,
      label: "Unit II",
      title: "Computer & File System Forensics",
      slidePdf: null,
      slidePages: 0,
      qbPdf: "Unit2_Question_Bank.pdf",
      qbPages: 14,
      qbHint: "50 Qs (Q1–Q50) · Official PDF Solutions",
      notes: [
        "Unit II lecture slides PDF is not present in the folder—use the Unit II Question Bank PDF (14 pages) or load your own Unit II slides locally via the 'Load Local PDF' button.",
        "FAT32 vs NTFS: FAT32 uses 32-byte dir entries, local time (2s), 0xE5 deletion marker; NTFS uses 1,024-byte $MFT records, UTC (100ns), $LogFile/$UsnJrnl, ADS, ACLs.",
        "NTFS Resident (< ~700–900 B inside MFT) vs Non-Resident attributes (data runs); ext4 inodes + extent trees.",
        "Windows Registry Hives: SAM, SECURITY, SOFTWARE, SYSTEM (System32\\config\\) + NTUSER.DAT (per-user); USBSTOR & UserAssist (ROT13).",
        "Numerical Toolkit: FILETIME conversion, Shannon entropy H = −Σ p log2(p), KMP failure function π, and ssdeep fuzzy hashing (0–100)."
      ]
    },
    {
      unit: 6,
      label: "Unit VI",
      title: "Analysis of Digital Evidence",
      slidePdf: "Unit6_Analysis_of_Digital_Evidence_Slides.pdf",
      slidePages: 63,
      qbPdf: "Question Bank — Digital Forensics (CSSF4021P), Units VI–X.pdf",
      qbPages: 6,
      qbHint: "Q1–Q20 · 90+ Verified Expert Solutions",
      notes: [
        "Examination ('What is there?') vs Analysis ('What does it mean?') using Scientific Method: Observe → Hypothesize (H1/H2) → Predict → Test → Conclude.",
        "Validation: Dual-hash (MD5 + SHA-256) source, image, and working copy before & after analysis; NIST CFTT tool error rates (Precision/Recall).",
        "NSRL Known-Good Filtering removes benign OS/app files; Similarity hashing (ssdeep/sdhash/TLSH, Jaccard J = |A∩B|/|A∪B|) finds near-duplicates.",
        "Media & Malware: EXIF + ELA + DCT quantization + PRNU + Reverse Image Search; Static (Ghidra/strings/entropy) vs Dynamic (Procmon/CAPE sandbox).",
        "Super-Timeline: Plaso (log2timeline) + Timesketch in UTC; check clock drift & time zones."
      ]
    },
    {
      unit: 7,
      label: "Unit VII",
      title: "Windows Forensic Analysis",
      slidePdf: "Unit7_Windows_Forensic_Analysis_Slides.pdf",
      slidePages: 59,
      qbPdf: "Question Bank — Digital Forensics (CSSF4021P), Units VI–X.pdf",
      qbPages: 6,
      qbHint: "Q21–Q40 · 90+ Verified Expert Solutions",
      notes: [
        "NTFS Copy vs Move Rule: Copied (or cross-volume move) ⇒ $SI Created > $SI Modified. Timestomping: $SI Born < $FN Born (or zeroed .0000000 subseconds).",
        "Execution Proof: Prefetch (.pf, run count + last 8 runs) > Amcache (SHA-1 + path) > ShimCache ($SI Modified time only, does NOT prove execution).",
        "User Activity: LNK (%APPDATA%\\Recent, volume serial/drive type), Jump Lists (AppID + DestList), ShellBags (UsrClass.dat BagMRU, survives folder/USB deletion).",
        "Recycle Bin: $I (metadata: original size, deletion FILETIME, path) + $R (deleted content).",
        "Key Security Event IDs: 4624 (Logon), 4625 (Fail), 4634/4647 (Logoff), 4648 (Explicit creds), 4672 (Admin privs), 4688 (Process), 1102 (Audit log cleared), 4616 (System time changed)."
      ]
    },
    {
      unit: 8,
      label: "Unit VIII",
      title: "Web Browser and E-mail Forensics",
      slidePdf: "Unit8_Web_Browser_and_Email_Forensics_Slides.pdf",
      slidePages: 79,
      qbPdf: "Question Bank — Digital Forensics (CSSF4021P), Units VI–X.pdf",
      qbPages: 6,
      qbHint: "Q41–Q60 · 90+ Verified Expert Solutions",
      notes: [
        "Chrome/Edge Profile: AppData\\Local\\Google\\Chrome\\User Data\\Default\\ (History SQLite, Network\\Cookies, Bookmarks JSON, Web Data, Cache_Data). Firefox: places.sqlite, cookies.sqlite, formhistory.sqlite.",
        "5 Browser Clocks: WebKit (µs since 1601), FILETIME (100ns since 1601), PRTime (µs since 1970), Unix (s since 1970), Mac Absolute (s since 2001, +978,307,200).",
        "Downloads & Incognito: downloads + downloads_url_chains + Zone.Identifier ADS (ZoneId=3, HostUrl, ReferrerUrl). Incognito still leaves RAM, pagefile, DNS cache, SRUM, Bookmarks, Downloads, and network/proxy logs.",
        "Deleted History: Always collect History + History-wal + History-shm! Deleted rows persist in WAL frames and SQLite freelist pages until overwritten or VACUUMed."
      ]
    },
    {
      unit: 9,
      label: "Unit IX",
      title: "E-mail Forensics",
      slidePdf: "Unit 9 - E-mail Forensics.pdf",
      slidePages: 17,
      qbPdf: "Question Bank — Digital Forensics (CSSF4021P), Units VI–X.pdf",
      qbPages: 6,
      qbHint: "Q61–Q80 · 90+ Verified Expert Solutions",
      notes: [
        "Ports: SMTP (25, 587, 465), IMAP (143, 993 TLS), POP3 (110, 995 TLS). Roles: MUA (client) → MSA/MTA (relay) → MDA (mailbox delivery).",
        "Header Forensics: Read Received: lines BOTTOM-UP, convert to UTC, trust only lines at/above your own server trust boundary. Date: is sender-controlled.",
        "Authentication: SPF checks Return-Path IP; DKIM signs body + headers (h=); DMARC enforces alignment with visible From: (passing SPF ≠ passing DMARC!).",
        "Storage & Recovery: PST (local Outlook), OST (cached Exchange), MBOX (plain text; deleted items keep X-Mozilla-Status 0x0008 until Compact). Base64 adds ~33.33% overhead (4/3×).",
        "BEC vs Spoofing: Compromised real account PASSES SPF/DKIM/DMARC—spot via anomalous login IPs, Sent Items, and hidden inbox forwarding rules."
      ]
    },
    {
      unit: 10,
      label: "Unit X",
      title: "Anti-Forensics & Report Writing",
      slidePdf: "Unit 10 - Anti forensics.pdf",
      slidePages: 17,
      qbPdf: "Question Bank — Digital Forensics (CSSF4021P), Units VI–X.pdf",
      qbPages: 6,
      qbHint: "Q81–Q100 · 90+ Verified Expert Solutions",
      notes: [
        "4 Anti-Forensic Categories: Destroy (wiping, TRIM), Hide (encryption, stego, ADS, HPA/DCO), Obscure (timestomping, Event 1102, Tor), Attack tools (zip bombs, malformed headers).",
        "Stego Math: Image LSB bytes = (W × H × channels × bpp) / 8; WAV LSB bytes = (sec × Hz × channels × bits) / 8.",
        "SSD TRIM: OS notifies controller via TRIM/UNMAP; garbage collection erases NAND blocks and DZAT returns 0x00—acquire live/fast!",
        "Clear Finding Rules: Facts first in UTC, cite exact source artefact, separate Fact / Interpretation / Opinion, stay neutral, peer-review (Technical + Administrative).",
        "Indian Admissibility: Section 63 BSA 2023 (replaces 65B IEA)—4 operational conditions + Schedule Part A (custodian) & Part B (expert) certificate with explicit cryptographic hash values."
      ]
    }
  ],
  pdfs: [
    { id: "slide-u1", category: "slides", unit: 1, title: "Unit I · Foundations of Digital Forensics", file: "Unit1_Foundations of Digital Forensics.pdf", pages: 65 },
    { id: "slide-u2", category: "slides", unit: 2, title: "Unit II · Lecture Slides (Not in Folder — Notes + Local Loader)", file: null, pages: 0 },
    { id: "slide-u6", category: "slides", unit: 6, title: "Unit VI · Analysis of Digital Evidence", file: "Unit6_Analysis_of_Digital_Evidence_Slides.pdf", pages: 63 },
    { id: "slide-u7", category: "slides", unit: 7, title: "Unit VII · Windows Forensic Analysis", file: "Unit7_Windows_Forensic_Analysis_Slides.pdf", pages: 59 },
    { id: "slide-u8", category: "slides", unit: 8, title: "Unit VIII · Web Browser & E-mail Forensics", file: "Unit8_Web_Browser_and_Email_Forensics_Slides.pdf", pages: 79 },
    { id: "slide-u9", category: "slides", unit: 9, title: "Unit IX · E-mail Forensics", file: "Unit 9 - E-mail Forensics.pdf", pages: 17 },
    { id: "slide-u10", category: "slides", unit: 10, title: "Unit X · Anti-Forensics & Report Writing", file: "Unit 10 - Anti forensics.pdf", pages: 17 },
    { id: "qb-u1", category: "qbanks", unit: 1, title: "Unit I Question Bank + Official Solutions", file: "Unit1_Question_Bank_Solutions.pdf", pages: 26 },
    { id: "qb-u2", category: "qbanks", unit: 2, title: "Unit II Question Bank + Official Solutions", file: "Unit2_Question_Bank.pdf", pages: 14 },
    { id: "qb-u6-10", category: "qbanks", unit: 6, title: "Units VI–X Question Bank (CSSF4021P)", file: "Question Bank — Digital Forensics (CSSF4021P), Units VI–X.pdf", pages: 6 }
  ],
  cheatSheet: [
    {
      id: "formulas",
      title: "Formulas & Units",
      html: `
        <h4>Course Conventions (Exam Standard)</h4>
        <ul>
          <li><strong>Binary vs Decimal:</strong> <code>1 KiB = 1,024 B</code> | <code>1 MiB = 2<sup>20</sup> = 1,048,576 B</code> | <code>1 MB = 10<sup>6</sup> B</code> | <code>1 GB = 10<sup>9</sup> B</code> | <code>1 TB = 10<sup>12</sup> B</code></li>
          <li><strong>Time Zone:</strong> <code>IST = UTC + 05:30</code> &rArr; <code>UTC = IST &minus; 05:30</code> (subtract negative offsets; add? Wait: subtract signed offset, so <code>-0400 &rArr; +4h</code>, <code>+0530 &rArr; -5h30m</code>).</li>
        </ul>
        <h4>High-Yield Formulas</h4>
        <table>
          <thead><tr><th>Topic</th><th>Formula</th><th>Exam Watch-Out</th></tr></thead>
          <tbody>
            <tr><td><strong>Carved File Size</strong></td><td><code>Size = End &minus; Start + 1</code><br><code>Clusters = &lceil;Size / ClusterSize&rceil;</code></td><td>Always add <code>+1</code> when offsets are inclusive!</td></tr>
            <tr><td><strong>Shannon Entropy</strong></td><td><code>H = &minus;&sum; p<sub>i</sub> log<sub>2</sub>(p<sub>i</sub>)</code></td><td>Max byte entropy = <code>8.0 bits/byte</code> (encrypted / compressed / wiped).</td></tr>
            <tr><td><strong>Jaccard Similarity</strong></td><td><code>J(A,B) = |A &cap; B| / (|A| + |B| &minus; |A &cap; B|)</code></td><td>Used for feature-set similarity (0 to 1).</td></tr>
            <tr><td><strong>Base64 Overhead</strong></td><td><code>Encoded = &lceil;Raw / 3&rceil; &times; 4</code></td><td>~<strong>33.33%</strong> size increase; floor division for attachment limit.</td></tr>
            <tr><td><strong>Image LSB Capacity</strong></td><td><code>Bytes = (W &times; H &times; Channels &times; bpp) / 8</code></td><td>24-bit RGB BMP has <strong>3 channels</strong>!</td></tr>
            <tr><td><strong>Audio WAV LSB</strong></td><td><code>Bytes = (sec &times; Hz &times; Channels &times; bpp) / 8</code></td><td>Stereo = <strong>2 channels</strong>; 1 LSB/sample ignores 16-bit depth multiplier.</td></tr>
            <tr><td><strong>Wiping Time</strong></td><td><code>Total = (DiskBytes / SpeedBytesPerSec) &times; Passes</code></td><td>Check decimal TB/GB (10<sup>12</sup> / 10<sup>9</sup>) &amp; MB/s (10<sup>6</sup>).</td></tr>
            <tr><td><strong>Precision &amp; Recall</strong></td><td><code>Precision = TP/(TP+FP)</code>, <code>Recall = TP/(TP+FN)</code></td><td>Used in NIST CFTT carver validation.</td></tr>
          </tbody>
        </table>`
    },
    {
      id: "epochs",
      title: "Timestamps & Epochs",
      html: `
        <h4>Five Forensics Clocks (Always Normalize to UTC!)</h4>
        <table>
          <thead><tr><th>Format</th><th>Where Used</th><th>Epoch &amp; Unit</th><th>Convert to Unix Seconds (1970-01-01)</th></tr></thead>
          <tbody>
            <tr><td><strong>Windows FILETIME</strong></td><td>NTFS <code>$MFT</code>, EVTX, Registry, <code>$I</code>, IE/Edge WebCache</td><td>100-ns since <code>1601-01-01</code></td><td><code>(t / 10<sup>7</sup>) &minus; 11,644,473,600</code></td></tr>
            <tr><td><strong>WebKit / Chrome</strong></td><td>Chrome/Edge <code>History</code>, <code>Cookies</code>, <code>Bookmarks</code></td><td>&mu;s (10<sup>&minus;6</sup> s) since <code>1601-01-01</code></td><td><code>(t / 10<sup>6</sup>) &minus; 11,644,473,600</code></td></tr>
            <tr><td><strong>Firefox PRTime</strong></td><td>Firefox <code>places.sqlite</code>, <code>cookies.sqlite</code></td><td>&mu;s (10<sup>&minus;6</sup> s) since <code>1970-01-01</code></td><td><code>t / 10<sup>6</sup></code> (NO 1601 offset!)</td></tr>
            <tr><td><strong>Unix Epoch</strong></td><td>Chrome <code>Web Data</code>, Linux ext4, Syslog</td><td>Seconds since <code>1970-01-01</code></td><td><code>t</code></td></tr>
            <tr><td><strong>Mac Absolute / Cocoa</strong></td><td>iOS Messages, Safari <code>History.db</code></td><td>Seconds since <code>2001-01-01</code></td><td><code>t + 978,307,200</code></td></tr>
          </tbody>
        </table>
        <h4>Quick Day-Count Anchor</h4>
        <p><strong>2026-01-01 00:00:00 UTC</strong> = <code>20,454 days</code> since 1970-01-01 = <strong><code>1,767,225,600</code> Unix seconds</strong> (56 years = 42 common + 14 leap years: 1972..2024).</p>`
    },
    {
      id: "windows",
      title: "Windows & Event IDs",
      html: `
        <h4>Registry Hives &amp; Key Paths</h4>
        <ul>
          <li><code>C:\\Windows\\System32\\config\\{SAM, SECURITY, SOFTWARE, SYSTEM}</code> + <code>C:\\Users\\&lt;u&gt;\\NTUSER.DAT</code> + <code>UsrClass.dat</code></li>
          <li><strong>USB Tracking:</strong> <code>SYSTEM\\ControlSet001\\Enum\\USBSTOR</code> + <code>SYSTEM\\MountedDevices</code> + <code>NTUSER.DAT\\...\\MountPoints2</code> + <code>setupapi.dev.log</code></li>
          <li><strong>Execution &amp; Browsing:</strong> Prefetch (<code>C:\\Windows\\Prefetch\\</code>), Amcache (<code>Amcache.hve</code>), ShimCache (<code>AppCompatCache</code>), UserAssist (ROT13), ShellBags (<code>UsrClass.dat\\...\\BagMRU</code>), LNK &amp; Jump Lists (<code>%APPDATA%\\Microsoft\\Windows\\Recent\\</code>).</li>
        </ul>
        <h4>Must-Know Security Event IDs</h4>
        <table>
          <thead><tr><th>ID</th><th>Meaning</th><th>ID</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>4624</strong></td><td>Successful logon (check Logon Type: 2=Interactive, 3=Network, 10=RDP)</td><td><strong>4688</strong></td><td>New process created (command line)</td></tr>
            <tr><td><strong>4625</strong></td><td>Failed logon (brute-force detection)</td><td><strong>4720 / 4732</strong></td><td>User created / Added to local group</td></tr>
            <tr><td><strong>4634 / 4647</strong></td><td>Logoff</td><td><strong>4616</strong></td><td>System time changed (clock tampering)</td></tr>
            <tr><td><strong>4648</strong></td><td>Logon with explicit credentials (<code>runas</code>)</td><td><strong>1102</strong></td><td><strong>Security audit log was cleared!</strong> (104 = System log)</td></tr>
            <tr><td><strong>4672</strong></td><td>Special/Admin privileges assigned</td><td><strong>7045</strong> (System)</td><td>New service installed (persistence)</td></tr>
          </tbody>
        </table>`
    },
    {
      id: "browser-email",
      title: "Browser & Email",
      html: `
        <h4>Email Ports &amp; Authentication</h4>
        <ul>
          <li><strong>SMTP:</strong> <code>25</code>, <code>587</code> (submission), <code>465</code> (TLS) &nbsp;|&nbsp; <strong>IMAP:</strong> <code>143</code>, <code>993</code> (TLS) &nbsp;|&nbsp; <strong>POP3:</strong> <code>110</code>, <code>995</code> (TLS)</li>
          <li><strong>SPF:</strong> Checks sending IP against <code>Return-Path</code> DNS TXT.</li>
          <li><strong>DKIM:</strong> Asymmetric cryptographic seal over body + headers (<code>h=</code>).</li>
          <li><strong>DMARC:</strong> Requires SPF or DKIM domain to <strong>align</strong> with visible <code>From:</code> header.</li>
        </ul>
        <h4>Browser Profile Files</h4>
        <ul>
          <li><strong>Chrome / Edge:</strong> <code>History</code> (<code>urls</code>, <code>visits</code>, <code>downloads</code>, <code>downloads_url_chains</code>, <code>keyword_search_terms</code>) + <code>History-wal</code>, <code>Network\\Cookies</code>, <code>Bookmarks</code> (JSON), <code>Web Data</code> (autofill).</li>
          <li><strong>Firefox:</strong> <code>places.sqlite</code> (<code>moz_places</code>, <code>moz_historyvisits</code>, <code>moz_bookmarks</code>, <code>moz_annos</code>), <code>cookies.sqlite</code>, <code>formhistory.sqlite</code>.</li>
          <li><strong>Windows Download Stamp:</strong> NTFS ADS <code>:Zone.Identifier</code> (<code>ZoneId=3</code>, <code>ReferrerUrl</code>, <code>HostUrl</code>).</li>
        </ul>`
    },
    {
      id: "magic-anti",
      title: "Magic Bytes & Anti-Forensics",
      html: `
        <h4>Essential File Signatures (Magic Bytes)</h4>
        <table>
          <thead><tr><th>File Type</th><th>Header (Hex)</th><th>ASCII / Footer</th></tr></thead>
          <tbody>
            <tr><td><strong>JPEG</strong></td><td><code>FF D8 FF</code></td><td>Footer: <code>FF D9</code></td></tr>
            <tr><td><strong>PNG</strong></td><td><code>89 50 4E 47 0D 0A 1A 0A</code></td><td><code>.PNG....</code> / Footer: <code>IEND</code></td></tr>
            <tr><td><strong>PDF</strong></td><td><code>25 50 44 46</code></td><td><code>%PDF</code> / Footer: <code>%%EOF</code></td></tr>
            <tr><td><strong>ZIP / DOCX / XLSX / APK</strong></td><td><code>50 4B 03 04</code></td><td><code>PK..</code></td></tr>
            <tr><td><strong>Windows EXE / DLL (PE)</strong></td><td><code>4D 5A</code></td><td><code>MZ</code></td></tr>
          </tbody>
        </table>
        <h4>Anti-Forensics Detection Pairs</h4>
        <ul>
          <li><strong>Timestomping:</strong> Compare <code>$SI</code> vs <code>$FN</code> (<code>$SI Born &lt; $FN Born</code>) + <code>$UsnJrnl</code>.</li>
          <li><strong>Wiping / Clearing:</strong> Prefetch for <code>SDelete</code>/<code>CCleaner</code> + Event <code>1102</code> + Volume Shadow Copies.</li>
          <li><strong>SSD TRIM:</strong> Unmaps LBAs &rarr; DZAT returns <code>0x00</code> &rarr; acquire live RAM &amp; off-host backups.</li>
        </ul>`
    },
    {
      id: "bsa-report",
      title: "BSA Sec 63 & Reports",
      html: `
        <h4>Section 63, Bharatiya Sakshya Adhiniyam (BSA), 2023</h4>
        <ul>
          <li>Replaces Section 65B of the Indian Evidence Act, 1872 for admissibility of electronic records.</li>
          <li><strong>Sec 63(2) 4 Conditions:</strong> Regular lawful use, regular data feeding, computer operating properly, exact reproduction.</li>
          <li><strong>Sec 63(4) Schedule Certificate:</strong> <strong>Part A</strong> (person in lawful control) + <strong>Part B</strong> (expert) — explicitly requires recording the <strong>hash value (MD5/SHA-256)</strong> of the electronic record!</li>
        </ul>
        <h4>8 Elements of a Forensic Report (Unit X)</h4>
        <p>1. Title Page &amp; Case Details &rarr; 2. Executive Summary &rarr; 3. Scope &amp; Authorisation &rarr; 4. Evidence &amp; Chain of Custody &rarr; 5. Tools &amp; Methodology &rarr; 6. Findings (Fact + UTC + Source) &rarr; 7. Conclusions (with Limits) &rarr; 8. Appendices + Peer Review (Technical + Administrative).</p>`
    }
  ]
};
