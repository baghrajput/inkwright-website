// Insights articles. Educational content only: no customer stories, no performance claims.
export const ARTICLES = [
  {
    slug: 'image-clearing-back-office',
    kind: 'Briefing',
    read: '5 min read',
    date: '2026-12-06',
    title: 'Image-based cheque clearing: what changes for the back office',
    summary: 'Under PECS, the checking moves to the presenting bank. Here is what that means for codeline data, cutoffs and exceptions.',
    body: `
<p>The State Bank of Pakistan's Pakistan Express Clearing System (PECS) moves cheque clearing from physical instruments to images and data. For operations teams, the most important change is not the scanner. It is who is responsible for checking the data, and when.</p>
<h2>The presenting bank checks first</h2>
<p>Under the rules in <a href="https://www.sbp.org.pk/circulars/disd-circular-no-2-of-2026" rel="noopener">SBP DISD Circular No. 2 of 2026</a>, the presenting bank must validate the amount, routing, branch code, instrument number and account number before it transmits an item (Annexure B, clause 5.1). Validation failures are returned to the presenting bank with a reason. If a paying bank cannot read a field, the item can be marked Defer for Physical (clause 7.1.1).</p>
<p>In practice, that means every codeline error your branch scanners capture becomes your problem before the cutoff, not the clearinghouse's problem after it.</p>
<h2>The timeline</h2>
<ul>
<li><b>15 October 2026:</b> pilot with selected banks.</li>
<li><b>16 November to 31 December 2026:</b> all clearinghouse members join.</li>
<li><b>30 April 2027:</b> nationwide coverage due.</li>
</ul>
<p>Always check the latest SBP circulars for changes to these dates.</p>
<h2>Where errors come from</h2>
<p>Most codeline problems are ordinary: a smudged or damaged MICR band, a character the scanner's reader was unsure of, a bank or branch code that does not match the reference list, or an instrument number that was keyed by hand. None of these are exotic. What matters is catching them consistently, with a record of what was decided.</p>
<h2>A practical checking pattern</h2>
<ol>
<li><b>Extract</b> the full MICR line and its fields from the image, with a confidence for each character.</li>
<li><b>Validate</b> each field: format and length, bank and branch codes against the current reference list, and duplicates within the batch.</li>
<li><b>Route</b> anything doubtful to an operator, with the image and the doubtful field highlighted.</li>
<li><b>Record</b> every correction with user and time, so supervisors and auditors can see what happened.</li>
</ol>
<blockquote>The goal is not to remove people from clearing. It is to make sure people spend their time on the few items that need judgement, before the cutoff.</blockquote>
<h2>Questions to ask before you choose a tool</h2>
<ul>
<li>Does it run inside our network, with no cheque images leaving the bank?</li>
<li>Does it show confidence per field, and send low-confidence reads to review instead of guessing?</li>
<li>Can we load and update the bank and branch code reference lists ourselves?</li>
<li>Will the vendor measure read rates on our own images before we commit, instead of quoting numbers from elsewhere?</li>
</ul>
<p>Inkwright's <a href="/cheque-intelligence/">MICR Cheque Intelligence</a> is built around this pattern. You can try a <a href="/cheque-intelligence/#micr-demo">simulated demonstration</a> on synthetic cheques.</p>`,
  },
  {
    slug: 'human-in-the-loop-ai',
    kind: 'Guide',
    read: '4 min read',
    date: '2026-12-06',
    title: 'Human-in-the-loop AI: designing systems that know when to ask',
    summary: 'The most useful AI in operations is the one that knows its limits. A design checklist for review queues that people trust.',
    body: `
<p>In regulated operations, an AI system that is right most of the time and silent about the rest is a liability. The systems that earn trust are the ones that say, clearly, "I am not sure about this one", and hand it to a person.</p>
<h2>Confidence is a routing signal, not a score to hide</h2>
<p>Every extracted value should carry a confidence. Instead of a single threshold for the whole document, set thresholds per field, based on the cost of a mistake. An account number deserves a stricter bar than a free-text remark.</p>
<h2>Rules catch what models cannot</h2>
<p>Models read; rules check. A perfectly read bank code is still wrong if it is not on the reference list. Combine model confidence with deterministic validation, and send anything that fails either to review.</p>
<h2>Design the review screen first</h2>
<ul>
<li>Show the original image next to the extracted value, with the doubtful region highlighted.</li>
<li>Explain why the item is in the queue: low confidence, failed rule, or both.</li>
<li>Make the common actions one keystroke: confirm, correct, reject with a reason.</li>
<li>Never let the system overwrite a human correction.</li>
</ul>
<h2>Keep the record</h2>
<p>Every automated decision and every human action should be logged with user, time, old value and new value. This is what lets supervisors coach, auditors verify, and engineers improve the models on real cases.</p>
<h2>Measure the right things</h2>
<p>Track the share of items that go to review, how long they wait, and how often reviewers change the value. A falling review share with a stable correction rate is a sign the system is genuinely improving. Publish numbers only from documented tests on agreed data.</p>
<blockquote>Automation should remove the routine, not the judgement.</blockquote>
<p>This principle runs through every Inkwright solution, from <a href="/cheque-intelligence/">cheques</a> to <a href="/agentic-ai/">supervised AI agents</a>.</p>`,
  },
  {
    slug: 'on-premises-ai-checklist',
    kind: 'Checklist',
    read: '5 min read',
    date: '2026-12-06',
    title: 'Private AI for banks: a checklist for IT and security teams',
    summary: 'What to ask before AI touches internal documents or customer data, from data residency to model updates and audit.',
    body: `
<p>Many banks want the productivity of modern AI without sending internal documents or customer data to public services. Running AI privately is practical today, but it puts more of the engineering on your side. This checklist helps IT, security and risk teams ask the right questions early.</p>
<h2>1. Data residency</h2>
<ul>
<li>Where do documents, images, prompts and outputs live, and for how long?</li>
<li>Does any component call an external API? Can the system run fully offline or air-gapped?</li>
<li>How are backups handled, and who can restore them?</li>
</ul>
<h2>2. Access and identity</h2>
<ul>
<li>Does access follow your existing user roles and directory?</li>
<li>Can a user only retrieve answers from documents they are allowed to see?</li>
<li>Are administrator actions separately logged?</li>
</ul>
<h2>3. Answers people can check</h2>
<ul>
<li>Does every answer cite the document and section it came from?</li>
<li>What happens when the system does not know? It should say so, not invent an answer.</li>
<li>How are outdated documents retired from the knowledge base?</li>
</ul>
<h2>4. Models and updates</h2>
<ul>
<li>Which models are used, under which licences, and where are they hosted?</li>
<li>How are model or prompt changes tested before they reach users?</li>
<li>Can you roll back to a previous version quickly?</li>
</ul>
<h2>5. Agents and actions</h2>
<ul>
<li>If an AI agent can use tools, which tools are read-only and which can change data?</li>
<li>Is human approval required before any action that changes a record or sends a message?</li>
<li>Is every step of an agent's reasoning and tool use traced and reviewable?</li>
</ul>
<h2>6. Proving value safely</h2>
<p>Start with one document set or one workflow, a small group of users and agreed success measures. Decide to expand, adjust or stop based on what you measured, not on a demo.</p>
<p>Inkwright designs <a href="/enterprise-ai/">Private Enterprise AI</a> and <a href="/agentic-ai/">Agentic AI</a> engagements around these questions. <a href="/contact/">Talk to an engineer</a> about your environment.</p>`,
  },
];
