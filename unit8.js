window.DF_DATA = window.DF_DATA || { questions: [] };
window.DF_DATA.questions.push(
  {
    id: "u8-q41",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q41",
    marks: 2,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "List four web browser artefacts of forensic value.",
    solutionHtml: `<p>Four high-value web browser forensic artefacts:</p>
<ol>
  <li><strong>Browsing History (<code>History</code> / <code>places.sqlite</code>):</strong> Visited URLs, page titles, visit timestamps, visit counts, and transition types (typed vs. clicked).</li>
  <li><strong>Download Records &amp; <code>Zone.Identifier</code> ADS:</strong> Source download URLs, redirect chains, local save paths, file sizes, and download timestamps.</li>
  <li><strong>Cookies (<code>Network\Cookies</code> / <code>cookies.sqlite</code>):</strong> Session identifiers, logged-in account clues, first/last visit timestamps, and tracking tokens.</li>
  <li><strong>Web Cache &amp; Bookmarks:</strong> Cached HTML/images actually rendered on screen, plus bookmarked URLs with creation/last-used dates (often surviving history clearing).</li>
</ol>`,
    examTip: "Name 4 concrete artifacts AND what each proves (URLs/visits, download origin, cookies/sessions, cache/bookmarks)."
  },
  {
    id: "u8-q42",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q42",
    marks: 2,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Name the files in which Google Chrome stores browsing history and cookies.",
    solutionHtml: `<p>Inside a Windows Chrome profile directory (<code>C:\Users\&lt;user&gt;\AppData\Local\Google\Chrome\User Data\Default\</code>):</p>
<ul>
  <li><strong>Browsing History:</strong> Stored in the SQLite database file <strong><code>History</code></strong> (alongside <code>History-wal</code> / <code>History-journal</code>, containing the <code>urls</code> and <code>visits</code> tables).</li>
  <li><strong>Cookies:</strong> Stored in the SQLite database file <strong><code>Network\Cookies</code></strong> (formerly <code>Cookies</code> directly inside the profile folder; cookie values are DPAPI-encrypted on Windows).</li>
</ul>`,
    examTip: "Give both exact filenames—'History' and 'Network\\Cookies' (noting both are SQLite databases under User Data\\Default\\)—for a full 2/2."
  },
  {
    id: "u8-q43",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q43",
    marks: 2,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Define webmail forensics and name three webmail services it commonly covers.",
    solutionHtml: `<p><strong>Webmail Forensics</strong> is the identification, lawful acquisition, preservation, and examination of browser-based e-mail artefacts—spanning client-side browser remnants (cache, DOM/session files, cookies, history, downloaded attachments), server/provider records, and message headers/logs—where e-mail is accessed over HTTP/HTTPS rather than a desktop mail client.</p>
<p><strong>Three Commonly Covered Webmail Services:</strong></p>
<ol>
  <li><strong>Gmail</strong> (Google Workspace / <code>mail.google.com</code>)</li>
  <li><strong>Outlook.com / Microsoft 365 OWA</strong> (<code>outlook.live.com</code> / <code>outlook.office.com</code>)</li>
  <li><strong>Yahoo Mail</strong> (<code>mail.yahoo.com</code>) <em>(or Proton Mail / Rediffmail / Zoho Mail)</em></li>
</ol>`,
    examTip: "Define webmail forensics as browser-based HTTP/S mail investigation (both client traces and provider records) and name Gmail, Outlook.com, and Yahoo Mail."
  },
  {
    id: "u8-q44",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q44",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain the main components of a web browser (user interface, rendering engine, networking, data storage) and where forensic artefacts are created.",
    solutionHtml: `<p>Modern browsers follow a layered, multi-process architecture where each functional component generates distinct forensic artefacts:</p>
<table>
  <thead>
    <tr><th>Browser Component</th><th>Role in the Browser</th><th>Where Forensic Artefacts Are Created</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. User Interface (UI)</strong></td><td>Address bar, tabs, bookmarks bar, download manager, and user settings.</td><td>Records typed URLs (<code>Shortcuts</code> / <code>Top Sites</code>), <code>Bookmarks</code> JSON, open/closed tabs (<code>Sessions\Session_*</code>, <code>sessionstore.jsonlz4</code>), and UI preferences.</td></tr>
    <tr><td><strong>2. Rendering Engine</strong> (e.g., Blink, Gecko)</td><td>Parses HTML/CSS and executes JavaScript inside sandboxed renderer tabs.</td><td>Leaves rendered images, scripts, webmail fragments, and form values in the <strong>Cache</strong> (<code>Cache_Data</code>), <strong>RAM / pagefile</strong>, and DOM/IndexedDB storage.</td></tr>
    <tr><td><strong>3. Networking Layer</strong></td><td>Handles HTTP/HTTPS requests, TLS handshakes, DNS resolution, and redirects.</td><td>Creates <code>Network\Cookies</code>, <strong>HSTS/NEL</strong> connection records, download redirect chains (<code>downloads_url_chains</code>), OS DNS cache, and firewall/proxy logs.</td></tr>
    <tr><td><strong>4. Data Storage / Persistence</strong></td><td>SQLite databases, JSON, LevelDB, and local file-system caches storing user state across sessions.</td><td>Persists <code>History</code> (<code>urls</code>, <code>visits</code>, <code>downloads</code>), <code>Web Data</code> (autofill), <code>Login Data</code>, <code>Local Storage</code>/<code>IndexedDB</code>, and <code>-wal</code> transaction logs.</td></tr>
  </tbody>
</table>`,
    examTip: "Tie every one of the 4 named components directly to specific files/tables (e.g., UI -> Bookmarks/Sessions; Rendering -> Cache/RAM; Networking -> Cookies/Redirect chains; Data Storage -> SQLite History/Web Data)."
  },
  {
    id: "u8-q45",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q45",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain how cookies are analysed and what they can reveal about a user’s activity.",
    solutionHtml: `<p>Cookies are small key-value pairs placed by websites in <code>Network\Cookies</code> (Chrome/Edge SQLite) or <code>cookies.sqlite</code> (Firefox). On Windows, Chromium encrypts <code>encrypted_value</code> via DPAPI/OS Crypt (stored using the key in <code>Local State</code>), while metadata columns remain readable in plaintext.</p>
<h4>How Cookies Are Analysed</h4>
<ol>
  <li><strong>Preserve &amp; Copy Read-Only:</strong> Extract <code>Cookies</code>, <code>Cookies-wal</code>, and <code>Local State</code> (if decrypting logged-in profile values) and hash them.</li>
  <li><strong>Inspect Core Columns:</strong> Query <code>host_key</code> (domain), <code>name</code>, <code>path</code>, <code>creation_utc</code> (WebKit/PRTime), <code>last_access_utc</code>, <code>expires_utc</code>, <code>is_secure</code>, and <code>is_httponly</code>.</li>
  <li><strong>Decode Epoch Timestamps &amp; Analytics Identifiers:</strong> Convert timestamps to UTC and decode structured tracking cookies (e.g., Google Analytics <code>_ga</code>, session tokens, Facebook/social IDs).</li>
</ol>
<h4>What Cookies Reveal Forensically</h4>
<ul>
  <li><strong>First &amp; Most Recent Site Contact:</strong> <code>creation_utc</code> proves when the browser first interacted with a domain, and <code>last_access_utc</code> shows recent activity—often <strong>surviving partial history deletion</strong>.</li>
  <li><strong>Account &amp; Login Attribution:</strong> Session and identity cookies reveal logged-in usernames/user IDs on webmail, social media, and cloud portals.</li>
  <li><strong>Third-Party &amp; Embedded Tracking:</strong> Third-party ad/tracker cookies prove a user visited pages embedding that tracker even when direct URLs were purged.</li>
</ul>`,
    examTip: "Mention DPAPI/Local State encryption of cookie values, the three key timestamps (creation_utc, last_access_utc, expires_utc), and why cookies corroborate cleared history."
  },
  {
    id: "u8-q46",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q46",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain form data and autofill analysis, and the privacy issues it raises.",
    solutionHtml: `<h4>1. Form Data &amp; Autofill Analysis</h4>
<p>Browsers save inputs typed into HTML forms (search boxes, login usernames, shipping addresses, phone numbers, e-mails, payment fields) to speed up future entry:</p>
<ul>
  <li><strong>Where Stored:</strong> Chrome/Edge store autofill in <strong><code>Web Data</code></strong> (<code>autofill</code> and <code>autofill_profiles</code> tables) and saved credentials in <code>Login Data</code>; Firefox stores form inputs in <strong><code>formhistory.sqlite</code></strong> (<code>moz_formhistory</code>).</li>
  <li><strong>Forensic Value:</strong> Reveals <code>name</code> (field label), <code>value</code> (exact text typed by the user), <code>count</code> (usage frequency), and <code>date_created</code> / <code>date_last_used</code> (Unix seconds in Chrome; PRTime in Firefox)—proving active user input rather than accidental page loads or pop-ups (e.g., alias names, burner e-mails, fraud victim details, search terms).</li>
</ul>
<h4>2. Privacy &amp; Legal Issues</h4>
<ul>
  <li><strong>Collateral Personal Data Exposure:</strong> Autofill databases routinely contain sensitive PII—bank/card numbers, PAN/Aadhaar numbers, medical search terms, home addresses, and passwords—belonging to both the suspect and innocent family members sharing the device.</li>
  <li><strong>Scope &amp; Proportionality:</strong> Under privacy and data-protection norms (e.g., India's DPDP Act / court proportionality rules), examiners must filter strictly within warrant scope, avoid unnecessary extraction/disclosure of unrelated credentials, and redact sensitive PII in reports.</li>
</ul>`,
    examTip: "Name Web Data (Chrome) and formhistory.sqlite (Firefox), explain how typed input proves intent, and address collateral PII/proportionality in the privacy half."
  },
  {
    id: "u8-q47",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q47",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain how a downloaded file can be traced using browser history, the cache and the Zone.Identifier stream.",
    solutionHtml: `<p>Combining three independent artefacts builds an end-to-end provenance chain from the remote web server to the file saved on disk:</p>
<ol>
  <li><strong>Browser Download History (<code>History</code> DB / <code>places.sqlite</code>):</strong>
    <ul>
      <li>Chrome/Edge store records in the <code>downloads</code> and <code>downloads_url_chains</code> tables (showing <code>target_path</code>, <code>start_time</code>, <code>end_time</code>, <code>received_bytes</code>, <code>tab_url</code>, <code>referrer</code>, and the full HTTP redirect chain). Firefox records equivalents in <code>places.sqlite</code> (<code>moz_annos</code>).</li>
      <li>Links the local filename directly to the exact URL and referring page.</li>
    </ul>
  </li>
  <li><strong>Browser Cache (<code>Cache_Data</code> / <code>cache2\entries</code>):</strong>
    <ul>
      <li>Retains HTTP response headers (<code>Content-Disposition</code>, <code>Date</code>, server IP/URL) and often cached copies of landing pages, preview images, or downloaded objects—proving what the user actually saw before/during download even if history was cleared.</li>
    </ul>
  </li>
  <li><strong><code>Zone.Identifier</code> Alternate Data Stream (NTFS ADS):</strong>
    <ul>
      <li>Windows attaches a <code>:Zone.Identifier</code> stream directly to files downloaded from the Internet (<code>ZoneId=3</code>), storing <code>ReferrerUrl</code> and <code>HostUrl</code>.</li>
      <li><strong>Crucial Advantage:</strong> Travels with the file on NTFS even if the user clears browser history or moves the file across local folders.</li>
    </ul>
  </li>
</ol>`,
    examTip: "Show how the 3 sources corroborate each other: History (redirect chain + target_path) + Cache (HTTP headers/rendered proof) + Zone.Identifier ADS (ZoneId=3, HostUrl, ReferrerUrl attached to the file on disk)."
  },
  {
    id: "u8-q48",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q48",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A Chrome visits.visit_time value is 13,412,345,600,000,000 (WebKit time: microseconds since 1601-01-01 UTC). Convert it to UTC and IST.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Unix Seconds = (WebKit_time / 10<sup>6</sup>) &minus; 11,644,473,600 &nbsp;|&nbsp; IST = UTC + 05:30</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert microseconds to seconds since 1601-01-01:</strong><br>
  <code>13,412,345,600,000,000 / 1,000,000 = <strong>13,412,345,600 seconds</strong></code></li>
  <li><strong>Subtract 1601-to-1970 epoch offset (11,644,473,600 s):</strong><br>
  <code>13,412,345,600 &minus; 11,644,473,600 = <strong>1,767,872,000 Unix seconds</strong></code></li>
  <li><strong>Convert Unix seconds to UTC:</strong>
    <ul>
      <li>Days since 1970-01-01: <code>1,767,872,000 &divide; 86,400 = 20,461 days</code>, remainder <code>41,600 seconds</code>.</li>
      <li>56 full years (1970–2025, 14 leap years) = <code>20,454 days</code> (reaches <code>2026-01-01</code>).</li>
      <li><code>20,461 &minus; 20,454 = 7 days</code> after Jan 1 &rArr; <strong>2026-01-08</strong>.</li>
      <li>Time of day from <code>41,600 s</code>: <code>41,600 = 11 &times; 3,600 + 33 &times; 60 + 20</code> &rArr; <strong>11:33:20 UTC</strong>.</li>
    </ul>
  </li>
  <li><strong>Convert UTC to IST (+05:30):</strong><br>
  <code>2026-01-08 11:33:20 + 05:30 = <strong>2026-01-08 17:03:20 IST</strong></code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> UTC = <strong>2026-01-08 11:33:20 UTC</strong> &nbsp;|&nbsp; IST = <strong>2026-01-08 17:03:20 IST</strong> (Unix: 1,767,872,000).</div>`,
    examTip: "Be careful! WebKit time is in MICROSECONDS (divide by 10^6), whereas Windows FILETIME is in 100-ns intervals (divide by 10^7). Mixing 10^6 and 10^7 is the #1 exam trap."
  },
  {
    id: "u8-q49",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q49",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A Firefox moz_historyvisits.visit_date value is 1,767,225,600,000,000 (PRTime: microseconds since 1970-01-01 UTC). Convert it to UTC and IST.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Unix Seconds = PRTime / 10<sup>6</sup> (already 1970 epoch!) &nbsp;|&nbsp; IST = UTC + 05:30</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert microseconds to Unix seconds:</strong><br>
  <code>1,767,225,600,000,000 / 1,000,000 = <strong>1,767,225,600 seconds</strong></code><br>
  <em>(Do NOT subtract 11,644,473,600 because PRTime already uses the 1970-01-01 Unix epoch.)</em></li>
  <li><strong>Convert Unix seconds to UTC:</strong>
    <ul>
      <li><code>1,767,225,600 &divide; 86,400 = 20,454 days</code> exactly (remainder <code>0 seconds</code>).</li>
      <li>From 1970-01-01 through 2025-12-31 = 56 years (42 common + 14 leap years: 1972, 76, 80, 84, 88, 92, 96, 2000, 04, 08, 12, 16, 20, 24) = <code>(42 &times; 365) + (14 &times; 366) = 15,330 + 5,124 = 20,454 days</code>.</li>
      <li>Exact midnight start of 2026: <strong>2026-01-01 00:00:00 UTC</strong>.</li>
    </ul>
  </li>
  <li><strong>Convert UTC to IST (+05:30):</strong><br>
  <code>2026-01-01 00:00:00 + 05:30 = <strong>2026-01-01 05:30:00 IST</strong></code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> UTC = <strong>2026-01-01 00:00:00 UTC</strong> &nbsp;|&nbsp; IST = <strong>2026-01-01 05:30:00 IST</strong>.</div>`,
    examTip: "Highlight why you do NOT subtract 11,644,473,600 for Firefox PRTime (1970 epoch) and show the exact 20,454-day leap-year verification."
  },
  {
    id: "u8-q50",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q50",
    marks: 5,
    type: "Numerical",
    co: "CO3",
    source: "expert",
    question: "A Chrome visit_duration value is 754,000,000 microseconds. Convert it to minutes and seconds, and explain what visit duration does and does not prove.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Seconds = visit_duration / 10<sup>6</sup> &nbsp;|&nbsp; Minutes = &lfloor;Seconds / 60&rfloor;</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert microseconds to seconds:</strong><br>
  <code>754,000,000 &mu;s / 1,000,000 = <strong>754 seconds</strong></code></li>
  <li><strong>Convert seconds to minutes and seconds:</strong><br>
  <code>754 &divide; 60 = 12 minutes</code> with remainder <code>754 &minus; (12 &times; 60) = 754 &minus; 720 = <strong>34 seconds</strong></code>.</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Visit duration = <strong>12 minutes 34 seconds</strong> (754 s).</div>
<h4>What <code>visit_duration</code> DOES vs. DOES NOT Prove</h4>
<ul>
  <li><strong>What it DOES prove:</strong> The browser kept that specific visit/tab context open (before navigating away, closing the tab, or closing Chrome) for 12 minutes and 34 seconds.</li>
  <li><strong>What it DOES NOT prove:</strong> It does <strong>not</strong> prove active human reading, focus, or attention—the user may have switched to another application/tab, walked away from the computer, left the screen idle, or had a script/auto-refresh tab open in the background. (Corroborate with keyboard/mouse/window-focus activity or scroll/click logs if claiming active engagement.)</li>
</ul>`,
    examTip: "Give the exact conversion (12 min 34 sec) and draw a sharp line between 'page remained open in browser' vs. 'human actively read/interacted with the page'."
  },
  {
    id: "u8-q51",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q51",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe how to analyse Chrome’s Bookmarks file to establish when and how a user saved a site.",
    solutionHtml: `<p>Google Chrome stores bookmarks in a plain-text <strong>JSON</strong> file (no SQLite needed) at:</p>
<p><code>C:\Users\&lt;user&gt;\AppData\Local\Google\Chrome\User Data\Default\Bookmarks</code> (plus <code>Bookmarks.bak</code>, which often preserves a prior snapshot before deletions!).</p>
<h4>Step-by-Step Analysis</h4>
<ol>
  <li><strong>Preserve &amp; Hash:</strong> Export read-only copies of <code>Bookmarks</code> and <code>Bookmarks.bak</code> and record SHA-256 hashes.</li>
  <li><strong>Inspect JSON Hierarchy (Folder Tree):</strong> Parse the JSON roots (<code>bookmark_bar</code>, <code>other</code>, <code>synced</code>). The parent folder name (e.g., <em>"Bookmarks bar &gt; Q1 Targets"</em>) reveals user organization and intent.</li>
  <li><strong>Examine Each Bookmark Object's Fields:</strong>
    <ul>
      <li><code>url</code> &amp; <code>name</code> — exact bookmarked URL and user-edited/default title.</li>
      <li><code>date_added</code> — WebKit timestamp (microseconds since <code>1601-01-01 UTC</code>) showing <strong>when</strong> the bookmark was created.</li>
      <li><code>date_last_used</code> — WebKit timestamp showing <strong>when</strong> the user last opened the bookmark (proves repeat deliberate access).</li>
      <li><code>guid</code> &amp; <code>source</code> / Sync status — indicates whether created locally or synced from another signed-in device (<code>synced</code> root vs. local bar).</li>
    </ul>
  </li>
  <li><strong>Corroborate "How" Saved:</strong> Cross-check <code>date_added</code> against <code>History</code> (<code>visits.transition = AUTO_BOOKMARK</code> or page visit immediately preceding <code>date_added</code>) to see if the user visited first and bookmarked manually, or imported/synced it from another device.</li>
</ol>`,
    examTip: "Remember Bookmarks is JSON (not SQLite!), uses WebKit timestamps (date_added, date_last_used), has a Bookmarks.bak backup, and distinguishes local vs synced roots."
  },
  {
    id: "u8-q52",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q52",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe how deleted browser history can be recovered from SQLite free pages and write-ahead log (WAL) files.",
    solutionHtml: `<p>When a user clicks "Clear browsing history", SQLite does not immediately zero out the underlying bytes unless a full <code>VACUUM</code> runs—leaving recoverable traces in two key areas:</p>
<h4>1. Write-Ahead Log (<code>History-wal</code> / <code>-journal</code>)</h4>
<ul>
  <li><strong>How WAL Works:</strong> Modern Chrome/Edge/Firefox use SQLite WAL mode: new inserts, updates, and <code>DELETE</code> operations are appended sequentially to <code>History-wal</code> before being checkpointed into the main <code>History</code> database.</li>
  <li><strong>Recovery:</strong> Earlier frames inside <code>History-wal</code> often retain the pre-deletion rows (URLs, titles, visit timestamps) alongside the later deletion frames. <strong>Always collect <code>History</code> + <code>History-wal</code> + <code>History-shm</code> together</strong> and parse with tools like <strong>Hindsight</strong>, <strong>DB Browser</strong>, or <code>sqlite_wal_parser</code>.</li>
</ul>
<h4>2. SQLite Free Pages &amp; Unallocated Cell Space</h4>
<ul>
  <li><strong>How Deletion Works Inside SQLite:</strong> Deleting rows marks B-tree leaf-page cells or entire overflow/free pages (tracked on SQLite's <em>freelist trunk/leaf pages</em>) as reusable, leaving the binary record payload (Varint lengths, URL strings, 64-bit WebKit/PRTime integers) intact until overwritten or <code>VACUUM</code>ed.</li>
  <li><strong>Recovery:</strong> Forensic SQLite carvers (e.g., <strong>Magnet AXIOM</strong>, <strong>Belkasoft</strong>, <strong>Sanderson Forensics SQLite Forensic Browser</strong>, or custom Python B-tree/freelist carvers) scan freelist pages and unallocated byte slack inside table pages to reconstruct deleted URL records—with caveats that partial overwrites can leave orphan URLs missing their exact timestamp or visit row.</li>
</ul>`,
    examTip: "Explain both mechanisms clearly: WAL keeps sequential pre-checkpoint frames (must copy -wal/-shm together!), while freelist pages & B-tree cell slack keep deleted payloads until overwritten or VACUUMed."
  },
  {
    id: "u8-q53",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q53",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe how to extract e-mail evidence from a Thunderbird or Outlook profile using a forensic tool.",
    solutionHtml: `<p>Desktop e-mail clients store complete local mailboxes inside specific profile directories that can be preserved and parsed forensically:</p>
<h4>1. Locate &amp; Preserve the Mail Store</h4>
<ul>
  <li><strong>Mozilla Thunderbird:</strong> <code>C:\Users\&lt;user&gt;\AppData\Roaming\Thunderbird\Profiles\&lt;profile&gt;\Mail\</code> or <code>ImapMail\</code> — messages are stored in plain-text <strong>MBOX</strong> concatenation files (e.g., <code>Inbox</code>, <code>Sent</code>, with <code>.msf</code> index files).</li>
  <li><strong>Microsoft Outlook:</strong> <code>C:\Users\&lt;user&gt;\Documents\Outlook Files\*.pst</code> (local/archive store) or <code>C:\Users\&lt;user&gt;\AppData\Local\Microsoft\Outlook\*.ost</code> (Exchange/IMAP offline cache).</li>
  <li>Export the profile files from the read-only forensic image and compute <strong>SHA-256</strong> hashes immediately.</li>
</ul>
<h4>2. Forensic Extraction &amp; Parsing</h4>
<ul>
  <li><strong>Using Open-Source Tools:</strong> Run <code>readpst</code> (from <code>libpst</code>) or <code>pffexport</code> (from <code>libpff</code>) on a working copy of a <code>.pst</code>/<code>.ost</code> to convert folders and messages into individual RFC 5322 <strong><code>.eml</code></strong> files with intact raw headers and decoded MIME attachments; or load the profile/MBOX directly into <strong>Autopsy</strong> (Email Parser ingest module).</li>
  <li><strong>Using Commercial Suites:</strong> Load the PST/OST/MBOX into <strong>Magnet AXIOM</strong>, <strong>MailXaminer</strong>, or <strong>FTK</strong>, which automatically parse messages, extract deleted/unreferenced blocks, decode Base64 attachments, and index full headers.</li>
</ul>
<h4>3. Verify &amp; Analyse</h4>
<p>Hash extracted <code>.eml</code> files and attachments (for threat-intel lookups), trace <code>Received:</code> headers bottom-up in UTC, and check uncompacted MBOX <code>X-Mozilla-Status</code> flags or PST unallocated blocks for deleted messages.</p>`,
    examTip: "Give exact Windows profile paths for both Thunderbird (MBOX) and Outlook (PST/OST), name specific tools (readpst/pffexport/Autopsy/AXIOM), and mention exporting to .eml + hashing."
  },
  {
    id: "u8-q54",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q54",
    marks: 5,
    type: "Case-based",
    co: "CO3",
    source: "expert",
    question: "A user says, “I used incognito mode, so nothing was recorded.” Analyse which artefacts may still exist on the device and the network.",
    solutionHtml: `<p>Incognito / Private Browsing only prevents the browser from committing normal session history, cookies, and disk cache to the profile database after the private window closes—it does <strong>not</strong> make activity invisible to the operating system or the network.</p>
<h4>1. Artefacts That May Still Exist on the Device</h4>
<ul>
  <li><strong>Volatile Memory (RAM), <code>pagefile.sys</code> &amp; <code>hiberfil.sys</code>:</strong> Rendered URLs, page content, webmail fragments, and session data remain in RAM (and swapped/hibernated pages) until overwritten.</li>
  <li><strong>OS DNS Cache &amp; Network Usage (SRUM):</strong> Windows DNS client cache (live <code>ipconfig /displaydns</code> or memory), plus <code>SRUDB.dat</code> (System Resource Usage Monitor) tracking bytes sent/received per browser process and user.</li>
  <li><strong>Downloaded Files &amp; Bookmarks:</strong> Any file explicitly downloaded during Incognito <strong>remains on disk</strong> (with its NTFS <code>Zone.Identifier</code> ADS containing <code>HostUrl</code>/<code>ReferrerUrl</code>), and bookmarks created in Incognito are saved permanently!</li>
  <li><strong>System &amp; Execution Artefacts:</strong> <code>Prefetch</code> / Event Logs / LNK files / Jump Lists (if downloaded files were opened) and browser extension storage.</li>
</ul>
<h4>2. Artefacts Outside the Device (Network &amp; Third Parties)</h4>
<ul>
  <li><strong>Local &amp; Enterprise Network Logs:</strong> Home/office router logs, enterprise firewall, web proxy, TLS SNI inspection, DHCP leases, and internal DNS server logs (showing exact domains queried and timestamps).</li>
  <li><strong>ISP &amp; Destination Server Logs:</strong> ISP NAT/flow records and remote web/cloud server access logs (IP address, User-Agent, authenticated account actions).</li>
</ul>`,
    examTip: "Split cleanly into On-Device traces (RAM/pagefile, DNS cache, SRUM, downloaded files + Zone.Identifier, Bookmarks) and Network traces (Router/Firewall/Proxy/DNS/ISP/Remote Server)."
  },
  {
    id: "u8-q55",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q55",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Compare investigating webmail (Gmail, Yahoo Mail, Outlook.com) with investigating a desktop e-mail client.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Dimension</th><th>Webmail (Gmail, Yahoo Mail, Outlook.com)</th><th>Desktop E-mail Client (Outlook, Thunderbird)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Primary Evidence Location</strong></td><td>Master mailbox &amp; raw logs reside on the <strong>cloud service provider's servers</strong>; the local PC only holds fragmented browser cache, history, cookies, downloaded attachments, and RAM.</td><td>Full mailbox database resides <strong>locally on disk</strong> (<code>.pst</code>, <code>.ost</code>, MBOX, EML) inside the user's Windows/macOS profile.</td></tr>
    <tr><td><strong>Acquisition Method</strong></td><td>Lawful consent / OAuth export (e.g., Google Takeout / Microsoft eDiscovery) or legal process (warrant/subpoena/MLAT) to the provider, plus browser/RAM acquisition locally.</td><td>Write-blocked physical/logical imaging of the local drive and parsing the PST/OST/MBOX store directly.</td></tr>
    <tr><td><strong>Header &amp; IP Visibility</strong></td><td>Webmail often strips or masks the sender's client IP (replacing it with provider web-frontend headers unless provider login/IP audit logs are obtained).</td><td>Desktop SMTP submissions may preserve client IP/hostname or <code>X-Mailer</code>/<code>User-Agent</code> headers inside locally stored Sent items.</td></tr>
    <tr><td><strong>Deleted Mail Recovery</strong></td><td>Relies on Trash/Bin, provider retention/litigation hold, or fragmented HTML/JSON inside browser cache/RAM.</td><td>Supports direct recovery from uncompacted MBOX (<code>X-Mozilla-Status</code>), unallocated PST blocks, and Volume Shadow Copies.</td></tr>
    <tr><td><strong>Jurisdictional Friction</strong></td><td><strong>High</strong> (provider servers often located abroad).</td><td><strong>Low</strong> (evidence is physically on the seized device).</td></tr>
  </tbody>
</table>`,
    examTip: "Compare across all 5 dimensions: evidence location, acquisition/legal friction, client IP header behavior, deleted recovery, and offline availability."
  },
  {
    id: "u8-q56",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q56",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Analyse how a user’s social media activity can be reconstructed from browser artefacts after the account is deleted.",
    solutionHtml: `<p>Even if a suspect deletes a social media account (or server-side retention expires), the local browser leaves extensive forensic footprints that allow partial or substantial activity reconstruction:</p>
<ul>
  <li><strong>Browser History &amp; Query Parameters:</strong> <code>History</code> URLs frequently contain user handles, profile IDs, post IDs (whose Snowflake IDs decode to exact UTC creation times!), group/chat URLs, and <code>keyword_search_terms</code> showing profiles/topics searched.</li>
  <li><strong>Web Cache &amp; Media Fragments:</strong> <code>Cache_Data</code> / <code>cache2</code> often retains copies of profile pictures, uploaded/viewed images, JSON API responses (messages, feeds, friend lists), and HTML pages actually displayed on screen.</li>
  <li><strong>Cookies &amp; Local/Session Storage (LevelDB / IndexedDB):</strong> Stores persistent user IDs, login timestamps, notification state, and cached message drafts/threads used by progressive web apps.</li>
  <li><strong>Autofill, Bookmarks &amp; Saved Credentials:</strong> <code>Web Data</code> and <code>Login Data</code> retain usernames, e-mail addresses, and phone numbers used to register/log in; <code>Bookmarks</code> preserves saved profile/post URLs.</li>
  <li><strong>Downloads, RAM &amp; Deleted SQLite Recovery:</strong> Downloaded media carries <code>Zone.Identifier</code> CDN URLs; <code>History-wal</code>, SQLite free pages, and <code>pagefile.sys</code>/RAM often recover deleted social media sessions.</li>
</ul>`,
    examTip: "Explain 5 concrete browser artifact sources (URLs/post IDs, Cache JSON/images, Cookies/IndexedDB, Login Data/Autofill, Downloads/WAL/RAM) that survive remote account deletion."
  },
  {
    id: "u8-q57",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q57",
    marks: 10,
    type: "Case-based",
    co: "CO3",
    source: "expert",
    question: "A phishing e-mail led a user to download malware. Analyse how you would correlate the e-mail header, browser history and download artefacts to build the sequence of events.",
    solutionHtml: `<p>Reconstructing a phishing-to-malware compromise requires preserving all artifacts intact, normalizing every clock to <strong>UTC</strong>, and linking identifiers across three evidence domains:</p>
<h4>Step 1: E-mail Evidence &amp; Header Extraction (T<sub>0</sub> — Delivery)</h4>
<ul>
  <li>Export the suspicious message as raw <code>.eml</code>/<code>.msg</code> and hash it (SHA-256).</li>
  <li>Read <code>Received:</code> headers bottom-up in UTC to find delivery time to the recipient's server, originating IP, and authentication failures (SPF/DKIM/DMARC).</li>
  <li>Extract the phishing link (e.g., <code>hxxps://invoice-portal[.]example/doc</code>) from the MIME body without clicking it, noting any tracking/unique URL parameters.</li>
</ul>
<h4>Step 2: Browser History &amp; Navigation Correlation (T<sub>1</sub> — Click &amp; Redirect)</h4>
<ul>
  <li>Extract <code>History</code> (+ <code>History-wal</code>) and convert WebKit/PRTime stamps to UTC.</li>
  <li>Locate the exact phishing URL from Step 1 in <code>urls</code>/<code>visits</code>. Check <code>transition</code> type (e.g., <code>LINK</code>) and <code>from_visit</code> chains to confirm the user clicked from webmail (or link clicked in Outlook launching the default browser) and followed redirects to the payload host.</li>
  <li>Inspect browser cache for the spoofed credential-harvesting or lure page rendered at that timestamp.</li>
</ul>
<h4>Step 3: Download &amp; Disk Execution Artefacts (T<sub>2</sub>–T<sub>3</sub> — Payload Drop &amp; Run)</h4>
<ul>
  <li><strong>Browser <code>downloads</code> + <code>downloads_url_chains</code>:</strong> Match <code>tab_url</code> / <code>referrer</code> to the phishing redirect URL, recording <code>start_time</code>, <code>end_time</code>, <code>target_path</code> (e.g., <code>C:\Users\...\Downloads\invoice.zip</code>), and <code>danger_type</code>.</li>
  <li><strong>NTFS <code>Zone.Identifier</code> ADS:</strong> Confirm <code>ZoneId=3</code>, <code>ReferrerUrl</code>, and <code>HostUrl</code> directly on the saved file on disk.</li>
  <li><strong>Post-Download Execution (Windows):</strong> Correlate with <code>$MFT</code>/<code>$UsnJrnl</code> creation time, LNK/Jump List (if extracted/opened), <code>Prefetch</code>/Event <code>4688</code> execution timestamp, and firewall/DNS logs for C2 callbacks.</li>
</ul>
<h4>Step 4: Unified UTC Sequence Table</h4>
<table>
  <thead>
    <tr><th>Normalized UTC Time</th><th>Source Artefact</th><th>Correlated Event</th></tr>
  </thead>
  <tbody>
    <tr><td><code>T<sub>0</sub></code></td><td>E-mail <code>Received:</code> header</td><td>Phishing e-mail delivered with lure URL</td></tr>
    <tr><td><code>T<sub>1</sub></code></td><td>Browser <code>History</code> (<code>visits</code>)</td><td>User clicked lure URL &rarr; redirected to staging domain</td></tr>
    <tr><td><code>T<sub>2</sub></code></td><td><code>downloads</code> + <code>Zone.Identifier</code></td><td>Malicious payload written to <code>Downloads\</code></td></tr>
    <tr><td><code>T<sub>3</sub></code></td><td><code>Prefetch</code> / Event <code>4688</code> / NetFlow</td><td>Payload executed &rarr; C2 beacon initiated</td></tr>
  </tbody>
</table>`,
    examTip: "Show the exact linking keys across domains (URL in email -> visits.from_visit -> downloads_url_chains -> Zone.Identifier HostUrl -> Prefetch/4688) and include a unified UTC timeline table."
  },
  {
    id: "u8-q58",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q58",
    marks: 10,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Evaluate Hindsight, BrowsingHistoryView, Autopsy and Magnet AXIOM for browser forensics in terms of coverage, accuracy and court acceptance.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Tool</th><th>Coverage</th><th>Accuracy</th><th>Court Acceptance</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Hindsight</strong> (Open-source, Chromium specialist)</td><td><strong>Deep for Chrome/Edge/Brave:</strong> parses History, WAL, Cache, Cookies, Bookmarks, Local Storage, Preferences, Extensions, Sessions, and SQLite recovery. Does <em>not</em> cover Firefox or Safari.</td><td><strong>Very high</strong> for Chromium internals; explicitly flags decoded transitions, sync sources, and deleted/WAL artifacts without oversimplifying.</td><td>Well respected in technical investigations when documented with version, hashes, and verification against raw SQLite queries.</td></tr>
    <tr><td><strong>BrowsingHistoryView</strong> (NirSoft, Freeware)</td><td><strong>Broad multi-browser summary:</strong> reads Chrome, Edge, Firefox, IE/Safari history URLs and visit times quickly, but skips deep cache, extensions, Local Storage, and advanced SQLite carving.</td><td>Good for rapid triage; closed-source utility that can occasionally flatten subtle SQLite transition/WAL nuances if used alone.</td><td>Useful as a quick triage lead, but courts/opposing experts prefer verification with raw SQLite or validated forensic suites.</td></tr>
    <tr><td><strong>Autopsy</strong> (Open-source Forensic Suite)</td><td><strong>Full-disk + multi-browser:</strong> parses Chrome, Firefox, Edge, IE alongside file system, Registry, e-mail, and keyword search inside one case file.</td><td>Good baseline accuracy via open-source ingest modules, though newer browser schema changes sometimes lag behind dedicated parsers like Hindsight.</td><td><strong>Strong court acceptance</strong> due to open-source auditability, built-in hashing, NIST/community validation, and standardized reporting.</td></tr>
    <tr><td><strong>Magnet AXIOM</strong> (Commercial Suite)</td><td><strong>Broadest cross-platform coverage:</strong> Windows/macOS/mobile browsers, cloud sync artifacts, deleted SQLite carving, WAL, cache, extensions, and e-mail/chat correlation.</td><td><strong>Very high</strong> (regularly updated for newest browser schemas, automated timestamp decoding, Artifact-First carving).</td><td><strong>Gold-standard courtroom pedigree</strong>; widely recognized by law enforcement, courts, and NIST CFTT-style validation workflows.</td></tr>
  </tbody>
</table>
<h4>Practical Recommendation</h4>
<p>Use <strong>Magnet AXIOM</strong> (or <strong>Autopsy</strong> in zero-budget labs) as the primary case platform, use <strong>Hindsight</strong> for deep Chromium validation/WAL inspection, and cross-verify critical timestamps directly with <strong>DB Browser for SQLite</strong> on a read-only copy.</p>`,
    examTip: "Evaluate every tool explicitly across all 3 required dimensions (Coverage, Accuracy, Court Acceptance) and finish with a brief cross-tool verification recommendation."
  },
  {
    id: "u8-q59",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q59",
    marks: 10,
    type: "Theory",
    co: "CO1",
    source: "expert",
    question: "Evaluate the legal and privacy issues in obtaining webmail content from a service provider.",
    solutionHtml: `<p>Unlike imaging a seized laptop, acquiring webmail content directly from a cloud provider (Google, Microsoft, Yahoo) involves third-party custodianship, user privacy rights, and cross-border legal authority:</p>
<h4>1. Legal Authorization &amp; Due Process</h4>
<ul>
  <li><strong>Lawful Authority Required:</strong> Unauthorized access—even using a recovered password without valid consent or court order—can render evidence inadmissible or constitute an offence (e.g., IT Act Section 43/66 in India). Collection requires <strong>documented informed consent</strong> (for corporate/victim accounts), a valid <strong>warrant/court order</strong> (e.g., BNSS Section 94 / IT Act Section 69), or enterprise admin authority over company-owned domains.</li>
  <li><strong>Preservation First:</strong> Providers only retain deleted mail and login IP logs briefly; investigators issue formal <strong>preservation requests</strong> before formal disclosure orders arrive.</li>
</ul>
<h4>2. Cross-Border Jurisdiction &amp; MLAT Delays</h4>
<ul>
  <li>Major webmail servers frequently reside outside the investigating country. Compelling content from foreign providers often requires lengthy <strong>MLAT (Mutual Legal Assistance Treaty)</strong> requests or bilateral mechanisms (e.g., US CLOUD Act agreements), risking delays or refusal if the offence lacks dual criminality.</li>
</ul>
<h4>3. Privacy, Proportionality &amp; Data Minimization</h4>
<ul>
  <li><strong>Over-Collection Risk:</strong> A webmail inbox holds years of personal, medical, financial, and privileged (attorney-client/spousal) communications unrelated to the investigation.</li>
  <li><strong>Safeguards:</strong> Narrow requests by <strong>date range, keywords, or specific threads</strong>; comply with data-protection laws (India's DPDP Act, GDPR); segregate privileged material via taint teams; and minimize retention/disclosure of third-party PII.</li>
</ul>
<h4>4. Authentication &amp; Admissibility</h4>
<p>Provider exports (e.g., Google Takeout / Vault / MBOX + provider production logs) must be hashed immediately upon receipt and accompanied by provider/custodian certification (such as <strong>Section 63 BSA 2023</strong> in India) to prove authenticity in court.</p>`,
    examTip: "Cover all 4 pillars: Lawful Authority (consent/warrant vs illegal access), Cross-Border Jurisdiction/MLAT, Proportionality/Privacy (date/keyword scoping & privileged mail), and Admissibility (hashing + BSA Sec 63)."
  },
  {
    id: "u8-q60",
    unit: 8,
    unitLabel: "Unit VIII",
    qNum: "Q60",
    marks: 10,
    type: "Design",
    co: "CO4",
    source: "expert",
    question: "Create a reporting template for web browser and e-mail forensic findings, with the sections and the evidence each must cite.",
    solutionHtml: `<p>A court-ready browser and e-mail forensic report template must keep factual observations strictly separated from interpretation and cite exact verifiable sources for every claim:</p>
<table>
  <thead>
    <tr><th>#</th><th>Report Section</th><th>Required Content &amp; Specific Evidence Citations</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1</strong></td><td><strong>Title Page &amp; Case Metadata</strong></td><td>Case ID, lab reference, examiner name/credentials, authorizing agency, examination dates, and report version.</td></tr>
    <tr><td><strong>2</strong></td><td><strong>Executive Summary</strong></td><td>Plain-language answer to the investigative questions for non-technical readers (no unexplained jargon).</td></tr>
    <tr><td><strong>3</strong></td><td><strong>Scope, Authority &amp; Evidence Inventory</strong></td><td>Warrant/consent reference; seized item serials; <strong>acquisition &amp; verification hashes (MD5/SHA-256)</strong>; chain-of-custody summary.</td></tr>
    <tr><td><strong>4</strong></td><td><strong>Tools, Profile Paths &amp; Methodology</strong></td><td>Exact tool versions (e.g., Hindsight vX, AXIOM vY, readpst); target OS account SID; <strong>exact browser profile paths / PST/MBOX paths</strong>; hash of each extracted SQLite DB/EML; sync status; timestamp conversion formulas used.</td></tr>
    <tr><td><strong>5</strong></td><td><strong>Browser Forensic Findings</strong></td><td>Factual findings in <strong>UTC (with local time)</strong> citing exact table/file sources: <code>History</code> (<code>urls</code>, <code>visits</code>, <code>transition</code>), <code>downloads</code> + <code>Zone.Identifier</code> ADS, <code>Cookies</code>, <code>Bookmarks</code>, <code>Web Data</code>, and WAL/freelist recoveries.</td></tr>
    <tr><td><strong>6</strong></td><td><strong>E-mail Forensic Findings</strong></td><td>Authentication summary (<code>Authentication-Results</code>: SPF, DKIM, DMARC verdicts); <strong>hop-by-hop <code>Received:</code> trace table in UTC</strong> identifying originating public IP; body/lure URLs; attachment filenames &amp; SHA-256 hashes.</td></tr>
    <tr><td><strong>7</strong></td><td><strong>Correlated Timeline &amp; Conclusions</strong></td><td>Unified UTC timeline linking e-mail &rarr; browser &rarr; disk; cautious conclusions explicitly noting <strong>limitations</strong> (shared workstation, browser sync, incognito gaps, clock skew, account vs. human attribution).</td></tr>
    <tr><td><strong>8</strong></td><td><strong>Appendices &amp; Legal Certificate</strong></td><td>Full raw e-mail headers, SQL queries run, hash manifest, glossary of technical terms, peer-review sign-off, and statutory certificate (e.g., <strong>BSA 2023 Sec 63</strong>).</td></tr>
  </tbody>
</table>`,
    examTip: "Include all 8 structured sections AND explicitly list the exact artifact citations inside Sections 4, 5, and 6 (profile paths, DB hashes, SQLite tables, Received headers, attachment hashes, limitations)."
  }
);
