window.DF_DATA = window.DF_DATA || { questions: [] };
window.DF_DATA.questions.push(
  {
    id: "u9-q61",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q61",
    marks: 2,
    type: "Theory",
    co: "CO1",
    source: "expert",
    question: "List the protocols used to send and retrieve e-mail, with their default ports.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Protocol</th><th>Role</th><th>Default Ports</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>SMTP</strong> (Simple Mail Transfer Protocol)</td><td>Sending &amp; relaying mail between clients/servers</td><td><strong>25</strong> (server-to-server relay), <strong>587</strong> (submission / STARTTLS), <strong>465</strong> (SMTPS / TLS)</td></tr>
    <tr><td><strong>IMAP</strong> (Internet Message Access Protocol)</td><td>Retrieving &amp; synchronizing mail (stays on server)</td><td><strong>143</strong> (plaintext / STARTTLS), <strong>993</strong> (IMAPS over TLS)</td></tr>
    <tr><td><strong>POP3</strong> (Post Office Protocol v3)</td><td>Downloading mail (often removes from server)</td><td><strong>110</strong> (plaintext), <strong>995</strong> (POP3S over TLS)</td></tr>
  </tbody>
</table>`,
    examTip: "State all three protocols (SMTP, IMAP, POP3), distinguish send/relay vs retrieve, and include both plaintext and TLS ports (25/587/465, 143/993, 110/995)."
  },
  {
    id: "u9-q62",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q62",
    marks: 2,
    type: "Theory",
    co: "CO1",
    source: "expert",
    question: "Define MUA, MTA and MDA.",
    solutionHtml: `<ul>
  <li><strong>MUA (Mail User Agent):</strong> The e-mail client software or webmail interface used by the sender/recipient to compose, send, and read messages (e.g., Outlook, Thunderbird, Gmail web UI).</li>
  <li><strong>MTA (Mail Transfer Agent):</strong> The mail server software that routes and relays messages from server to server across the Internet using SMTP, adding a <code>Received:</code> header at each hop (e.g., Postfix, Exchange Transport, Sendmail).</li>
  <li><strong>MDA (Mail Delivery Agent):</strong> The server component on the destination side that accepts the message from the final MTA and places it into the recipient's specific mailbox/storage (e.g., Dovecot, Procmail).</li>
</ul>`,
    examTip: "Define all three acronyms cleanly and give one concrete role/example for each (Client -> Relay Server -> Local Mailbox Delivery)."
  },
  {
    id: "u9-q63",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q63",
    marks: 2,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Name four e-mail header fields and state the purpose of each.",
    solutionHtml: `<ol>
  <li><strong><code>Received:</code></strong> Added by each mail server (MTA) along the delivery path (newest at top); records server hostnames, IP addresses, and timestamps to trace the true route.</li>
  <li><strong><code>From:</code></strong> Displays the claimed sender name and address shown to the user (easily forged unless verified by DMARC).</li>
  <li><strong><code>Return-Path:</code></strong> Specifies the SMTP envelope sender address (<code>MAIL FROM</code>) where bounce notifications are sent and which SPF validates.</li>
  <li><strong><code>Authentication-Results:</code></strong> Records the receiving server's pass/fail verdicts for <strong>SPF</strong>, <strong>DKIM</strong>, and <strong>DMARC</strong> checks.</li>
</ol>
<p><em>(Also valid: <code>Message-ID</code>, <code>Date</code>, <code>Reply-To</code>, <code>X-Originating-IP</code>.)</em></p>`,
    examTip: "Include Received, Return-Path, Authentication-Results, and From/Reply-To/Message-ID with a brief note on forensic trust/purpose for each."
  },
  {
    id: "u9-q64",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q64",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain how SPF, DKIM and DMARC work together. Why can a message pass SPF but fail DMARC?",
    solutionHtml: `<h4>How SPF, DKIM, and DMARC Work Together</h4>
<ul>
  <li><strong>SPF (Sender Policy Framework — RFC 7208):</strong> A DNS TXT record published by a domain listing the IP addresses/servers authorized to send mail for its <strong>envelope sender (<code>Return-Path</code> / <code>MAIL FROM</code>)</strong>. Prevents unauthorized IPs from forging that envelope domain.</li>
  <li><strong>DKIM (DomainKeys Identified Mail — RFC 6376):</strong> Adds a cryptographic digital signature (<code>DKIM-Signature</code> header) signed with the sending domain's private key over selected headers and body; the receiver verifies it using the domain's public key in DNS—proving integrity and domain authorization even across forwarders.</li>
  <li><strong>DMARC (Domain-based Message Authentication, Reporting &amp; Conformance — RFC 7489):</strong> Ties SPF and DKIM to the <strong>visible <code>From:</code> header</strong> via <strong>identifier alignment</strong>, instructs the receiver on policy (<code>p=none</code>, <code>quarantine</code>, <code>reject</code>) when authentication fails, and requests forensic/aggregate XML reports.</li>
</ul>
<h4>Why a Message Can Pass SPF Yet Fail DMARC</h4>
<p>SPF checks <em>only</em> the hidden SMTP envelope <strong><code>Return-Path</code></strong> domain—it ignores the visible <strong><code>From:</code></strong> address displayed to the victim. An attacker can send an e-mail from their own authorized server using:</p>
<ul>
  <li><code>Return-Path: bounce@attacker-domain.com</code> &rarr; <strong>SPF PASS</strong> (attacker's server is authorized for <code>attacker-domain.com</code>).</li>
  <li><code>From: CEO &lt;ceo@victim-company.com&gt;</code> &rarr; <strong>DMARC Alignment FAIL</strong> (because <code>attacker-domain.com</code> does not align with <code>victim-company.com</code>, and there is no aligned DKIM signature for <code>victim-company.com</code>).</li>
</ul>`,
    examTip: "The exact phrase graders want for the 'why' question is 'DMARC Identifier Alignment': SPF validates Return-Path while DMARC requires Return-Path (or DKIM d=) to align with the visible From: domain."
  },
  {
    id: "u9-q65",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q65",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain the PST, OST and MBOX formats and what an examiner should know about each.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Format</th><th>Client / Architecture</th><th>What Examiners Should Know</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>PST</strong> (Personal Storage Table)</td><td>Microsoft Outlook local/archived mailbox (<code>.pst</code>)</td><td>Binary proprietary database storing folders, mail, contacts, calendars, and attachments in one file. Deleted items can persist in unreleased internal blocks until compacted. Parse with <code>readpst</code>, <code>libpff</code>, AXIOM, or FTK.</td></tr>
    <tr><td><strong>OST</strong> (Offline Storage Table)</td><td>Microsoft Outlook local cache synchronized with Exchange / Microsoft 365 / IMAP (<code>.ost</code>)</td><td>Mirrors server data offline, typically tied to a specific profile/account (may require forensic tools rather than Outlook directly to open on another machine). May hold messages deleted from the server if not yet synced—or miss older mail outside the cached sync window (e.g., 12 months).</td></tr>
    <tr><td><strong>MBOX</strong></td><td>Mozilla Thunderbird, Apple Mail, Unix mail clients</td><td>Plain-text concatenation of RFC 5322 messages separated by <code>From </code> lines. Very easy to inspect with text/Python tools. Thunderbird tracks status via <code>X-Mozilla-Status</code>; deleted messages remain fully intact inside the MBOX file until the user runs <strong>Compact</strong>.</td></tr>
  </tbody>
</table>`,
    examTip: "Mention Outlook sync-window limits & profile binding for OST, unreleased blocks/compaction for PST, and plain-text 'From ' delimiter + X-Mozilla-Status before compaction for MBOX."
  },
  {
    id: "u9-q66",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q66",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain how e-mail is tracked and traced using Received headers, Message-ID and tracking pixels.",
    solutionHtml: `<h4>1. Tracing Server Hops with <code>Received:</code> Headers</h4>
<ul>
  <li>Each MTA along the delivery path prepends a <code>Received:</code> line at the top. Examiners read <strong>bottom-up</strong> (oldest/closest-to-sender at the bottom, final receiving server at the top), normalize every timestamp to <strong>UTC</strong>, and trust only hops added by controlled/trusted servers (since lines below the first trusted boundary can be forged).</li>
  <li>The public IP in the first external hop (or <code>X-Originating-IP</code> when added by a trusted provider) is the primary lead to the sender's network.</li>
</ul>
<h4>2. Correlating Messages with <code>Message-ID</code></h4>
<ul>
  <li><code>Message-ID</code> is a globally unique identifier generated by the originating MUA or first MSA (e.g., <code>&lt;uuid@mail.example.com&gt;</code>).</li>
  <li>While spoofable by a custom script, genuine/anomalous <code>Message-ID</code> domain suffixes expose the actual sending infrastructure (e.g., a mismatched domain) and allow investigators to correlate copies across MTA logs, Sent folders, and multiple recipients.</li>
</ul>
<h4>3. Tracking Opens with Tracking Pixels (Web Beacons)</h4>
<ul>
  <li>A <strong>tracking pixel</strong> is an invisible 1&times;1 remote image (<code>&lt;img src="https://tracker.example/open?id=..."&gt;</code>) embedded in HTML e-mail.</li>
  <li>When the recipient's client loads remote images, it makes an HTTP GET request that logs the recipient's <strong>IP address, approximate geolocation, timestamp, and User-Agent</strong> on the tracker's server—though modern privacy proxies (like Apple Mail Privacy Protection / Gmail image proxy) mask the true client IP.</li>
</ul>`,
    examTip: "Cover all three mechanisms cleanly: Received (bottom-up UTC + trust boundary), Message-ID (domain mismatch + cross-log correlation), and Tracking Pixels (1x1 remote image HTTP callback + proxy limitation)."
  },
  {
    id: "u9-q67",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q67",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Explain S/MIME and PGP and how each affects an e-mail investigation.",
    solutionHtml: `<p>Unlike TLS (which only encrypts mail <em>in transit</em> between servers while leaving messages readable at rest), <strong>S/MIME</strong> and <strong>PGP/OpenPGP</strong> provide <strong>end-to-end encryption and digital signatures</strong>:</p>
<table>
  <thead>
    <tr><th>Feature</th><th>S/MIME (Secure/MIME)</th><th>PGP / OpenPGP (GnuPG)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Trust Model</strong></td><td>Hierarchical X.509 certificates issued by a Certificate Authority (CA) or enterprise PKI.</td><td>Decentralized "Web of Trust" / user-managed public-private key pairs.</td></tr>
    <tr><td><strong>What Is Encrypted vs. Visible</strong></td><td>Body and attachments are encrypted (e.g., <code>smime.p7m</code>); <strong>SMTP/RFC 5322 headers</strong> (<code>From</code>, <code>To</code>, <code>Subject</code>, <code>Date</code>, <code>Received</code>) remain plaintext for routing.</td><td>Body and attachments are encrypted (<code>PGP MESSAGE</code> / <code>encrypted.asc</code>); routing headers (<code>From</code>, <code>To</code>, <code>Received</code>, <code>Date</code>) remain plaintext.</td></tr>
    <tr><td><strong>Impact on Investigation</strong></td><td>Examiner cannot read body/attachments from server or PST without the recipient's <strong>private key certificate</strong> (or enterprise key-escrow/AD recovery). Valid S/MIME signatures strongly corroborate sender identity.</td><td>Requires seizing the suspect/recipient's keyring files (e.g., <code>secring</code>/<code>.gnupg</code>), recovering the passphrase (RAM dump, password manager, keylogger), or checking unencrypted local Drafts/Sent copies.</td></tr>
  </tbody>
</table>`,
    examTip: "Crucial point for 5/5: Even with S/MIME or PGP encryption, e-mail HEADERS (Received, From, To, Date) remain unencrypted and traceable—only the body & attachments are encrypted!"
  },
  {
    id: "u9-q68",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q68",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "An e-mail has these timestamps: Date 01:50:05 −0400; first Received 01:50:12 −0400; second Received 05:50:30 +0000; final Received 11:20:45 +0530 (all on 2 April 2026). Convert each to UTC and calculate the delay at each hop and the total transit time.",
    solutionHtml: `<div class="formula-box"><strong>Rule:</strong> To convert local time with offset <code>&plusmn;HH:MM</code> to UTC, <em>subtract</em> the offset: &minus;0400 &rArr; add 4h; +0530 &rArr; subtract 5h 30m.</div>
<h4>1. UTC Conversion Table (All on 2 April 2026)</h4>
<table>
  <thead>
    <tr><th>Header Field</th><th>Original Timestamp</th><th>Offset Adjustment</th><th>Normalized UTC Time</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Date</strong> (Sender MUA)</td><td><code>01:50:05 &minus;0400</code></td><td><code>+04:00</code></td><td><strong>05:50:05 UTC</strong></td></tr>
    <tr><td><strong>1st Received</strong> (Hop 1)</td><td><code>01:50:12 &minus;0400</code></td><td><code>+04:00</code></td><td><strong>05:50:12 UTC</strong></td></tr>
    <tr><td><strong>2nd Received</strong> (Hop 2)</td><td><code>05:50:30 +0000</code></td><td><code>00:00</code></td><td><strong>05:50:30 UTC</strong></td></tr>
    <tr><td><strong>Final Received</strong> (Hop 3)</td><td><code>11:20:45 +0530</code></td><td><code>&minus;05:30</code></td><td><strong>05:50:45 UTC</strong></td></tr>
  </tbody>
</table>
<h4>2. Hop-by-Hop Delays &amp; Total Transit Time</h4>
<ul>
  <li><strong>Delay 1 (Date &rarr; 1st Received):</strong> <code>05:50:12 &minus; 05:50:05 = <strong>7 seconds</strong></code></li>
  <li><strong>Delay 2 (1st Received &rarr; 2nd Received):</strong> <code>05:50:30 &minus; 05:50:12 = <strong>18 seconds</strong></code></li>
  <li><strong>Delay 3 (2nd Received &rarr; Final Received):</strong> <code>05:50:45 &minus; 05:50:30 = <strong>15 seconds</strong></code></li>
  <li><strong>Total Transit Time (Date &rarr; Final Received):</strong> <code>05:50:45 &minus; 05:50:05 = <strong>40 seconds</strong></code> (<code>7 + 18 + 15 = 40 s</code>; server-to-server transit from 1st Received to Final Received = <code>33 seconds</code>).</li>
</ul>
<div class="answer-highlight"><strong>Final Answer:</strong> Hop delays = <strong>7 s, 18 s, 15 s</strong>; Total transit time = <strong>40 seconds</strong> (all timestamps consistent and monotonically increasing in UTC).</div>`,
    examTip: "Put all 4 conversions in a clean table, show each hop delay (7s, 18s, 15s), state both 40s total (from Date) and 33s (server-to-server), and note monotonic consistency."
  },
  {
    id: "u9-q69",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q69",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A 3,000,000-byte attachment is base64-encoded. Calculate the encoded size (ignore line breaks) and the percentage increase. How many such attachments fit within a 10 MB message limit?",
    solutionHtml: `<div class="formula-box"><strong>Base64 Formula:</strong> Encoded Bytes = &lceil;Raw Bytes / 3&rceil; &times; 4 &nbsp;|&nbsp; Convention: 1 MB = 10<sup>6</sup> bytes &rArr; 10 MB = 10,000,000 bytes</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Encoded size (ignoring line breaks):</strong><br>
  Since <code>3,000,000</code> is exactly divisible by 3 (<code>3,000,000 / 3 = 1,000,000</code> triplets):<br>
  <code>Encoded size = 1,000,000 &times; 4 = <strong>4,000,000 bytes</strong></code> (4.0 MB).</li>
  <li><strong>Percentage increase:</strong><br>
  <code>Increase = (4,000,000 &minus; 3,000,000) / 3,000,000 &times; 100% = (1 / 3) &times; 100% = <strong>33.33%</strong></code> (exact: 33&#8531;%).</li>
  <li><strong>Number of attachments fitting in a 10 MB (10,000,000-byte) limit:</strong><br>
  <code>10,000,000 / 4,000,000 = 2.5 &rArr; &lfloor;2.5&rfloor; = <strong>2 attachments</strong></code><br>
  <em>(2 attachments consume 8,000,000 bytes, leaving 2,000,000 bytes for message headers, body, and MIME boundaries; 3 attachments would require 12,000,000 bytes &gt; 10 MB.)</em></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Encoded size = <strong>4,000,000 bytes</strong>; Percentage increase = <strong>33.33%</strong>; Maximum attachments in 10 MB = <strong>2 attachments</strong>.</div>`,
    examTip: "Use the course convention 1 MB = 10^6 bytes (10 MB = 10,000,000 B), show the 3->4 Base64 expansion (33.33% overhead), and round down 2.5 -> 2 attachments."
  },
  {
    id: "u9-q70",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q70",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "Convert the Date header “Mon, 16 Mar 2026 10:47:52 +0530” to UTC and to a Unix epoch value.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> UTC = Local Time &minus; Offset &nbsp;|&nbsp; Unix Epoch = Total seconds since 1970-01-01 00:00:00 UTC</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert to UTC:</strong><br>
  <code>2026-03-16 10:47:52 (+0530) &minus; 05:30 = <strong>2026-03-16 05:17:52 UTC</strong></code></li>
  <li><strong>Count full days from 1970-01-01 to 2026-03-16:</strong>
    <ul>
      <li>Full years 1970–2025 = <code>56 years</code>, containing <code>14 leap years</code> (1972, 76, 80, 84, 88, 92, 96, 2000, 04, 08, 12, 16, 20, 24) and <code>42 common years</code>.</li>
      <li>Days to <code>2026-01-01</code> = <code>(56 &times; 365) + 14 = 20,440 + 14 = 20,454 days</code>.</li>
      <li>Days in 2026 before March 16 (2026 is not a leap year): Jan (31) + Feb (28) + 15 elapsed days of Mar = <code>31 + 28 + 15 = 74 days</code>.</li>
      <li>Total full days = <code>20,454 + 74 = <strong>20,528 days</strong></code>.</li>
    </ul>
  </li>
  <li><strong>Convert days + UTC time of day to seconds:</strong>
    <ul>
      <li>Day seconds = <code>20,528 &times; 86,400 = 1,773,619,200 s</code></li>
      <li>Time of day (<code>05:17:52</code>) = <code>(5 &times; 3,600) + (17 &times; 60) + 52 = 18,000 + 1,020 + 52 = 19,072 s</code></li>
      <li>Total Unix epoch = <code>1,773,619,200 + 19,072 = <strong>1,773,638,272</strong></code></li>
    </ul>
  </li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> UTC = <strong>2026-03-16 05:17:52 UTC</strong> &nbsp;|&nbsp; Unix Epoch = <strong>1,773,638,272 seconds</strong>.</div>`,
    examTip: "Showing the explicit leap-year count (14 leap years between 1970 and 2025 -> 20,454 days + 74 days in 2026 = 20,528 days) proves you derived 1,773,638,272 rigorously."
  },
  {
    id: "u9-q71",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q71",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe how to recover deleted messages from a Thunderbird MBOX file that has not been compacted.",
    solutionHtml: `<p>In Mozilla Thunderbird, deleting an e-mail only moves it to Trash—or marks a status bit inside the plain-text MBOX file (e.g., <code>Inbox</code>, <code>Sent</code>)—without physically removing the message bytes until the user selects <strong>Compact Folders</strong>.</p>
<h4>Step-by-Step Recovery Procedure</h4>
<ol>
  <li><strong>Preserve &amp; Hash:</strong> Locate the MBOX files inside <code>...\Thunderbird\Profiles\&lt;profile&gt;\Mail\</code> or <code>ImapMail\</code>, copy the MBOX (and <code>.msf</code>) to a working directory, and compute SHA-256 hashes.</li>
  <li><strong>Inspect <code>X-Mozilla-Status</code> Headers:</strong> Open the working copy in a forensic viewer, Python script, or text editor. Every message begins with a <code>From </code> delimiter and includes an <code>X-Mozilla-Status:</code> hex flag:
    <ul>
      <li>Bit <code>0x0008</code> (<code>MSG_FLAG_EXPUNGED</code>) indicates a deleted/expunged message still sitting in the uncompacted MBOX (e.g., <code>X-Mozilla-Status: 0009</code> = Read <code>0x01</code> + Expunged <code>0x08</code>).</li>
    </ul>
  </li>
  <li><strong>Restore / Extract Deleted Messages:</strong>
    <ul>
      <li><em>Forensic Suite Method:</em> Load the MBOX into <strong>Autopsy</strong>, <strong>Magnet AXIOM</strong>, or <strong>Aid4Mail</strong> (which automatically parse expunged messages flagged with <code>0x0008</code>).</li>
      <li><em>Manual / Scripted Export:</em> Extract each block from <code>From </code> to the next <code>From </code> where bit <code>0x0008</code> is set into individual <code>.eml</code> files (or clear the <code>0x0008</code> bit on a working copy and delete <code>.msf</code> so Thunderbird re-indexes it for viewing).</li>
    </ul>
  </li>
</ol>`,
    examTip: "Citing the exact X-Mozilla-Status 0x0008 (expunged) flag—and why uncompacted MBOX keeps the full message text + headers—sets a 90+ answer apart."
  },
  {
    id: "u9-q72",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q72",
    marks: 5,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Describe how to acquire a Gmail mailbox with the account holder’s consent and verify its integrity.",
    solutionHtml: `<ol>
  <li><strong>Document Written Consent &amp; Scope:</strong> Obtain a signed consent form specifying the exact Gmail address, authorized date/label scope, and legal purpose, and log all actions in the Chain-of-Custody record.</li>
  <li><strong>Preserve via Official Export (Google Takeout or Google Vault):</strong>
    <ul>
      <li><strong>Consumer / Individual Consent:</strong> Sign in with the holder present (avoid storing their password) and run <strong>Google Takeout</strong> selecting <em>Mail</em> (exports complete messages + raw RFC 5322 headers into <strong><code>.mbox</code></strong> format, optionally scoped by label).</li>
      <li><strong>Google Workspace (Admin/Consent):</strong> Use <strong>Google Vault</strong> eDiscovery hold &amp; export (produces MBOX/PST plus an XML/CSV export metadata &amp; checksum manifest).</li>
    </ul>
  </li>
  <li><strong>Alternatively — IMAP Read-Only Forensic Acquisition:</strong> Use a forensic mail collector (e.g., Aid4Mail / MailXaminer) via OAuth2/app password over IMAPS (port 993) to export messages as native <code>.eml</code>/<code>.mbox</code> without marking unread mail as read or altering folders.</li>
  <li><strong>Verify &amp; Seal Integrity:</strong>
    <ul>
      <li>Immediately compute dual cryptographic hashes (<strong>MD5 + SHA-256</strong>) on the downloaded archive/MBOX (and compare against Google Vault's provided hash manifest if available).</li>
      <li>Store a read-only master copy in the evidence locker, log the intake hash in the Chain of Custody, and perform all analysis on a hash-verified working copy.</li>
    </ul>
  </li>
</ol>`,
    examTip: "Mention signed consent + Chain of Custody, Google Takeout (MBOX) / Workspace Vault (with hash manifest), IMAP read-only caution (don't alter unread flags), and immediate SHA-256 hashing."
  },
  {
    id: "u9-q73",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q73",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe how to extract an attachment from an EML file, decode it and hash it for threat-intelligence checks.",
    solutionHtml: `<p>An <code>.eml</code> file is a plain-text RFC 5322 / MIME message where binary attachments are encoded (usually in <strong>Base64</strong>) inside MIME boundary parts.</p>
<h4>Step-by-Step Safe Extraction &amp; Threat-Intel Workflow</h4>
<ol>
  <li><strong>Preserve Original EML:</strong> Hash the raw <code>.eml</code> file first (<code>sha256sum evidence.eml</code>) and work strictly on a copy inside an isolated analysis VM (never double-click attachments!).</li>
  <li><strong>Locate &amp; Inspect MIME Part:</strong> Open the <code>.eml</code> in a text/MIME parser (or Python <code>email</code> module / <code>munpack</code> / <code>ripmime</code>) and check the attachment's headers:
    <ul>
      <li><code>Content-Type</code> (e.g., <code>application/pdf</code>), <code>Content-Disposition: attachment; filename="..."</code>, and <code>Content-Transfer-Encoding: base64</code>.</li>
    </ul>
  </li>
  <li><strong>Extract &amp; Decode Base64 Payload:</strong>
    <ul>
      <li>Use <code>ripmime -i evidence.eml -d ./extracted/</code>, Python's <code>email.message_from_binary_file()</code> (<code>part.get_payload(decode=True)</code>), or copy the Base64 block and run <code>base64 -d payload.b64 &gt; attachment.bin</code>.</li>
      <li>Verify the true file type via magic bytes (e.g., <code>file attachment.bin</code>) in case the filename extension is spoofed.</li>
    </ul>
  </li>
  <li><strong>Hash &amp; Query Threat Intelligence (Without Leaking Sensitive Data):</strong>
    <ul>
      <li>Compute <strong>SHA-256</strong> (and MD5/SHA-1): <code>sha256sum attachment.bin</code>.</li>
      <li>Query <strong>only the hash</strong> (never upload confidential corporate attachments directly to public portals!) against VirusTotal, MalwareBazaar, MISP, or internal SIEM/EDR threat feeds.</li>
    </ul>
  </li>
</ol>`,
    examTip: "Include working on a copy in isolation, checking MIME Content-Transfer-Encoding: base64, decoding via ripmime/Python/base64 -d, checking magic bytes, and querying ONLY the SHA-256 hash (confidentiality!) on VirusTotal/MISP."
  },
  {
    id: "u9-q74",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q74",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Analyse why the Date header is less reliable than Received headers as evidence of when a message was sent.",
    solutionHtml: `<p>Although the <code>Date:</code> header looks like a convenient "Sent" timestamp, it carries far lower evidentiary weight than server-generated <code>Received:</code> headers for four reasons:</p>
<ol>
  <li><strong>Sender-Controlled &amp; Trivially Spoofed:</strong> The <code>Date:</code> header is inserted by the sender's MUA or script before transmission. An attacker or spammer can arbitrarily backdate or future-date it (e.g., claiming a phishing notice was sent days earlier) with zero server validation.</li>
  <li><strong>Vulnerability to Client Clock Skew:</strong> Even without malicious intent, the <code>Date:</code> header reflects the sender's local device clock and time-zone setting—which may be wrong, un-synced with NTP, or manually altered.</li>
  <li><strong>Draft-to-Send Lag:</strong> Some clients set <code>Date:</code> when composition began rather than when SMTP submission actually occurred.</li>
  <li><strong>Why <code>Received:</code> Headers Are Superior:</strong> Each <code>Received:</code> line is stamped independently by an MTA server along the path using server clocks (typically NTP-synchronized). Specifically, <code>Received:</code> headers generated by <strong>trusted receiving/corporate servers</strong> cannot be altered by the sender and create an auditable hop-by-hop UTC chain that exposes forged or skewed <code>Date:</code> values.</li>
</ol>`,
    examTip: "Contrast sender-controlled MUA insertion (trivial spoofing + device clock skew) against server-stamped NTP-synced Received headers—especially above the trust boundary."
  },
  {
    id: "u9-q75",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q75",
    marks: 5,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Compare e-mail forensics on a Microsoft Exchange server with e-mail forensics on a mobile phone.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Dimension</th><th>Microsoft Exchange Server (On-Prem / M365)</th><th>Mobile Phone (Android / iOS Mail Apps)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Scope &amp; Volume</strong></td><td>Central repository for the entire organization (hundreds/thousands of mailboxes) plus server-wide logs.</td><td>Single user's synced subset of mail (often limited to recent 7–30 days or headers/snippets until opened).</td></tr>
    <tr><td><strong>Deleted Mail &amp; Retention</strong></td><td>Rich recovery via <strong>Recoverable Items (Dumpster)</strong>, <strong>Litigation Hold</strong>, journaling archives, message tracking logs, and EDB backups.</td><td>Limited local cache/SQLite DB (e.g., Android <code>EmailProvider.db</code>, iOS <code>Envelope Index</code>); remote wipe or flash TRIM can destroy deleted local copies rapidly.</td></tr>
    <tr><td><strong>Transport &amp; Header Metadata</strong></td><td>Preserves complete raw MIME headers, SMTP message tracking logs, IP login audits, and Unified Audit Logs.</td><td>Mobile clients often display stripped views; local DBs may store parsed body/attachments separately from full raw headers.</td></tr>
    <tr><td><strong>Acquisition &amp; Challenges</strong></td><td>Acquired via eDiscovery export (PST/EML), PowerShell/Admin logs, or server backup snapshots without physical device seizure.</td><td>Requires physical seizure (Faraday bag/airplane mode to block remote wipe), screen unlock/PIN bypass, and Cellebrite/ALEAPP/iLEAPP extraction.</td></tr>
    <tr><td><strong>Attribution Strength</strong></td><td>Ties activity to an account and login IP.</td><td>Stronger personal attribution (biometric unlock, cell tower/location context, device possession).</td></tr>
  </tbody>
</table>`,
    examTip: "Compare across scope, deleted recovery (Recoverable Items/Litigation Hold vs local SQLite/TRIM), header completeness, acquisition/remote-wipe risk, and attribution."
  },
  {
    id: "u9-q76",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q76",
    marks: 5,
    type: "Case-based",
    co: "CO3",
    source: "expert",
    question: "In a Business E-mail Compromise case, analyse the indicators that separate a compromised genuine account from a spoofed sender.",
    solutionHtml: `<p>In Business E-mail Compromise (BEC), distinguishing whether an attacker <strong>hijacked the real employee's account</strong> vs. <strong>spoofed/look-alike impersonated</strong> them changes incident response (password/session revocation vs. domain blocking) and liability:</p>
<table>
  <thead>
    <tr><th>Forensic Indicator</th><th>Compromised Genuine Account</th><th>Spoofed / Look-Alike Sender</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>SPF, DKIM &amp; DMARC</strong></td><td>All <strong>PASS</strong> legitimately (sent through the real company's authorized servers and DKIM keys!).</td><td><strong>SPF/DMARC FAIL</strong> on exact-domain spoofing, OR passes only for a deceptive <strong>look-alike domain</strong> (e.g., <code>compnay.com</code>).</td></tr>
    <tr><td><strong><code>From</code> vs. <code>Return-Path</code> / <code>Reply-To</code></strong></td><td><code>From</code> and <code>Return-Path</code> match the real domain; attacker may still inject a sneaky external <code>Reply-To</code> or inbox forwarding rule.</td><td>Frequent mismatch between visible <code>From</code> and <code>Return-Path</code> / <code>Reply-To</code>, or homoglyph/typosquatted domain.</td></tr>
    <tr><td><strong>Originating IP &amp; Auth Logs</strong></td><td>Server/M365/Workspace audit logs show an <strong>anomalous login</strong> (foreign VPN/VPS IP, impossible travel, legacy IMAP/SMTP auth) into the real mailbox shortly before sending.</td><td>No abnormal login exists in the real user's mailbox audit log; mail originated from an external server.</td></tr>
    <tr><td><strong>Mailbox &amp; Sent Artifacts</strong></td><td>Copies appear in the victim's real <strong>Sent Items</strong> (unless deleted by attacker) AND malicious <strong>auto-delete/forwarding inbox rules</strong> (e.g., moving replies with "invoice/wire" to RSS/Archive) are present.</td><td>Zero record in the real user's Sent Items or inbox rules.</td></tr>
  </tbody>
</table>`,
    examTip: "Point out the classic BEC trap: a compromised genuine account PASSES SPF/DKIM/DMARC! Look for Sent Items, hidden mailbox forwarding/delete rules, and anomalous login IPs to tell them apart."
  },
  {
    id: "u9-q77",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q77",
    marks: 10,
    type: "Case-based",
    co: "CO3",
    source: "expert",
    question: "Given a full e-mail header, trace the message path, identify the originating IP address and list the indicators of spoofing or phishing.",
    solutionHtml: `<p>Because no specific header sample is printed in this generic question, an examiner must demonstrate the <strong>exact systematic methodology</strong> (illustrated with a concrete worked header) to trace any full RFC 5322 header:</p>
<h4>1. Methodology to Trace the Message Path</h4>
<ol>
  <li><strong>Extract Raw Header:</strong> Export the full raw source (not the client summary) and hash the <code>.eml</code>.</li>
  <li><strong>Read <code>Received:</code> Lines Bottom-Up:</strong> The bottommost <code>Received:</code> line is Hop 1 (closest to sender); the topmost is the final hop added by the recipient's server.</li>
  <li><strong>Locate the Trust Boundary:</strong> Identify the lowest <code>Received:</code> line added by <em>your own</em> trusted mail server—everything above it is trustworthy; lines below it could be forged by the sender.</li>
  <li><strong>Normalize All Hop Timestamps to UTC:</strong> Convert offsets (e.g., <code>-0500</code>, <code>+0530</code>) to UTC and verify chronological progression (detecting backdated or out-of-order forged hops).</li>
</ol>
<h4>2. Worked Example Trace (Demonstrating Originating IP Extraction)</h4>
<pre># Topmost (Hop 3 - Trusted Recipient Server)
Received: from mail.relay-bad.net ([203.0.113.55]) by mx.victim.org; 10:02:15 +0000
# Hop 2
Received: from [10.0.0.14] (helo=DESKTOP-99) by mail.relay-bad.net; 06:01:58 -0400
From: "Payroll Admin" &lt;payroll@victim.org&gt;
Return-Path: &lt;promo@cheap-mailer.xyz&gt;
Reply-To: &lt;collect-creds@gmail.com&gt;
Authentication-Results: mx.victim.org; spf=fail; dkim=none; dmarc=fail</pre>
<ul>
  <li><strong>Path Trace:</strong> Internal host <code>10.0.0.14</code> (private NAT IP, not routable globally) &rarr; outbound relay <code>mail.relay-bad.net [203.0.113.55]</code> (at <code>10:01:58 UTC</code>) &rarr; recipient server <code>mx.victim.org</code> (at <code>10:02:15 UTC</code>, 17 s transit).</li>
  <li><strong>Originating Public IP:</strong> <strong><code>203.0.113.55</code></strong> (the public IP verified by the trusted recipient server <code>mx.victim.org</code>; <code>10.0.0.14</code> is private RFC 1918 and lies below the trust boundary).</li>
</ul>
<h4>3. Checklist of Spoofing &amp; Phishing Indicators</h4>
<ul>
  <li><strong>Authentication Failures:</strong> <code>spf=fail</code> / <code>softfail</code>, missing or invalid <code>DKIM-Signature</code>, and <code>dmarc=fail</code> in <code>Authentication-Results</code>.</li>
  <li><strong>Header Mismatches:</strong> <code>From:</code> domain differs from <code>Return-Path:</code>, <code>Reply-To:</code>, or <code>Message-ID</code> domain.</li>
  <li><strong>Look-Alike / Display-Name Spoofing:</strong> Display name impersonates an executive/brand while address uses free webmail or homoglyph domains (<code>payro11@</code>).</li>
  <li><strong>Infrastructure &amp; Timing Anomalies:</strong> Originating IP belongs to a residential range, bulletproof VPS, or newly registered domain (RDAP/WHOIS check), or <code>Date:</code> mismatches UTC <code>Received:</code> times.</li>
</ul>`,
    examTip: "When a 10-mark question says 'Given a full e-mail header...' without printing one, provide BOTH the step-by-step protocol AND a concrete worked mini-header showing trust boundary, private vs public IP, UTC trace, and 4+ spoofing indicators."
  },
  {
    id: "u9-q78",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q78",
    marks: 10,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Evaluate how strong e-mail evidence is when a valid DKIM signature is present compared with when it is absent.",
    solutionHtml: `<p><strong>DKIM (DomainKeys Identified Mail, RFC 6376)</strong> attaches an asymmetric cryptographic signature (<code>DKIM-Signature</code>) computed by the sending domain's server over specific headers (<code>h=from:to:subject:date...</code>) and body hash (<code>bh=</code>), verifiable against the domain's DNS public key (<code>selector._domainkey.domain</code>).</p>
<table>
  <thead>
    <tr><th>Evidentiary Factor</th><th>Valid DKIM Signature Present</th><th>DKIM Signature Absent (or Failed)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Content Integrity</strong></td><td><strong>Cryptographically Strong:</strong> Proves the signed headers and message body were <strong>not altered</strong> in transit or post-receipt by the recipient (any 1-byte change breaks the RSA/Ed25519 signature).</td><td><strong>Weak / Unverified:</strong> An exported <code>.eml</code> or MBOX entry could theoretically have had its text, links, or <code>Date:</code> edited locally after delivery unless corroborated by server backups.</td></tr>
    <tr><td><strong>Domain Authenticity</strong></td><td>Proves a server holding the domain's private key signed the message (resistant to simple forwarding breakage unlike SPF).</td><td>Cannot cryptographically tie the message to the claimed domain—may be spoofed, forged, or from a legacy non-DKIM server.</td></tr>
    <tr><td><strong>Evidentiary Limits (Even When Valid!)</strong></td><td>
      <ul>
        <li>Proves <strong>domain</strong> authorization, NOT which human pressed Send (account could be compromised).</li>
        <li>Headers <em>not</em> listed in <code>h=</code> (and unsigned <code>Received:</code> lines added later) are not protected.</li>
        <li>If the domain later rotates/deletes the DNS selector key, future re-verification fails unless the public key was archived at collection!</li>
      </ul>
    </td>
    <td>Absence alone does <strong>not</strong> prove forgery—legitimate older servers or misconfigured relays may lack DKIM; corroborate with SPF, server MTA logs, and Sent copies.</td></tr>
  </tbody>
</table>
<div class="answer-highlight"><strong>Conclusion:</strong> A valid, aligned DKIM signature dramatically elevates e-mail evidence from easily disputed plain text to cryptographically tamper-evident proof of origin and integrity—provided investigators preserve the raw <code>.eml</code>, verify which headers were covered by <code>h=</code>, and record/archive the DNS public key at examination time.</div>`,
    examTip: "Include the subtle high-scoring points: DKIM checks both body hash (bh=) and listed headers (h=), survives forwarding, does NOT prove human vs compromised account, and requires archiving the DNS selector key before key rotation."
  },
  {
    id: "u9-q79",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q79",
    marks: 10,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Evaluate online header analysers against offline tools in terms of confidentiality, accuracy and suitability for court.",
    solutionHtml: `<p>Investigators frequently parse headers using web utilities (e.g., <strong>MXToolbox</strong>, <strong>Google Admin Toolbox Messageheader</strong>) versus local offline tools (e.g., <strong>Magnet AXIOM</strong>, <strong>MailXaminer</strong>, <strong>Autopsy</strong>, local Python <code>email</code> scripts).</p>
<table>
  <thead>
    <tr><th>Criterion</th><th>Online Header Analysers (MXToolbox, Google Toolbox)</th><th>Offline Forensic Tools (AXIOM, Autopsy, Local Scripts)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Confidentiality &amp; OPSEC</strong></td><td><strong>Major Risk:</strong> Pasting raw headers uploads potentially sensitive case data (victim/suspect addresses, internal hostnames, private IPs, Subject lines, tracking tokens) to third-party servers outside evidence control—potentially breaching privacy/secrecy orders or alerting attackers if URLs are auto-fetched.</td><td><strong>Full Confidentiality:</strong> Evidence never leaves the air-gapped or secured forensic workstation; zero third-party exposure or accidental URL/pixel pre-fetching.</td></tr>
    <tr><td><strong>2. Parsing Accuracy</strong></td><td>Good for standard SMTP <code>Received:</code> hop delays, quick UTC normalization, and live DNS/SPF/blacklist lookups—but can misinterpret non-standard/malformed headers or silently apply heuristics.</td><td>High accuracy when verified against raw RFC 5322 text; handles bulk mailboxes (PST/MBOX), broken encodings, and offline DKIM verification (using archived keys) consistently.</td></tr>
    <tr><td><strong>3. Suitability for Court</strong></td><td><strong>Low as primary evidence:</strong> Closed third-party web services change silently, cannot be audited or version-locked for reproducibility, and risk cross-examination challenges over chain-of-custody leakage.</td><td><strong>High suitability:</strong> Version-pinned, repeatable, auditable on read-only hashed copies, and generates verifiable outputs tied to the original <code>.eml</code> SHA-256 hash.</td></tr>
  </tbody>
</table>
<h4>Recommendation</h4>
<p>Use <strong>offline tools</strong> (and manual RFC 5322 inspection) for all real casework and court reporting. If an online tool is ever used for non-sensitive public IP/DNS checks, query only sanitized public IPs/domains—never upload confidential case headers.</p>`,
    examTip: "Structure around the 3 exact criteria (Confidentiality/OPSEC, Accuracy, Court Reproducibility) and emphasize that pasting raw headers into public websites leaks chain-of-custody sensitive PII."
  },
  {
    id: "u9-q80",
    unit: 9,
    unitLabel: "Unit IX",
    qNum: "Q80",
    marks: 10,
    type: "Design",
    co: "CO4",
    source: "expert",
    question: "Design an e-mail forensic investigation procedure for a phishing campaign that reached 200 staff at a university.",
    solutionHtml: `<p>A 200-recipient university phishing incident requires an organized, 7-stage procedure combining rapid containment with forensically sound evidence preservation:</p>
<ol>
  <li><strong>Stage 1 — Preserve &amp; Collect Canonical Evidence:</strong>
    <ul>
      <li>Acquire original raw <code>.eml</code>/<code>.msg</code> copies (and server quarantine/gateway copies) from representative targets and hash them (MD5 + SHA-256).</li>
      <li>Place an immediate <strong>legal hold / retention lock</strong> on the university mail server (Exchange/M365/Google Workspace) and proxy/firewall logs before rotation.</li>
    </ul>
  </li>
  <li><strong>Stage 2 — Header &amp; Authentication Triage:</strong>
    <ul>
      <li>Read <code>Received:</code> headers bottom-up in UTC to identify originating IP(s), relay path, <code>Return-Path</code>, <code>Reply-To</code>, and <code>Authentication-Results</code> (SPF/DKIM/DMARC verdicts).</li>
    </ul>
  </li>
  <li><strong>Stage 3 — Safe Content, URL &amp; Attachment Analysis:</strong>
    <ul>
      <li>Extract lure URLs without clicking; check domain age (RDAP/WHOIS), hosting ASN, and look-alike typosquatting offline/sandboxed.</li>
      <li>Decode MIME attachments (<code>ripmime</code>/Python), check magic bytes, run <code>olevba</code>/<code>pdfid</code> for macros/scripts, and query <strong>hashes only</strong> in threat-intel databases.</li>
    </ul>
  </li>
  <li><strong>Stage 4 — Campus-Wide Scope Assessment (Who Received, Opened, Clicked?):</strong>
    <ul>
      <li>Query mail server <strong>message tracking logs</strong> by <code>Message-ID</code>, sender IP, and subject to list all 200 recipients.</li>
      <li>Correlate <strong>firewall, DNS, and web proxy logs</strong> for HTTP/DNS hits to the phishing URL/IP to separate the subset of staff who merely received the e-mail from those who clicked or downloaded payloads.</li>
    </ul>
  </li>
  <li><strong>Stage 5 — Endpoint &amp; Account Compromise Check (Targeted Triage):</strong>
    <ul>
      <li>For staff who clicked/submitted credentials: check mail audit logs for anomalous foreign logins, suspicious <strong>inbox forwarding/delete rules</strong>, and OAuth app grants; triage affected laptops (browser history, <code>Zone.Identifier</code>, Prefetch, RAM).</li>
    </ul>
  </li>
  <li><strong>Stage 6 — Containment &amp; Remediation:</strong>
    <ul>
      <li>Purge the phishing message across all 200 mailboxes (after archiving hashed master evidence!), block sender IPs/domains at gateway/DNS, force password resets + MFA token revocation for compromised users, and issue a campus advisory.</li>
    </ul>
  </li>
  <li><strong>Stage 7 — Reporting &amp; Peer Review:</strong>
    <ul>
      <li>Deliver a peer-reviewed report with raw headers, UTC hop table, IOCs (URLs, IPs, attachment hashes), impacted-user matrix, and recommendations.</li>
    </ul>
  </li>
</ol>`,
    examTip: "Cover all 7 phases—and remember the university-scale steps: preserve BEFORE purging all 200 inboxes, correlate proxy/DNS logs to find who actually clicked, and check for post-phish inbox forwarding rules!"
  }
);
