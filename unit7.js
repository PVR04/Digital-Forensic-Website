window.DF_DATA = window.DF_DATA || { questions: [] };
window.DF_DATA.questions.push(
  {
    id: "u7-q21",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q21",
    marks: 2,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Name the main Windows registry hives and give the file location of each.",
    solutionHtml: `<p>The five core persistent Windows Registry hive files are:</p>
<table>
  <thead>
    <tr><th>Registry Hive</th><th>Backing File Location on Disk</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>SAM</strong></td><td><code>C:\Windows\System32\config\SAM</code></td></tr>
    <tr><td><strong>SECURITY</strong></td><td><code>C:\Windows\System32\config\SECURITY</code></td></tr>
    <tr><td><strong>SOFTWARE</strong></td><td><code>C:\Windows\System32\config\SOFTWARE</code></td></tr>
    <tr><td><strong>SYSTEM</strong></td><td><code>C:\Windows\System32\config\SYSTEM</code></td></tr>
    <tr><td><strong>NTUSER.DAT</strong> (per-user HKCU)</td><td><code>C:\Users\&lt;username&gt;\NTUSER.DAT</code></td></tr>
  </tbody>
</table>
<p><em>(Note: <code>UsrClass.dat</code> at <code>C:\Users\&lt;username&gt;\AppData\Local\Microsoft\Windows\UsrClass.dat</code> stores per-user ShellBags and COM registrations.)</em></p>`,
    examTip: "Write exact full paths (C:\\Windows\\System32\\config\\... and C:\\Users\\<user>\\NTUSER.DAT); naming UsrClass.dat as a bonus guarantees full 2 marks."
  },
  {
    id: "u7-q22",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q22",
    marks: 2,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "What is a Prefetch file, and where is it stored?",
    solutionHtml: `<p>A <strong>Windows Prefetch file</strong> (<code>&lt;PROGRAM&gt;.EXE-&lt;8-HEX-HASH&gt;.pf</code>) is a performance-optimization artifact created by Windows to preload code and data pages when an application launches. Forensically, it provides strong <strong>evidence of program execution</strong>—recording the executable name, run count, up to the last <strong>8 execution timestamps</strong> (Windows 8+), and files/directories referenced during the first ~10 seconds of startup.</p>
<p><strong>Storage Location:</strong> <code>C:\Windows\Prefetch\</code> (typically stores up to 1,024 files on Windows 10/11).</p>`,
    examTip: "Include the exact folder (C:\\Windows\\Prefetch\\), naming format (PROGRAM.EXE-XXXXXXXX.pf), run count, and 'up to 8 last-run timestamps'."
  },
  {
    id: "u7-q23",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q23",
    marks: 2,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "List four Windows Security event IDs that are relevant to logon and privilege investigations.",
    solutionHtml: `<p>Four essential Windows Security log (<code>Security.evtx</code>) Event IDs:</p>
<ul>
  <li><strong>4624:</strong> Successful account logon (records account name, logon type, and source IP).</li>
  <li><strong>4625:</strong> Failed account logon attempt (key for brute-force / password-spraying detection).</li>
  <li><strong>4648:</strong> Logon attempted using explicit credentials (e.g., <code>runas</code> or lateral movement).</li>
  <li><strong>4672:</strong> Special privileges assigned to a new logon (identifies Administrator / elevated sessions).</li>
</ul>
<p><em>(Other valid IDs: <strong>4634 / 4647</strong> Logoff, <strong>4720</strong> User account created, <strong>4732</strong> Member added to local security-enabled group.)</em></p>`,
    examTip: "List the numeric ID AND what it records (e.g., 4624 = Successful logon, 4625 = Failed logon, 4648 = Explicit credentials, 4672 = Special/Admin privileges assigned)."
  },
  {
    id: "u7-q24",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q24",
    marks: 5,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Explain the differences between FAT32 and NTFS from a forensic point of view (MFT, journaling, alternate data streams, timestamps).",
    solutionHtml: `<table>
  <thead>
    <tr><th>Forensic Dimension</th><th>FAT32</th><th>NTFS</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Metadata Structure (MFT vs Directory Entry)</strong></td><td>No MFT; uses simple <strong>32-byte directory entries</strong> plus a File Allocation Table (FAT) cluster chain.</td><td>Uses the <strong>Master File Table (<code>$MFT</code>)</strong>—one <strong>1,024-byte record</strong> per file/folder storing rich attributes; small files can reside directly inside the MFT record (resident data).</td></tr>
    <tr><td><strong>Journaling</strong></td><td><strong>None.</strong> No transaction or change log exists on disk.</td><td>Maintains <strong><code>$LogFile</code></strong> (metadata transaction journal) and <strong><code>$UsnJrnl</code></strong> (Update Sequence Number change journal recording file creations, renames, and deletions).</td></tr>
    <tr><td><strong>Alternate Data Streams (ADS)</strong></td><td><strong>Not supported.</strong> Only one data stream per file.</td><td><strong>Supported</strong> (multiple <code>$DATA</code> attributes); attackers can hide payloads or Windows writes <code>Zone.Identifier</code> download origin metadata.</td></tr>
    <tr><td><strong>Timestamps</strong></td><td>Stored in <strong>local time</strong>; 2-second precision for Modified, date-only for Accessed; no MFT-Changed timestamp.</td><td>Stored in <strong>UTC</strong> with <strong>100-nanosecond precision</strong>; maintains two sets of 4 MACB timestamps (<code>$STANDARD_INFORMATION</code> and kernel-protected <code>$FILE_NAME</code>).</td></tr>
    <tr><td><strong>Deleted File Recovery</strong></td><td>First byte of filename set to <code>0xE5</code> and FAT chain zeroed (harder if fragmented).</td><td>MFT record marked unallocated and <code>$Bitmap</code> freed, while data runs often remain intact until overwritten.</td></tr>
  </tbody>
</table>`,
    examTip: "Address all four prompt keywords explicitly—MFT, journaling ($LogFile/$UsnJrnl), ADS, and timestamps (local 2s vs UTC 100ns + $SI/$FN)."
  },
  {
    id: "u7-q25",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q25",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain Jump Lists and LNK files and what each reveals about user activity.",
    solutionHtml: `<h4>1. LNK (Windows Shortcut) Files</h4>
<ul>
  <li><strong>Location:</strong> Automatically created when a user opens a local, network, or removable-drive file at <code>%APPDATA%\Microsoft\Windows\Recent\</code> (plus Desktop/Start Menu shortcuts).</li>
  <li><strong>What They Reveal:</strong> Target file's full original path, <strong>MACB timestamps of the target</strong> at creation/last access, file size, <strong>volume serial number &amp; drive type</strong> (Fixed vs Removable USB vs Network share), and NetBIOS machine name/MAC address (in TrackerDataBlock).</li>
  <li><strong>Forensic Value:</strong> Persists even after the target file is deleted or the USB drive is disconnected.</li>
</ul>
<h4>2. Jump Lists</h4>
<ul>
  <li><strong>Location:</strong> Stored per application by AppID in:<br>
  <code>%APPDATA%\Microsoft\Windows\Recent\AutomaticDestinations\*.automaticDestinations-ms</code> (OLE/Compound file containing embedded LNK streams + <code>DestList</code>)<br>
  <code>%APPDATA%\Microsoft\Windows\Recent\CustomDestinations\*.customDestinations-ms</code></li>
  <li><strong>What They Reveal:</strong> Maps <strong>which specific application</strong> (via AppID, e.g., Word, VLC, Explorer) opened which files, along with <strong>access count</strong>, pinned status, and first/last interaction timestamps.</li>
  <li><strong>Tooling:</strong> Parsed using <strong>LECmd</strong> (for LNK) and <strong>JLECmd</strong> (for Jump Lists).</li>
</ul>`,
    examTip: "Give the exact %APPDATA% paths, explain that LNK holds volume serial/drive type and Jump Lists map AppID -> application + run/access counts, and name LECmd / JLECmd."
  },
  {
    id: "u7-q26",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q26",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Explain ShellBags and why they remain useful after a folder has been deleted.",
    solutionHtml: `<p><strong>ShellBags</strong> are Windows Registry keys used by File Explorer to remember per-folder display preferences (window size, icon view, sort order, column layout) whenever a user interactively opens or browses a directory.</p>
<h4>Registry Locations</h4>
<ul>
  <li><code>UsrClass.dat\Local Settings\Software\Microsoft\Windows\Shell\BagMRU</code> &amp; <code>Bags</code> (primary source on Windows 7–11)</li>
  <li><code>NTUSER.DAT\Software\Microsoft\Windows\Shell\BagMRU</code> &amp; <code>Bags</code> (network/legacy folders)</li>
</ul>
<h4>Why They Remain Useful After Folder Deletion</h4>
<ul>
  <li><strong>No Automatic Cleanup:</strong> Deleting a folder from disk, emptying the Recycle Bin, or unplugging a USB drive/network share does <strong>not</strong> remove its <code>BagMRU</code> Registry entries.</li>
  <li><strong>Proof of Human Interaction:</strong> Unlike automated indexing, ShellBags confirm a user actually navigated into that specific folder path (including folders inside ZIP archives, mapped network shares, or external drives like <code>E:\Confidential\Salary_2025</code>).</li>
  <li><strong>Historical Metadata:</strong> Retains folder hierarchy, embedded timestamps (first/last interacted), and can be parsed cleanly with <strong>SBECmd</strong> or <strong>ShellBags Explorer</strong>.</li>
</ul>`,
    examTip: "Cite UsrClass.dat (BagMRU / Bags), state that Windows never purges deleted-folder view entries, and highlight proof of interactive folder browsing across deleted USB/ZIP/network paths."
  },
  {
    id: "u7-q27",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q27",
    marks: 5,
    type: "Theory",
    co: "CO2",
    source: "expert",
    question: "Explain the forensic purpose of the $MFT, $LogFile and $UsnJrnl.",
    solutionHtml: `<table>
  <thead>
    <tr><th>NTFS System File</th><th>Forensic Purpose &amp; What It Reveals</th></tr>
  </thead>
  <tbody>
    <tr><td><strong><code>$MFT</code></strong> (Master File Table, Record #0)</td><td>The central database of an NTFS volume containing a <strong>1,024-byte record</strong> for every file and directory. Reveals filenames, parent directories, resident data (small files), cluster data runs, deleted file records, and both <code>$STANDARD_INFORMATION</code> &amp; <code>$FILE_NAME</code> MACB timestamps (essential for spotting timestomping).</td></tr>
    <tr><td><strong><code>$LogFile</code></strong> (Transaction Journal, Record #2)</td><td>A circular, low-level NTFS metadata transaction log used for crash recovery. Captures fine-grained recent file-system operations (creations, renames, deletions, timestamp changes) over a short rolling window (typically hours to days), sometimes holding evidence of actions even after records are reused.</td></tr>
    <tr><td><strong><code>$UsnJrnl</code></strong> (Change Journal, <code>$Extend\$UsnJrnl:$J</code>)</td><td>A high-level <strong>Update Sequence Number</strong> journal recording every file/directory modification (e.g., <code>FILE_CREATE</code>, <code>FILE_DELETE</code>, <code>RENAME_OLD_NAME</code>, <code>RENAME_NEW_NAME</code>, <code>DATA_EXTEND</code>) with exact timestamps and reason flags—often spanning days or weeks to trace file deletions, renaming, or wiping tool runs.</td></tr>
  </tbody>
</table>`,
    examTip: "Contrast the three cleanly: $MFT = current/deleted volume inventory + dual timestamps; $LogFile = short-window low-level crash-recovery metadata log; $UsnJrnl:$J = longer-window user-mode change audit trail with reason flags."
  },
  {
    id: "u7-q28",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q28",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "A Windows FILETIME value is 134,180,145,250,000,000 (100-nanosecond intervals since 1601-01-01 UTC). Convert it to UTC and IST, using 11,644,473,600 seconds as the gap between the 1601 and 1970 epochs.",
    solutionHtml: `<div class="formula-box"><strong>Formula:</strong> Unix Seconds = (FILETIME / 10<sup>7</sup>) &minus; 11,644,473,600 &nbsp;|&nbsp; IST = UTC + 05:30</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert 100-ns ticks to seconds since 1601-01-01:</strong><br>
  <code>134,180,145,250,000,000 / 10,000,000 = <strong>13,418,014,525 seconds</strong></code></li>
  <li><strong>Subtract epoch gap (1601 &rarr; 1970):</strong><br>
  <code>13,418,014,525 &minus; 11,644,473,600 = <strong>1,773,540,925 Unix seconds</strong></code></li>
  <li><strong>Convert Unix seconds to UTC:</strong>
    <ul>
      <li>Days since 1970-01-01: <code>1,773,540,925 &divide; 86,400 = 20,527 days</code>, remainder <code>8,125 seconds</code>.</li>
      <li>Calendar date (20,527 days from 1970-01-01): 56 full years (1970–2025, including 14 leap years: 1972..2024) = <code>56 &times; 365 + 14 = 20,454 days</code> (reaches <code>2026-01-01</code>).</li>
      <li>Remaining days in 2026: <code>20,527 &minus; 20,454 = 73 days</code> &rarr; Jan (31) + Feb 2026 (28) = 59 &rarr; <code>73 &minus; 59 = 14</code> days after Feb 28 &rarr; <strong>2026-03-15</strong>.</li>
      <li>Time of day from <code>8,125 s</code>: <code>8,125 = 2 &times; 3,600 + 15 &times; 60 + 25</code> &rarr; <strong>02:15:25 UTC</strong>.</li>
    </ul>
  </li>
  <li><strong>Convert UTC to IST (+05:30):</strong><br>
  <code>2026-03-15 02:15:25 + 05:30 = <strong>2026-03-15 07:45:25 IST</strong></code></li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> UTC = <strong>2026-03-15 02:15:25 UTC</strong> &nbsp;|&nbsp; IST = <strong>2026-03-15 07:45:25 IST</strong> (Unix: 1,773,540,925).</div>`,
    examTip: "Show the division by 10^7, subtraction of 11,644,473,600, day-and-seconds breakdown (20,527 days + 8,125 s), and +05:30 conversion to IST."
  },
  {
    id: "u7-q29",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q29",
    marks: 5,
    type: "Numerical",
    co: "CO4",
    source: "expert",
    question: "Event 4624 (logon) is recorded at 2026-03-15 00:05:30 IST and event 4634 (logoff) for the same session at 2026-03-14 19:20:00 UTC. Normalise both to UTC and calculate the session length.",
    solutionHtml: `<div class="formula-box"><strong>Convention:</strong> IST = UTC + 05:30 &rArr; UTC = IST &minus; 05:30</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Normalise Event 4624 (Logon) to UTC:</strong><br>
  <code>2026-03-15 00:05:30 IST &minus; 05:30</code><br>
  Subtracting 5 h 30 m crosses midnight back into March 14:<br>
  <code>24:05:30 &minus; 05:30 = <strong>2026-03-14 18:35:30 UTC</strong></code></li>
  <li><strong>Event 4634 (Logoff) in UTC:</strong><br>
  Already in UTC: <code><strong>2026-03-14 19:20:00 UTC</strong></code></li>
  <li><strong>Calculate Session Length:</strong><br>
  From <code>18:35:30</code> to <code>19:00:00</code> = <code>24 minutes 30 seconds</code><br>
  From <code>19:00:00</code> to <code>19:20:00</code> = <code>20 minutes 00 seconds</code><br>
  Total = <code><strong>44 minutes 30 seconds</strong></code> (<code>2,670 seconds</code>).</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Logon = <strong>2026-03-14 18:35:30 UTC</strong>; Logoff = <strong>2026-03-14 19:20:00 UTC</strong>; Session length = <strong>44 minutes 30 seconds</strong> (00:44:30).</div>`,
    examTip: "Watch the midnight boundary when subtracting 05:30 from 00:05:30 on 15 March—it rolls back to 14 March 18:35:30 UTC! Note how raw comparison without UTC normalization wrongly makes logoff look earlier than logon."
  },
  {
    id: "u7-q30",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q30",
    marks: 5,
    type: "Numerical",
    co: "CO2",
    source: "expert",
    question: "A $I file in $Recycle.Bin stores the original file size as 0x1E8480 bytes. Convert this to bytes and MiB, and explain the roles of the $I and $R files.",
    solutionHtml: `<div class="formula-box"><strong>Convention:</strong> 1 MiB = 2<sup>20</sup> = 1,048,576 bytes</div>
<h4>Step-by-Step Calculation</h4>
<ol>
  <li><strong>Convert <code>0x1E8480</code> to decimal bytes:</strong><br>
  <code>(1 &times; 16<sup>5</sup>) + (14 &times; 16<sup>4</sup>) + (8 &times; 16<sup>3</sup>) + (4 &times; 16<sup>2</sup>) + (8 &times; 16<sup>1</sup>) + (0 &times; 16<sup>0</sup>)</code><br>
  <code>= 1,048,576 + 917,504 + 32,768 + 1,024 + 128 = <strong>2,000,000 bytes</strong></code></li>
  <li><strong>Convert to MiB:</strong><br>
  <code>2,000,000 / 1,048,576 &approx; <strong>1.9073 MiB</strong></code> (exact: 1.907349 MiB; note this equals 2.0 decimal MB).</li>
</ol>
<div class="answer-highlight"><strong>Final Answer:</strong> Original file size = <strong>2,000,000 bytes &approx; 1.9073 MiB</strong>.</div>
<h4>Roles of <code>$I</code> and <code>$R</code> Files in <code>$Recycle.Bin\&lt;SID&gt;\</code></h4>
<ul>
  <li><strong><code>$I&lt;random6&gt;.&lt;ext&gt;</code> (Index / Metadata File):</strong> Stores the Recycle Bin header version (v1 on Vista/7, v2 on Win10/11), the <strong>original file size</strong> (64-bit integer), the <strong>deletion timestamp</strong> (Windows FILETIME UTC), and the <strong>original full file path</strong>.</li>
  <li><strong><code>$R&lt;random6&gt;.&lt;ext&gt;</code> (Content / Data File):</strong> Holds the <strong>actual deleted file content</strong> renamed with the matching 6-character random suffix so it can be restored or forensically recovered intact.</li>
</ul>`,
    examTip: "Show the hex-to-decimal place expansion (2,000,000 bytes), divide by 1,048,576 for MiB (1.9073 MiB), and clearly contrast $I (deletion metadata) vs $R (actual file payload)."
  },
  {
    id: "u7-q31",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q31",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Describe how to extract USB device history from the SYSTEM and NTUSER.DAT hives using Registry Explorer or RegRipper.",
    solutionHtml: `<p>Tracing USB storage usage requires correlating device hardware records (<code>SYSTEM</code> hive) with user-level folder/drive-letter activity (<code>NTUSER.DAT</code> and cross-hive keys):</p>
<h4>Step 1: Export Hives Safely &amp; Load</h4>
<ul>
  <li>Extract <code>C:\Windows\System32\config\SYSTEM</code>, <code>SOFTWARE</code>, and <code>C:\Users\&lt;user&gt;\NTUSER.DAT</code> (plus transaction logs <code>.LOG1</code>/<code>.LOG2</code>) from the forensic image.</li>
  <li>Open in <strong>Registry Explorer</strong> (GUI) or run <strong>RegRipper</strong> (<code>rip.exe -r SYSTEM -p usbstor</code> / <code>-a</code>).</li>
</ul>
<h4>Step 2: Key Artifacts in <code>SYSTEM</code></h4>
<ul>
  <li><code>ControlSet001\Enum\USBSTOR</code> — Vendor, Product, Version, and unique <strong>Serial Number</strong> of every USB mass-storage device connected (key timestamps indicate first/last write).</li>
  <li><code>ControlSet001\Enum\USB</code> — VID/PID hardware identifiers.</li>
  <li><code>MountedDevices</code> — Maps volume GUIDs and drive letters (e.g., <code>\DosDevices\E:</code>) to the device serial/parent ID.</li>
  <li><em>(Corroborate with <code>C:\Windows\inf\setupapi.dev.log</code> for exact first-install timestamp.)</em></li>
</ul>
<h4>Step 3: User Attribution in <code>NTUSER.DAT</code> (and <code>SOFTWARE</code>)</h4>
<ul>
  <li><code>NTUSER.DAT\Software\Microsoft\Windows\CurrentVersion\Explorer\MountPoints2</code> — Links the specific user account (SID) to the volume GUID mounted during their session.</li>
  <li><code>NTUSER.DAT\Software\Microsoft\Windows\CurrentVersion\Explorer\RecentDocs</code> &amp; <code>Shell\BagMRU</code> — Shows files/folders accessed by that user on the mapped USB drive.</li>
  <li><code>SOFTWARE\Microsoft\Windows Portable Devices\Devices</code> — Friendly drive name &amp; volume name.</li>
</ul>`,
    examTip: "Connect SYSTEM (USBSTOR serial + MountedDevices drive letter) to NTUSER.DAT (MountPoints2 proves WHICH user mounted that volume GUID) and name Registry Explorer / RegRipper."
  },
  {
    id: "u7-q32",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q32",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Using the $MFT timestamps of a file, explain how you would decide whether it was copied or moved onto a volume.",
    solutionHtml: `<p>Every NTFS file carries 8 MACB timestamps: four in <code>$STANDARD_INFORMATION</code> (<code>$SI</code>) and four in <code>$FILE_NAME</code> (<code>$FN</code>). Windows updates them differently during <strong>Copy</strong> vs. <strong>Move</strong> operations:</p>
<table>
  <thead>
    <tr><th>Operation</th><th>$SI Created (Born) vs. $SI Modified</th><th>Forensic Signature</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Copied onto Volume</strong> (or across volumes, e.g., USB &rarr; C:)</td><td><strong>$SI Created (B) becomes NEWER than $SI Modified (M)</strong> (often written as <code>Created &gt; Modified</code>).</td><td>Windows preserves the source file's original <em>Modified</em> time in <code>$SI</code>, while setting a brand-new <em>Created/Born</em> time (and new <code>$FN</code> times) at the moment the copy was written to the destination volume.</td></tr>
    <tr><td><strong>Moved within the Same Volume</strong> (e.g., <code>Downloads</code> &rarr; <code>Documents</code>)</td><td><strong>$SI Created (B) remains OLDER than or equal to $SI Modified (M)</strong>; only MFT Changed (C) and parent entry update.</td><td>Only the MFT directory pointer changes; the file retains its original <code>$SI</code> Created &amp; Modified timestamps, while <code>$SI</code> MFT-Changed (C) and <code>$FN</code> timestamps update to reflect the move/rename.</td></tr>
    <tr><td><strong>Moved across Different Volumes</strong></td><td>Behaves like a <strong>Copy + Delete</strong> on Windows!</td><td>Produces <strong><code>$SI Created &gt; $SI Modified</code></strong> on the destination volume, just like a copy.</td></tr>
  </tbody>
</table>
<p><strong>Summary Rule:</strong> On NTFS, seeing <strong><code>$SI Born (Created) &gt; $SI Modified</code></strong> is the classic forensic fingerprint that a file was <strong>copied (or moved across volumes)</strong> onto that volume after it was originally modified.</p>`,
    examTip: "Highlight the golden NTFS rule: '$SI Created > $SI Modified => Copied (or cross-volume move)', and contrast same-volume move (retains original $SI Created/Modified, updates $SI C / $FN)."
  },
  {
    id: "u7-q33",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q33",
    marks: 5,
    type: "Theory",
    co: "CO3",
    source: "expert",
    question: "Locate the Chrome and Edge history databases on a Windows 11 system and describe how you would extract the visited URLs.",
    solutionHtml: `<h4>1. Exact Windows 11 Profile Paths</h4>
<ul>
  <li><strong>Google Chrome:</strong><br>
  <code>C:\Users\&lt;username&gt;\AppData\Local\Google\Chrome\User Data\Default\History</code> (or <code>Profile 1\History</code>, etc.)</li>
  <li><strong>Microsoft Edge:</strong><br>
  <code>C:\Users\&lt;username&gt;\AppData\Local\Microsoft\Edge\User Data\Default\History</code></li>
</ul>
<p><em>(Always copy the accompanying <code>History-wal</code> and <code>History-journal</code> files alongside <code>History</code> so uncommitted WAL transactions are preserved.)</em></p>
<h4>2. Extraction Workflow (Read-Only Copy)</h4>
<ol>
  <li><strong>Preserve &amp; Hash:</strong> Copy <code>History</code> + <code>History-wal</code> to a working directory and compute SHA-256 hashes.</li>
  <li><strong>Query SQLite Tables:</strong> Open the working copy in <strong>DB Browser for SQLite</strong>, <code>sqlite3</code>, or <strong>Hindsight</strong>. Join the <code>urls</code> table (URL, title, visit_count) with the <code>visits</code> table (visit_time, transition type, visit_duration):
<pre>SELECT u.url, u.title,
       datetime(v.visit_time/1000000 - 11644473600, 'unixepoch') AS visit_utc,
       v.transition &amp; 0xFF AS core_transition,
       v.visit_duration/1000000.0 AS duration_sec
FROM visits v
JOIN urls u ON v.url = u.id
ORDER BY v.visit_time ASC;</pre>
  </li>
  <li><strong>Decode Timestamps &amp; Transitions:</strong> Convert WebKit timestamps (microseconds since <code>1601-01-01 UTC</code>) to UTC/IST and decode transition masks (e.g., <code>TYPED</code> vs <code>LINK</code>) to establish user intent.</li>
</ol>`,
    examTip: "Include BOTH exact Windows 11 paths (Chrome & Edge), mention copying History-wal, and write the JOIN query between urls and visits with WebKit time conversion."
  },
  {
    id: "u7-q34",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q34",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Analyse how timestomping is detected by comparing $STANDARD_INFORMATION and $FILE_NAME timestamps, with an example.",
    solutionHtml: `<p><strong>Timestomping</strong> is an anti-forensic technique that alters file MACB timestamps (using tools like Metasploit's <code>timestomp</code> or <code>SetFileTime</code> API) to backdate malware or suspicious files so they blend into legitimate OS binaries.</p>
<h4>Why Comparison Detects It</h4>
<ul>
  <li><strong><code>$STANDARD_INFORMATION ($SI)</code></strong> timestamps are stored in user-accessible attributes and can be modified freely by ordinary user-mode tools.</li>
  <li><strong><code>$FILE_NAME ($FN)</code></strong> timestamps are maintained strictly by the Windows NTFS kernel driver when a file is created, moved, or renamed—ordinary timestomping tools <strong>cannot modify <code>$FN</code></strong>.</li>
  <li><strong>Detection Indicators:</strong>
    <ol>
      <li><code>$SI Born (Created) &lt; $FN Born (Created)</code> (a file cannot legitimately be created on the volume before the kernel recorded its filename entry!).</li>
      <li>Zeroed sub-second precision in <code>$SI</code> (e.g., <code>.0000000</code> nanoseconds) while <code>$FN</code> retains 100-ns fractions.</li>
      <li>Discrepancy against <code>$UsnJrnl</code> / <code>$LogFile</code> / Prefetch execution times.</li>
    </ol>
  </li>
</ul>
<h4>Concrete Example</h4>
<p>Suppose <code>svchost_helper.exe</code> in <code>C:\Windows\System32\</code> shows:<br>
<code>$SI Born: 2019-05-12 08:00:00.0000000 UTC</code><br>
<code>$FN Born: 2026-03-14 14:22:18.4192053 UTC</code><br>
Because <code>$SI Born</code> is nearly 7 years earlier than <code>$FN Born</code> (and exhibits zeroed sub-seconds), the examiner concludes <code>$SI</code> was artificially backdated—and the true creation time on that volume was <code>2026-03-14 14:22:18 UTC</code>.</p>`,
    examTip: "State clearly that user-mode tools alter $SI while only the NTFS kernel updates $FN, give the rule '$SI Born < $FN Born', and include a numerical timestamp example with sub-second zeroes."
  },
  {
    id: "u7-q35",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q35",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Differentiate between Prefetch, Amcache and ShimCache as evidence that a program was executed.",
    solutionHtml: `<table>
  <thead>
    <tr><th>Feature</th><th>Prefetch (<code>.pf</code>)</th><th>Amcache (<code>Amcache.hve</code>)</th><th>ShimCache (AppCompatCache)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Location</strong></td><td><code>C:\Windows\Prefetch\</code></td><td><code>C:\Windows\AppCompat\Programs\Amcache.hve</code></td><td><code>SYSTEM\CurrentControlSet\Control\Session Manager\AppCompatCache</code></td></tr>
    <tr><td><strong>Proves Execution?</strong></td><td><strong>Direct proof</strong> of execution (created only when binary actually launches).</td><td><strong>Strong indicator, not standalone proof</strong> (entries can be created during installation or Explorer inspection/enumeration).</td><td><strong>Does NOT prove execution by itself</strong> (Explorer or OS compatibility checks can add entries without running the binary).</td></tr>
    <tr><td><strong>Key Data Stored</strong></td><td>Executable name, <strong>run count</strong>, up to <strong>8 last-run timestamps</strong>, referenced DLLs/files, volume serial.</td><td>Full path, <strong>SHA-1 hash</strong> of the executable, PE compile/link time, publisher, file size, first-seen timestamp.</td><td>Full file path, file size, and the executable's <code>$SI</code> <strong>Last Modified</strong> timestamp (NOT run time!).</td></tr>
    <tr><td><strong>Persistence</strong></td><td>Up to 1,024 files (disabled by default on Windows Servers).</td><td>Persists even after the executable is deleted.</td><td>Flushed from memory to Registry on clean shutdown/reboot; tracks deleted binaries.</td></tr>
  </tbody>
</table>`,
    examTip: "Exam graders specifically look for the crucial distinction: Prefetch = direct proof + run count + 8 run times; Amcache = SHA-1 hash + path (not guaranteed execution); ShimCache = $SI Modified time only (no execution timestamp or run count)."
  },
  {
    id: "u7-q36",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q36",
    marks: 5,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Compare Windows memory analysis with disk analysis for detecting fileless malware.",
    solutionHtml: `<p><strong>Fileless malware</strong> executes purely in RAM (e.g., PowerShell encoded commands, WMI/scheduled-task memory loaders, reflective DLL injection, process hollowing) without dropping a traditional PE payload onto the file system.</p>
<table>
  <thead>
    <tr><th>Aspect</th><th>Disk Analysis</th><th>Memory Analysis (RAM Dump)</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Payload Visibility</strong></td><td><strong>Low / Blind</strong> to the executable body—antivirus and file carving find no <code>.exe</code> on disk.</td><td><strong>High</strong>—decrypted shellcode, injected PE headers, and unlinked threads reside in process virtual memory (<code>malfind</code>).</td></tr>
    <tr><td><strong>Persistence &amp; Launch Traces</strong></td><td>Detects <em>living-off-the-land</em> wrappers: Registry Run keys, WMI repository (<code>OBJECTS.DATA</code>), Scheduled Tasks, PowerShell Operational Event <code>4104</code>, Event <code>4688</code>.</td><td>Captures exact live parent-child trees (<code>pstree</code>), full decrypted script blocks, and command lines (<code>cmdline</code>) at runtime.</td></tr>
    <tr><td><strong>Network / C2</strong></td><td>Requires separate firewall/proxy logs.</td><td>Directly links active C2 sockets (<code>netscan</code>) to the compromised host process (e.g., <code>svchost.exe</code>).</td></tr>
    <tr><td><strong>Volatility &amp; Lifespan</strong></td><td>Persists across reboots.</td><td>Lost instantly if the machine is powered off before acquisition.</td></tr>
  </tbody>
</table>
<p><strong>Conclusion:</strong> Memory analysis detects the active payload and injection directly, while disk artifacts (EVTX 4104/4688, WMI, Registry) reveal how the fileless attack persisted across reboots.</p>`,
    examTip: "Clearly explain WHY disk analysis misses the payload itself (no PE file dropped) while catching persistence mechanisms (Registry/WMI/EVTX 4104), whereas RAM reveals the injected code and C2 sockets."
  },
  {
    id: "u7-q37",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q37",
    marks: 10,
    type: "Case-based",
    co: "CO4",
    source: "expert",
    question: "Prefetch shows CCleaner ran, Security event 1102 was logged, and recent LNK files point to a USB drive. Reconstruct the likely sequence of events and analyse what can and cannot be concluded.",
    solutionHtml: `<p>Correlating these three independent Windows artifacts reveals a classic <strong>data-staging/exfiltration followed by anti-forensic cleanup</strong> pattern—but an objective examiner must separate corroborated facts from unwarranted assumptions.</p>
<h4>1. Artifact Breakdown</h4>
<ul>
  <li><strong>Recent LNK Files &rarr; USB Drive:</strong> Prove that files located on a removable drive (identified by volume serial number and drive type in the LNK) were opened/accessed by the user account.</li>
  <li><strong>Prefetch for <code>CCLEANER.EXE</code>:</strong> Proves CCleaner was executed, showing run count, up to 8 execution timestamps, and files/directories touched during launch.</li>
  <li><strong>Security Event ID <code>1102</code>:</strong> Specifically records <em>"The audit log was cleared"</em>—identifying the user SID and exact UTC timestamp when the Windows Security event log was wiped.</li>
</ul>
<h4>2. Likely Sequence of Events (Verify via Timestamps!)</h4>
<ol>
  <li><strong>USB Connection &amp; File Access:</strong> Suspect attached a USB drive (corroborate with <code>USBSTOR</code>, <code>setupapi.dev.log</code>, and <code>MountPoints2</code>) and accessed/copied target files (recorded by LNK creation/target timestamps &amp; ShellBags).</li>
  <li><strong>Trace Cleanup:</strong> Suspect executed CCleaner (Prefetch timestamp) to wipe browser history, temporary files, recent lists, or free space.</li>
  <li><strong>Audit Log Clearing:</strong> Suspect or admin account cleared the Security log (Event <code>1102</code> timestamp) to erase logon/file-access audit trails.</li>
</ol>
<h4>3. What CAN Be Concluded vs. What CANNOT Be Concluded</h4>
<table>
  <thead>
    <tr><th>Supported Conclusions (CAN Conclude)</th><th>Unsupported Leaps (CANNOT Conclude Without Further Evidence)</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <ul>
          <li>A USB drive with a specific volume serial was accessed under that Windows user profile.</li>
          <li>CCleaner was executed on the system at the Prefetch timestamp(s).</li>
          <li>The Security audit log was deliberately cleared at the Event 1102 timestamp by the logged SubjectUserSid.</li>
        </ul>
      </td>
      <td>
        <ul>
          <li><strong>Guilt / Intent:</strong> Cannot prove malicious theft solely from CCleaner (could be routine disk cleanup unless timed tightly to theft).</li>
          <li><strong>Exact Physical Person:</strong> Artifacts tie to a <em>user account</em>, not necessarily the human at the keyboard (account sharing/remote compromise must be ruled out via badge/CCTV/logon Type 2 vs 10).</li>
          <li><strong>What Specific Files Were Copied Out:</strong> LNK proves files were <em>opened</em>; proving copying requires <code>$UsnJrnl</code>, ShellBags, or imaging the USB drive itself.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>`,
    examTip: "For 10 marks, explicitly list what Event 1102 means ('Security log cleared'), reconstruct the chronological sequence using artifact timestamps, and build a two-sided 'CAN conclude vs CANNOT conclude' analysis."
  },
  {
    id: "u7-q38",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q38",
    marks: 10,
    type: "Theory",
    co: "CO4",
    source: "expert",
    question: "Evaluate the reliability of Windows timestamps as evidence, considering time zones, manual clock changes and anti-forensic tools.",
    solutionHtml: `<p>Windows timestamps are foundational for timeline reconstruction, yet treating any single timestamp at face value without validation can fatally compromise a case.</p>
<h4>1. Inherent OS &amp; File-System Nuances</h4>
<ul>
  <li><strong>UTC vs. Local Time:</strong> NTFS stores timestamps in UTC (100-ns resolution), whereas FAT32 (often used on USB drives) stores local time at 2-second granularity, and legacy Registry/EVTX views can confuse local display with UTC storage. Analysts must check <code>SYSTEM\ControlSet001\Control\TimeZoneInformation</code> and normalize everything to UTC.</li>
  <li><strong>Delayed / Disabled Updates:</strong> Modern Windows disables NTFS <code>Last Accessed</code> updates by default (or batches them), and copying vs. moving files changes <code>$SI</code> Created/Modified differently.</li>
</ul>
<h4>2. Manual Clock Changes &amp; BIOS Drift</h4>
<ul>
  <li><strong>Impact:</strong> If a user sets the system clock backward or forward (or BIOS battery fails), every timestamp generated during that window—<code>$MFT</code>, Prefetch, Event Logs, Registry LastWrite—inherits the skewed clock.</li>
  <li><strong>Detection:</strong> Check Security Event ID <code>4616</code> (<em>"The system time was changed"</em>), System Event ID <code>1</code> (Kernel-General time change), NTP sync logs, and compare internal system times against external authoritative clocks (mail headers, firewall/DHCP/AD logs).</li>
</ul>
<h4>3. Anti-Forensic Timestamp Manipulation (Timestomping)</h4>
<ul>
  <li><strong>Impact:</strong> Tools like <code>timestomp</code> or PowerShell <code>.CreationTime</code> edits forge <code>$STANDARD_INFORMATION</code> MACB timestamps to backdate malware or mask activity windows.</li>
  <li><strong>Detection &amp; Mitigation:</strong> Compare <code>$SI</code> against kernel-maintained <code>$FILE_NAME</code>, inspect <code>$UsnJrnl</code> / <code>$LogFile</code> sequence numbers (which are monotonic!), and look for zeroed sub-second nanoseconds.</li>
</ul>
<div class="answer-highlight"><strong>Overall Evaluation:</strong> Individual Windows timestamps have <strong>moderate standalone reliability</strong> and must be verified for clock skew, time-zone offset, and timestomping. When corroborated across <strong>independent sources</strong> (e.g., <code>$FN</code> + <code>$UsnJrnl</code> + Event Logs + external network logs), their evidentiary reliability becomes <strong>high</strong>.</div>`,
    examTip: "Cover all 3 named threats (time zones, manual clock changes + Event 4616, and anti-forensic timestomping) and close with an explicit reliability verdict stressing multi-source corroboration."
  },
  {
    id: "u7-q39",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q39",
    marks: 10,
    type: "Case-based",
    co: "CO3",
    source: "expert",
    question: "Evaluate Autopsy, FTK, KAPE and Registry Explorer for triaging 50 Windows machines in one day, and recommend a toolset.",
    solutionHtml: `<p>Triaging <strong>50 Windows machines in 24 hours</strong> (~28 minutes per machine sequentially, or parallelized) makes full disk imaging and full-suite indexing of every host infeasible. The toolset must support rapid <strong>targeted artifact collection</strong> and fast parallel parsing.</p>
<table>
  <thead>
    <tr><th>Tool</th><th>Role</th><th>Strengths for 50-Host 1-Day Triage</th><th>Limitations in This Scenario</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>KAPE</strong> (Kroll Artifact Parser &amp; Extractor)</td><td>Targeted live/dead triage collector &amp; parser runner</td><td><strong>Fastest at scale:</strong> collects only high-value artifacts (<code>$MFT</code>, <code>$UsnJrnl</code>, Registry hives, EVTX, Prefetch, browser DBs) in ~1–3 minutes per host into a structured container/VHDX, and auto-runs EZ Tools.</td><td>Collects targeted artifacts only—not a full bit-stream disk image for unallocated carving.</td></tr>
    <tr><td><strong>Autopsy</strong></td><td>Open-source full forensic suite</td><td>Zero license cost; good for deep post-triage examination of flagged machines and automated keyword/hash modules.</td><td><strong>Too slow for 50-machine 1-day triage</strong> if ingesting full images sequentially.</td></tr>
    <tr><td><strong>FTK</strong> (Forensic Toolkit)</td><td>Commercial full analysis suite</td><td>Fast multi-threaded indexing, strong email/keyword search, courtroom pedigree.</td><td>Licensing cost per seat, heavy database setup, and requires full disk imaging before indexing—bottlenecks 24-hour triage.</td></tr>
    <tr><td><strong>Registry Explorer</strong></td><td>Deep interactive Registry GUI</td><td>Decodes deleted keys, transaction logs, UserAssist, USBSTOR, and bookmarks cleanly during deep inspection.</td><td>Manual single-hive GUI tool—excellent for inspecting flagged hosts, not built for bulk 50-host automation.</td></tr>
  </tbody>
</table>
<h4>Recommended Toolset &amp; Workflow</h4>
<ol>
  <li><strong>Stage 1 — Rapid Collection (Hours 1–8):</strong> Deploy <strong>KAPE</strong> (with <code>!SANS_Triage</code> targets) via USB/network share across all 50 hosts simultaneously to gather high-yield Windows artifacts + hashes.</li>
  <li><strong>Stage 2 — Automated Parsing &amp; Triage (Hours 8–16):</strong> Run KAPE modules (<code>PECmd</code>, <code>MFTECmd</code>, <code>EvtxECmd</code>, <code>RECmd</code>) to output normalized CSV/JSON timelines and hunt IOCs across all 50 hosts at once.</li>
  <li><strong>Stage 3 — Deep Dive on Flagged Hosts (Hours 16–24):</strong> Take full write-blocked images of the 2–5 compromised machines only, then examine them deeply in <strong>Autopsy / FTK</strong> and inspect individual hives in <strong>Registry Explorer</strong>.</li>
</ol>`,
    examTip: "Justify why full-disk indexing tools (FTK/Autopsy) fail the 50-machines-in-24-hours constraint, crown KAPE as the primary triage engine, and assign Registry Explorer/Autopsy/FTK to deep-dive follow-up."
  },
  {
    id: "u7-q40",
    unit: 7,
    unitLabel: "Unit VII",
    qNum: "Q40",
    marks: 10,
    type: "Design",
    co: "CO2",
    source: "expert",
    question: "Design a Windows triage collection plan (artefact list, tools, order of volatility) for an insider data-theft case.",
    solutionHtml: `<p>An insider data-theft investigation aims to prove <strong>who</strong> accessed confidential files, <strong>what</strong> was staged/copied, and <strong>how</strong> it left the endpoint (USB, cloud sync, webmail, or network share), following <strong>RFC 3227 Order of Volatility</strong>.</p>
<h4>1. Collection Order by Volatility</h4>
<ol>
  <li><strong>Priority 1 — Volatile Memory &amp; Live Network State (If powered on):</strong>
    <ul>
      <li><em>Artifacts:</em> Full RAM dump, active TCP/UDP connections, open file handles, SMB/cloud sessions, clipboard, BitLocker keys.</li>
      <li><em>Tools:</em> Magnet RAM Capture / WinPmem, <code>netstat -ano</code> (logged cleanly to external forensic USB).</li>
    </ul>
  </li>
  <li><strong>Priority 2 — File-System &amp; Execution Triage Artifacts (Live via KAPE or Dead via Write-Blocked Image):</strong>
    <ul>
      <li><strong>File System:</strong> <code>$MFT</code>, <code>$UsnJrnl:$J</code>, <code>$LogFile</code>, <code>$Recycle.Bin</code> (<code>$I</code> &amp; <code>$R</code> files).</li>
      <li><strong>USB &amp; External Media:</strong> <code>SYSTEM</code> (<code>USBSTOR</code>, <code>MountedDevices</code>), <code>C:\Windows\inf\setupapi.dev.log</code>, <code>NTUSER.DAT\...\MountPoints2</code>.</li>
      <li><strong>File Access &amp; Staging:</strong> LNK files (<code>Recent\</code>), Jump Lists (<code>AutomaticDestinations</code>), <code>UsrClass.dat</code> (ShellBags), Office MRU, archives (<code>.zip</code>/<code>.7z</code>).</li>
      <li><strong>Program Execution:</strong> <code>C:\Windows\Prefetch\</code>, <code>Amcache.hve</code>, <code>SYSTEM\...\AppCompatCache</code> (ShimCache).</li>
      <li><strong>Browser / Exfiltration:</strong> Chrome/Edge <code>History</code> (+ <code>-wal</code>), <code>Cookies</code>, <code>Web Data</code>, <code>Zone.Identifier</code> ADS, OneDrive/Dropbox sync logs.</li>
      <li><strong>Event Logs:</strong> <code>Security.evtx</code> (4624, 4634, 4648, 1102), <code>Microsoft-Windows-Partition%4Diagnostic.evtx</code>, PowerShell logs.</li>
    </ul>
  </li>
  <li><strong>Priority 3 — Full Disk Image &amp; External Corroboration:</strong>
    <ul>
      <li><em>Media:</em> Write-blocked full E01/raw image of laptop + seized USB drives (Guymager / FTK Imager).</li>
      <li><em>External Sources:</em> Firewall/DLP/proxy logs, corporate email server logs, badge-access records, and cloud audit logs (M365/Google Workspace).</li>
    </ul>
  </li>
</ol>
<h4>2. Integrity &amp; Chain-of-Custody Controls</h4>
<p>Record dual hashes (<strong>MD5 + SHA-256</strong>) on every collected container and disk image immediately, log custodian transfers, preserve Registry transaction logs (<code>.LOG1</code>/<code>.LOG2</code>), and execute all analysis on read-only working copies.</p>`,
    examTip: "Organize clearly into Priority 1 (RAM/Network) -> Priority 2 (Specific insider-theft artifacts grouped by USB, File Access, Execution, Exfiltration, Logs) -> Priority 3 (Full image + external DLP/email logs) with named tools."
  }
);
