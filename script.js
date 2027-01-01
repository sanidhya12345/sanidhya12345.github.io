/* ==========================================================================
   CYBERSECURITY PROJECT HUB — DARK EDITION (Pure Vanilla JS)
   Zero frameworks, zero external image dependencies, GitHub Pages ready.
   ========================================================================== */

// Safe inline Dark SVG placeholder if a local screenshot file isn't uploaded yet
function makeFallbackSVG(title, pathHint, accent = "#5ef2ff") {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="380" viewBox="0 0 640 380">
      <rect width="640" height="380" fill="#05060f"/>
      <rect x="16" y="16" width="608" height="348" rx="6" fill="#0d1024" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="6 6"/>
      <text x="320" y="170" fill="${accent}" font-family="monospace" font-size="16" font-weight="bold" text-anchor="middle">${title}</text>
      <text x="320" y="202" fill="#8f9bb5" font-family="monospace" font-size="12" text-anchor="middle">Expected file: ${pathHint}</text>
      <text x="320" y="232" fill="#f2f5fb" font-family="monospace" font-size="11" text-anchor="middle">Add image to repo to replace placeholder</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// --------------------------------------------------------------------------
// 1. PROJECTS DATA (MAIN FOCUS — ALL 9 REQUIRED CASE-STUDY SECTIONS)
// --------------------------------------------------------------------------
const PROJECTS = [
  {
    id: "req2code",
    category: "forensics",
    categoryLabel: "Software Digital Forensics",
    badgeClass: "tag-purple",
    title: "req2code — Requirements-to-Code Conformance Verification",
    shortSummary:
      "A deterministic digital forensics framework verifying whether deployed web applications match their documented software requirements—surfacing hidden logic bombs, sandbox evasion, and covert C2 hooks.",
    outcomeHighlight: "Deterministic AST/CFG + Semgrep + Docker dynamic interrogation",
    what:
      "An end-to-end static and dynamic software forensics framework (M.Tech dissertation project) built to verify conformance between Software Requirements Specifications (SRS) and actual source/runtime behavior in Flask applications.",
    why:
      "Supply-chain compromises and insider threats frequently hide malicious functionality—such as time-delayed logic bombs, environment fingerprinting, or covert outbound traffic—inside functional codebases. Probabilistic LLM reviewers hallucinate and fail forensic admissibility, so I built a strictly deterministic verification pipeline.",
    objective:
      "Detect undeclared behaviors, sandbox evasion checks, and botnet/C2 hooks deterministically while preserving cryptographic evidence integrity from static analysis through dynamic interrogation.",
    tools: ["Python", "AST & CFG Analysis", "Semgrep", "Tree-sitter", "Docker", "mitmproxy", "strace", "tcpdump", "SHA-256 Hashing"],
    actions: [
      "Engineered intermediate representations for requirements (requirement_ir.py), source code (project_ir.py), and control-flow graphs (cfg_ir.py).",
      "Built automated Semgrep rule generation (generate_semgrep.py) and an evasion/arbitration analyzer to flag undocumented branches, environment checks, and covert triggers.",
      "Designed Dockerized baseline and active interrogation harnesses using strace, tcpdump, mitmproxy, and a mock C2 listener to capture verifiable runtime network and syscall evidence.",
      "Benchmarked and rejected purely LLM-based tracing in favor of deterministic rule verification to guarantee zero hallucination and repeatable forensic artifacts."
    ],
    skills: [
      "Static Program Analysis (AST / CFG)",
      "Custom Semgrep Detection Engineering",
      "Dynamic Sandboxing & Traffic Interception",
      "Forensic Evidence Integrity & Hashing",
      "Evasion & Logic-Bomb Triage"
    ],
    outcome:
      "Delivered a functioning static-to-dynamic verification pipeline emitting structured dynamic triggers and isolating undocumented behavior in test Flask applications; successfully defended progress before an external examiner.",
    relevance:
      "Directly mirrors real-world AppSec code auditing, supply-chain security verification, and software DFIR investigations where security teams must prove whether a service contains hidden backdoors.",
    evidence: {
      github: { label: "GitHub Repo [Placeholder: Add Public/Sanitized req2code URL]", url: null },
      screenshots: "Placeholder: Add architecture diagram & Semgrep/Docker output screenshots in ./assets/projects/req2code/",
      writeup: { label: "Technical Write-up [Placeholder: Add Dissertation Summary URL]", url: null },
      demo: { label: "Demo Walkthrough [Placeholder: Add Video / Live Demo Link]", url: null },
      docs: { label: "Technical Docs [Placeholder: Add Pipeline Spec PDF/MD Link]", url: null }
    }
  },
  {
    id: "image-forgery",
    category: "forensics",
    categoryLabel: "Media Digital Forensics",
    badgeClass: "tag-green",
    title: "Multi-Feature Image Forgery Detection & Localization",
    shortSummary:
      "A forensic media analysis web platform fusing RGB, Error Level Analysis (ELA), SRM noise, and DCT features with U-Net pixel localization and Grad-CAM heatmaps.",
    outcomeHighlight: "92%+ classification accuracy • +15% localization F1 • 70% faster review",
    what:
      "A full-stack digital image forensics application that detects manipulated photographs and highlights tampered regions at the pixel level, generating automated forensic summary reports.",
    why:
      "Manipulated images are routinely weaponized in fraud, disinformation, and falsified evidence submissions. Standard black-box classifiers output a binary score without showing investigators where tampering occurred.",
    objective:
      "Combine complementary forensic image signals (compression artifacts, noise residuals, frequency anomalies) to classify forged images accurately and localize tampered pixels with visual explainability.",
    tools: ["PyTorch", "Multi-Feature CNN (RGB, ELA, SRM, DCT)", "XGBoost", "U-Net", "Grad-CAM", "OpenCV", "Flask"],
    actions: [
      "Constructed a four-branch feature extraction pipeline capturing RGB, Error Level Analysis (ELA), SRM noise residuals, and DCT frequency cues.",
      "Fused CNN-extracted feature embeddings with an XGBoost classifier to raise classification reliability on benchmark forgery datasets.",
      "Trained a U-Net pixel-level segmentation decoder to localize tampered regions and paired outputs with Grad-CAM heatmaps.",
      "Deployed the pipeline inside a Flask web application with automated end-to-end forensic report generation."
    ],
    skills: [
      "Digital Image Forensics (ELA, SRM Noise, DCT)",
      "Explainable Forensic Reporting (Grad-CAM)",
      "Deep Learning & Ensemble Modeling",
      "Full-Stack Forensic Tool Deployment"
    ],
    outcome:
      "Achieved 92%+ classification accuracy on benchmark forgery datasets, improved pixel-level localization F1-score by 15% over a CNN-only baseline, and cut manual image review time by 70%.",
    relevance:
      "Supports digital forensics examiners, fraud investigators, and trust-and-safety teams requiring visual, explainable tampering evidence rather than opaque model scores.",
    evidence: {
      github: { label: "GitHub Profile [Placeholder: Replace with Direct Repo URL]", url: "https://github.com/sanidhya12345" },
      screenshots: "Placeholder: Add Flask dashboard, Grad-CAM heatmap & U-Net mask screenshots in ./assets/projects/image-forgery/",
      writeup: { label: "Case Study Write-up [Placeholder: Add Architecture Write-up URL]", url: null },
      demo: { label: "Web App Demo [Placeholder: Add Video / Live Demo Link]", url: null },
      docs: { label: "Evaluation Docs [Placeholder: Add Metrics & Confusion Matrix Report]", url: null }
    }
  },
  {
    id: "graphical-auth",
    category: "appsec",
    categoryLabel: "Authentication Security",
    badgeClass: "tag-cyan",
    title: "Novel Sequence-Based Graphical Authentication Scheme",
    shortSummary:
      "A multi-layer graphical login architecture engineered to resist dictionary attacks and automated credential brute-forcing across concurrent user sessions.",
    outcomeHighlight: "0% breach rate across 1,000+ brute-force tests • >10^6 sequence space",
    what:
      "A full-stack authentication prototype replacing weak alphanumeric passwords with a sequence-based graphical verification mechanism and secure session management.",
    why:
      "Password reuse, credential stuffing, and dictionary attacks remain primary drivers of account takeover. Designing an expanded graphical sequence space demonstrates how entropy engineering disrupts automated guessing.",
    objective:
      "Build a usable, sequence-based graphical authentication workflow that neutralizes standard wordlist attacks while sustaining concurrent multi-user logins.",
    tools: ["Python", "Flask", "OpenCV", "JavaScript", "Secure Session Handling"],
    actions: [
      "Architected a sequence-based graphical registration and login mechanism expanding the credential space beyond 10^6 possible image sequences.",
      "Implemented the full-stack authentication flow in Flask and JavaScript with session management supporting concurrent multi-user access.",
      "Stress-tested the login endpoint against 1,000+ simulated brute-force attempts to verify resilience against automated credential guessing.",
      "Co-authored and submitted an academic research paper on multi-layer authentication to an international conference."
    ],
    skills: [
      "Authentication Architecture & Entropy Design",
      "Brute-Force & Dictionary Attack Mitigation",
      "Web Session Security",
      "Security Research Writing"
    ],
    outcome:
      "Recorded a 0% breach success rate across 1,000+ simulated brute-force trials and eliminated traditional alphanumeric dictionary-attack vectors.",
    relevance:
      "Reinforces core IAM engineering principles: raising attacker cost, hardening authentication surfaces, and pairing usability with measurable resistance.",
    evidence: {
      github: { label: "GitHub Profile [Placeholder: Replace with Direct Auth Repo URL]", url: "https://github.com/sanidhya12345" },
      screenshots: "Placeholder: Add graphical login grid & brute-force test screenshots in ./assets/projects/graphical-auth/",
      writeup: { label: "Research Summary [Placeholder: Add Conference Preprint / Summary Link]", url: null },
      demo: { label: "Interactive Demo [Placeholder: Add Walkthrough Video Link]", url: null },
      docs: { label: "Threat Model Docs [Placeholder: Add Auth Threat Model PDF]", url: null }
    }
  },
  {
    id: "ai-security-labs",
    category: "aisec",
    categoryLabel: "AI & LLM Security",
    badgeClass: "tag-orange",
    title: "Adversarial AI & Model Security Evaluation Suite",
    shortSummary:
      "A modular PyTorch security suite demonstrating inference evasion (FGSM, PGD), backdoor data poisoning, model extraction, transferability, and adversarial training.",
    outcomeHighlight: "5 modular PyTorch attack & defense pipelines (FGSM, PGD, Poisoning, Extraction)",
    what:
      "A structured collection of five hands-on PyTorch security modules exploring both offensive adversarial ML techniques and defensive hardening across vision models and Transformer attention inspection.",
    why:
      "As organizations embed ML models into security detection, biometrics, and clinical/business workflows, understanding how models fail under adversarial inputs, poisoned data, or surrogate extraction is critical for modern defenders.",
    objective:
      "Reproduce core adversarial ML threat classes end-to-end in PyTorch and evaluate practical defenses including min-max adversarial training and input purification.",
    tools: ["PyTorch", "Python", "FGSM / PGD", "GPT-2 Attention Inspection", "Jupyter"],
    actions: [
      "Implemented single-step FGSM and iterative epsilon-bounded PGD evasion attacks to quantify model degradation under subtle input perturbations.",
      "Simulated training-time data poisoning / backdoor triggers and black-box surrogate model extraction / adversarial transferability.",
      "Built GPT-2 Transformer attention heatmap visualizations to inspect internal token-weighting behavior.",
      "Implemented min-max adversarial training across target classes to measure robustness gains versus clean-accuracy trade-offs."
    ],
    skills: [
      "Adversarial Evasion & Robustness Evaluation",
      "Training-Time Poisoning & Backdoor Analysis",
      "Model Extraction & Privacy Risk Assessment",
      "Defensive Adversarial Training"
    ],
    outcome:
      "Produced a modular, reusable PyTorch evaluation suite (common.py + 5 dedicated attack/defense scripts) demonstrating measurable attack impact and hardening trade-offs.",
    relevance:
      "Directly applicable to AI Red Teaming, MLSecOps, and securing production computer-vision and LLM systems deployed in high-stakes environments.",
    evidence: {
      github: { label: "GitHub Repo [Placeholder: Add AI Security Suite Repo URL]", url: null },
      screenshots: "Placeholder: Add PGD perturbation, attention heatmap & robustness plots in ./assets/projects/ai-security/",
      writeup: { label: "Lab Notes [Placeholder: Add Adversarial ML Write-up URL]", url: null },
      demo: { label: "Notebook Walkthrough [Placeholder: Add Colab / Video Link]", url: null },
      docs: { label: "Experiment Results [Placeholder: Add Attack/Defense Benchmark Table]", url: null }
    }
  },
  {
    id: "anti-fraud-workflow",
    category: "appsec",
    categoryLabel: "Anti-Fraud & Bot Defense",
    badgeClass: "tag-cyan",
    title: "Production Bot Mitigation & Fraud Verification Pipeline",
    shortSummary:
      "Account-verification controls and Google reCAPTCHA hardening engineered for live web platforms serving 10,000+ monthly visitors.",
    outcomeHighlight: "60% drop in abusive bot traffic • 40% fewer spam listings",
    what:
      "Applied web-security and anti-fraud controls engineered during production internships to block automated bot abuse, fake accounts, and unverified API submissions.",
    why:
      "Public job portals and reservation endpoints are constant targets for spam bots, fake listings, and automated abuse that degrade platform trust and exhaust backend resources.",
    objective:
      "Stop automated form abuse and fraudulent account postings at the verification boundary without breaking legitimate user onboarding.",
    tools: ["JavaScript", "Google reCAPTCHA", "Node.js / Express", "MongoDB", "Endpoint Verification"],
    actions: [
      "Engineered a user-verification fraud-detection workflow flagging and removing bot accounts and deceptive postings on a 10,000+ monthly visitor platform.",
      "Rolled out Google reCAPTCHA across high-risk public forms to throttle automated scraping and submission scripts.",
      "Enforced strict server-side account-verification checks on reservation API endpoints in a MERN platform supporting 500+ concurrent users."
    ],
    skills: [
      "Bot & Automated Abuse Mitigation",
      "Anti-Fraud Verification Design",
      "API Endpoint Hardening",
      "Production Security Metrics"
    ],
    outcome:
      "Cut spam listings by 40%, reduced automated bot submissions and abusive traffic by 60%, and eliminated unverified reservation requests on protected endpoints.",
    relevance:
      "Demonstrates measurable AppSec and Trust & Safety engineering impact inside real production traffic rather than isolated toy demos.",
    evidence: {
      github: { label: "Private Client Code [Placeholder: Add Sanitized Architecture Repo]", url: null },
      screenshots: "Placeholder: Add sanitized verification flow diagram & abuse reduction chart in ./assets/projects/anti-fraud/",
      writeup: { label: "Engineering Case Study [Placeholder: Add Anti-Fraud Design Note URL]", url: null },
      demo: { label: "Demo [Not Public — Production Client System]", url: null },
      docs: { label: "Architecture Note [Placeholder: Add Sanitized Threat Mitigation Doc]", url: null }
    }
  },
  {
    id: "anprs-edge",
    category: "aisec",
    categoryLabel: "Edge Surveillance & IoT",
    badgeClass: "tag-green",
    title: "Real-Time Edge ANPRS on Raspberry Pi",
    shortSummary:
      "An edge-deployed Automatic Number Plate Recognition and vehicle-brand identification pipeline logging timestamped telemetry to MongoDB Atlas.",
    outcomeHighlight: "90%+ plate accuracy • 1,000+ timestamped logs on Raspberry Pi",
    what:
      "A resource-constrained IoT computer-vision monitoring pipeline deployed on Raspberry Pi hardware that extracts license plates, identifies vehicle brands, and stores timestamped forensic logs in a Flask/MongoDB dashboard.",
    why:
      "Physical-security and smart-city monitoring require reliable edge inference backed by auditable, timestamped event logs that remain queryable after an incident.",
    objective:
      "Sustain real-time license-plate localization, OCR extraction, and vehicle-attribute logging on low-power edge hardware under varied lighting conditions.",
    tools: ["Raspberry Pi", "YOLOv8", "OpenCV", "Tesseract OCR", "Hugging Face Classifier", "Flask", "MongoDB Atlas"],
    actions: [
      "Integrated YOLOv8 object detection with Tesseract OCR preprocessing to maintain accurate plate extraction across lighting changes.",
      "Added a Hugging Face vehicle-brand classifier for single-pass multi-attribute identification (plate + brand + logo).",
      "Deployed live camera inference on Raspberry Pi connected to a Flask dashboard and MongoDB Atlas logging pipeline.",
      "Contributed to a companion Raspberry Pi face-recognition module within a collaborative smart-city GitHub repository."
    ],
    skills: [
      "Edge / IoT System Deployment (Linux / Raspberry Pi)",
      "Real-Time Computer Vision Pipelines",
      "Timestamped Audit Logging (MongoDB)",
      "Hardware-Constrained Performance Tuning"
    ],
    outcome:
      "Attained 90%+ license-plate detection accuracy and logged 1,000+ timestamped detection events supporting historical investigative queries.",
    relevance:
      "Applies directly to physical security analytics, edge telemetry collection, and building auditable IoT monitoring pipelines.",
    evidence: {
      github: { label: "GitHub Profile [Placeholder: Replace with Direct ANPRS Repo URL]", url: "https://github.com/sanidhya12345" },
      screenshots: "Placeholder: Add Raspberry Pi setup, Flask log dashboard & detection frames in ./assets/projects/anprs/",
      writeup: { label: "System Write-up [Placeholder: Add Edge Deployment Notes URL]", url: null },
      demo: { label: "Hardware Demo [Placeholder: Add Demo Video Link]", url: null },
      docs: { label: "Pipeline Docs [Placeholder: Add Architecture & Schema Spec]", url: null }
    }
  }
];

// --------------------------------------------------------------------------
// 2. CYBERSECURITY COMPETITIONS
// --------------------------------------------------------------------------
const COMPETITIONS = [
  {
    name: "TryHackMe — Advent of Cyber 2026 & Incident Forensics",
    result: "3 Rooms Completed (100%)",
    badgeClass: "tag-green",
    involved:
      "Seasonal blue-team and incident-response challenges inside live cloud environments—completing 'Who's Home?' (Day 1), 'Snow Trail' (TBFC 5-clue breach forensics), and 'Key Under the Mat'.",
    areas: [
      "Windows User Account Auditing",
      "Local Persistence Detection (MITRE T1136.001 / T1098)",
      "Multi-Device Digital Forensics & Case Reconstruction",
      "Exposed Key & Credential Hygiene"
    ],
    learned:
      "How to audit Windows accounts for stealthy persistence, triage multi-device forensic evidence into an incident case file, and identify exposed keys or insecurely stored secrets before attackers exploit them.",
    evidence: [
      { label: "Inspect TryHackMe Proof (3 Rooms)", modalLabId: "tryhackme-labs" },
      { label: "TryHackMe Profile (varshneysanidhya)", url: "https://tryhackme.com/p/varshneysanidhya" }
    ]
  },
  {
    name: "Just For Phishing — Email, SMS & Targeted Spear-Phishing Challenges",
    result: "100% Accuracy (20/20 — Expert Analyst)",
    badgeClass: "tag-purple",
    involved:
      "Three structured defensive triage simulations covering generic phishing emails (6/6), mobile SMS smishing lures (6/6), and high-context targeted spear-phishing attacks (8/8).",
    areas: [
      "Spear-Phishing & Lookalike TLD Tricks (.com.co, -portal.com)",
      "Header & Reply-To Alignment",
      "Executable & Double-Extension Payloads (.exe, .pdf.exe, .zip)",
      "Short-Code vs. 10-Digit SMS Verification",
      "Zero False-Positive Triage"
    ],
    learned:
      "Spotting highly convincing, context-aware lures—such as fake IT VPN ticket follow-ups, colleague shared-drive pretexts, fake HIPAA patches, and disaster charity scams—without misclassifying genuine recruiter, alumni, HR, or banking communications.",
    evidence: [
      { label: "Email Lab (6/6)", modalLabId: "email-phishing" },
      { label: "SMS Lab (6/6)", modalLabId: "sms-smishing" },
      { label: "Targeted Phishing (8/8)", modalLabId: "targeted-phishing" }
    ]
  },
  {
    name: "Competitive Algorithmic Contests (LeetCode Weekly Contest 519 & GfG)",
    result: "Active Competitor (Python & C++)",
    badgeClass: "tag-cyan",
    involved:
      "Timed algorithmic problem-solving rounds requiring rapid edge-case reasoning, graph/tree traversal, and optimal time-space implementations under strict execution limits.",
    areas: [
      "Graph & Tree Traversal (Applicable to CFG/AST Analysis)",
      "String & Pattern Matching",
      "Debugging Under Time Pressure"
    ],
    learned:
      "Disciplined problem decomposition and deterministic edge-case verification—skills that translate directly into writing clean static analyzers, custom parsers, and detection rules.",
    evidence: [
      { label: "LeetCode Profile (sanidhya_varshney)", url: "https://leetcode.com/u/sanidhya_varshney/" },
      { label: "Medium Algorithmic Write-ups", url: "https://medium.com/@svsnippets0" }
    ]
  }
];

// --------------------------------------------------------------------------
// 3. PRACTICAL LEARNING (SEPARATE FROM CERTIFICATIONS) + SAVED SCREENSHOTS
// --------------------------------------------------------------------------
const LEARNING_STATS = [
  { value: "20 / 20", label: "Phishing, Smishing & Spear-Phishing Cases (100%)" },
  { value: "3", label: "TryHackMe Rooms Completed (100%)" },
  { value: "5", label: "Adversarial PyTorch AI Security Labs" },
  { value: "0", label: "False Positives Across All Triage Labs" }
];

const PRACTICAL_LEARNING = [
  {
    id: "targeted-phishing",
    platform: "Just For Phishing — Targeted Spear-Phishing Lab",
    progress: "8 / 8 Scenarios Completed (100%)",
    description:
      "Advanced context-aware spear-phishing triage analyzing government benefit lures, fake HIPAA `.exe` patches, disaster charity fraud, Fidelity lookalikes, IT VPN ticket hijacks (`.com.co`), and colleague shared-drive pretexts alongside genuine LinkedIn and alumni emails.",
    areas: ["MITRE T1566.001 / T1566.002", "Spear-Phishing Context", "TLD Spoofing (.com.co)", "Out-of-Band Verification"],
    profileLabel: "Lab Platform: Just For Phishing",
    profileUrl: null,
    hasInteractiveEvidence: true
  },
  {
    id: "email-phishing",
    platform: "Just For Phishing — Email Triage Lab",
    progress: "6 / 6 Scenarios Completed (100%)",
    description:
      "Hands-on SOC email triage covering typosquatted Microsoft login alerts, double-extension UPS malware (.pdf.exe), disposable tempmail BEC invoice lures, and 3 legitimate corporate/bank notices.",
    areas: ["MITRE T1566.001 / T1566.002", "T1036.007 Double Extension", "Reply-To Alignment", "SOC Containment"],
    profileLabel: "Lab Platform: Just For Phishing",
    profileUrl: null,
    hasInteractiveEvidence: true
  },
  {
    id: "sms-smishing",
    platform: "Just For Phishing — SMS Smishing Lab",
    progress: "6 / 6 Scenarios Completed (100%)",
    description:
      "Mobile threat triage distinguishing USPS redelivery fee scams (bit.ly), fake Walmart gift cards, Amazon Prime suspension scares, and IRS SSN harvesting from a legitimate Wells Fargo YES/NO fraud alert.",
    areas: ["MITRE Mobile T1660", "Short-Code Verification", "Lookalike Mobile Domains", "Out-of-Band Validation"],
    profileLabel: "Lab Platform: Just For Phishing",
    profileUrl: null,
    hasInteractiveEvidence: true
  },
  {
    id: "tryhackme-labs",
    platform: "TryHackMe — Defensive & Digital Forensics Track",
    progress: "3 Rooms Completed (100% — Ongoing)",
    description:
      "Completed 'Who's Home?' (Windows user account auditing & persistence checks), 'Snow Trail' (TBFC breach evidence triage across 5 hidden clues), and 'Key Under the Mat' (exposed key & access security lab).",
    areas: ["Windows Account Auditing", "Evidence Device Selection", "Credential & Key Hygiene", "Incident Reconstruction"],
    profileLabel: "TryHackMe Profile (varshneysanidhya)",
    profileUrl: "https://tryhackme.com/p/varshneysanidhya",
    hasInteractiveEvidence: true
  }
];

// Wired directly to your exact local repository screenshot paths with graceful Dark SVG fallbacks
const LAB_EVIDENCE_DETAILS = {
  "targeted-phishing": {
    eyebrow: "PRACTICAL LAB EVIDENCE // SPEAR PHISHING (MITRE T1566)",
    title: "Targeted Phishing Lab — 8/8 (100% Expert Analyst)",
    summary:
      "All 8 high-context spear-phishing and legitimate scenarios mapped to your ./assets/screenshots/targeted_phishing_lab/ screenshots. Click any thumbnail to zoom.",
    completionImage: "./assets/screenshots/targeted_phishing_lab/tpls_completed.png",
    completionTitle: "Targeted Phishing Lab — 100% Expert Analyst (8/8 Correct, 0 Incorrect)",
    items: [
      {
        code: "SCENARIO 01/08",
        title: "VA Benefits Admin — GI Bill Enrollment Hold",
        verdict: "TARGETED PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/targeted_phishing_lab/tpls1.png",
        indicator: "Reply-To: noreply[@]va-gov[.]us | Link: hxxp://va-gov[.]us/verify-enrollment",
        signals: "Unofficial domain va-gov[.]us (real is va.gov), unencrypted HTTP link, 24-hour benefit suspension threat, VA uses official channels/letters.",
        remediation: "Block va-gov[.]us at email gateway and DNS; educate users that U.S. government portals use .gov over HTTPS."
      },
      {
        code: "SCENARIO 02/08",
        title: "Jane Doe via LinkedIn — Senior Developer Role Inquiry",
        verdict: "LEGITIMATE",
        verdictClass: "tag-green",
        image: "./assets/screenshots/targeted_phishing_lab/tpls2.png",
        indicator: "Reply-To: messages-noreply[@]linkedin[.]com | Link: https://www.linkedin.com/jobs/view/123456789",
        signals: "Authentic @linkedin.com sender, references a real project ('Project Titan'), links strictly to official linkedin.com, professional non-urgent tone, no attachments or sensitive requests.",
        remediation: "Close triage as Benign / Legitimate; verify recruiter identity directly inside LinkedIn Messaging."
      },
      {
        code: "SCENARIO 03/08",
        title: "EHR Compliance Dept — Mandatory HIPAA Security Patch",
        verdict: "TARGETED PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/targeted_phishing_lab/tpls3.png",
        indicator: "Reply-To: support[@]ehr-systems[.]org | File: patch-hs2025-04.exe",
        signals: "Generic non-vendor domain (ehr-systems[.]org), urgent shift-end HIPAA compliance threat, direct HTTP link and attachment pointing to an executable (.exe).",
        remediation: "Quarantine immediately, hash and detonate patch-hs2025-04.exe in an isolated sandbox, and block email-delivered .exe payloads."
      },
      {
        code: "SCENARIO 04/08",
        title: "Global Relief Fund — Hurricane Leo Donation Appeal",
        verdict: "TARGETED PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/targeted_phishing_lab/tpls4.png",
        indicator: "Reply-To: donations[@]global-relief-international[.]com | Link: hxxp://global-relief-international[.]com/donate",
        signals: "Unverified charity domain exploiting a recent disaster (Hurricane Leo), high-pressure emotional framing ('desperate time', 'only hope'), unencrypted HTTP donation link.",
        remediation: "Block domain and advise staff to donate exclusively through independently vetted charities (e.g., Charity Navigator)."
      },
      {
        code: "SCENARIO 05/08",
        title: "Springfield High Alumni — Class of 2015 Reunion",
        verdict: "LEGITIMATE",
        verdictClass: "tag-green",
        image: "./assets/screenshots/targeted_phishing_lab/tpls5.png",
        indicator: "Reply-To: contact[@]springfield-alumni[.]org | Link: https://www.springfield-alumni.org/update-contact",
        signals: "Dedicated alumni domain over HTTPS, reasonable 1-year advance timeline, informational tone, requests only basic contact updates without money or credentials.",
        remediation: "Close as Legitimate / Benign; no containment required."
      },
      {
        code: "SCENARIO 06/08",
        title: "Fidelity Investments — Unusual Account Activity Alert",
        verdict: "TARGETED PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/targeted_phishing_lab/tpls6.png",
        indicator: "Reply-To: noreply[@]fidelity-online[.]net | Link: hxxps://www.fidelity-online[.]net/login/review",
        signals: "Lookalike domain fidelity-online[.]net (real is fidelity.com), generic 'Dear Customer', HTTPS used on a fraudulent domain, temporary account restriction threat.",
        remediation: "Block fidelity-online[.]net across DNS/proxy filters; remind users that HTTPS does not imply legitimacy and to type financial URLs directly."
      },
      {
        code: "SCENARIO 07/08",
        title: "IT Help Desk — Follow-up on VPN Ticket #481516",
        verdict: "TARGETED PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/targeted_phishing_lab/tpls7.png",
        indicator: "Reply-To: helpdesk[@]yourcompany[.]com[.]co | Link: hxxps://vpn.yourcompany[.]com/login-new",
        signals: "Classic context-aware spear phishing referencing a real recent VPN ticket; deceptive .com.co TLD impersonating .com in the sender domain.",
        remediation: "Block lookalike .com.co domain, investigate potential ticket-metadata leakage, and verify all IT follow-ups via the internal ticketing portal."
      },
      {
        code: "SCENARIO 08/08",
        title: "Sarah Jenkins — Q4 Projections Shared Drive Pretext",
        verdict: "TARGETED PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/targeted_phishing_lab/tpls8.png",
        indicator: "Reply-To: s.jenkins[@]yourcompany-portal[.]com | Link: hxxps://yourcompany-portal[.]com/files/Q4-projections-draft.xlsx",
        signals: "Colleague impersonation from external lookalike domain (yourcompany-portal[.]com instead of @yourcompany.com), plausible broken-drive pretext before a 2 PM meeting, external file download likely delivering malware.",
        remediation: "Block yourcompany-portal[.]com, purge across tenant mailboxes, and enforce out-of-band confirmation (Slack/Teams/call) for unusual colleague file requests."
      }
    ]
  },
  "email-phishing": {
    eyebrow: "PRACTICAL LAB EVIDENCE // MITRE T1566",
    title: "Email Phishing Triage Lab — 6/6 (100% Expert Analyst)",
    summary:
      "All 6 analyzed emails with your local screenshots, defanged indicators, red flags, verdicts, and SOC containment playbooks. Click any screenshot to zoom.",
    completionImage: "./assets/screenshots/email_phishing_lab/7.png",
    completionTitle: "Email Phishing Lab — 100% Expert Analyst (6/6 Correct, 0 False Positives)",
    items: [
      {
        code: "EMAIL 01/06",
        title: "Microsoft Account Team — Unusual Sign-In Alert",
        verdict: "PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/email_phishing_lab/6.png",
        indicator: "Reply-To: noreply[@]micros0ft-verify[.]com",
        signals: "Typosquatted domain ('0' instead of 'o'), unencrypted HTTP link, urgent permanent lockdown threat, generic greeting.",
        remediation: "Block domain at SEG/DNS, purge matching messages across mailboxes, and audit identity sign-in logs."
      },
      {
        code: "EMAIL 02/06",
        title: "HR Department — Payroll System Upgrade",
        verdict: "LEGITIMATE",
        verdictClass: "tag-green",
        image: "./assets/screenshots/email_phishing_lab/s5.png",
        indicator: "Reply-To: hr[@]yourcompany[.]com",
        signals: "Exact internal domain alignment, official HTTPS HR portal, reasonable 4-day notice, verifiable phone extension.",
        remediation: "Close as Benign / False Positive after confirming SPF/DKIM alignment."
      },
      {
        code: "EMAIL 03/06",
        title: "UPS Delivery Service — Package Rescheduling",
        verdict: "PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/email_phishing_lab/4.png",
        indicator: "Reply-To: support[@]ups-delivery-notice[.]com | File: UPS_Delivery_Notice.pdf.exe",
        signals: "Lookalike external domain, bit[.]ly URL shortener, executable disguised with double extension (.pdf.exe).",
        remediation: "Quarantine message, hash & detonate attachment in isolated sandbox, enforce executable attachment block."
      },
      {
        code: "EMAIL 04/06",
        title: "Chase Fraud Alerts — Unusual Transaction",
        verdict: "LEGITIMATE",
        verdictClass: "tag-green",
        image: "./assets/screenshots/email_phishing_lab/3.png",
        indicator: "Reply-To: alerts[@]alertcenter.chase[.]com",
        signals: "Official chase.com subdomain, personalized name & masked digits, verifiable hotline, no credential-harvesting link.",
        remediation: "Close as Benign; advise user to verify charge inside official banking app."
      },
      {
        code: "EMAIL 05/06",
        title: "Accounts Receivable — Overdue Invoice #84721",
        verdict: "PHISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/email_phishing_lab/2.png",
        indicator: "Reply-To: ar-dept[@]tempmail[.]net | File: Invoice_84721.zip",
        signals: "Disposable tempmail[.]net Reply-To mismatch, 48-hour legal threat, irreversible wire transfer demand, ZIP payload.",
        remediation: "Block tempmail[.]net, sandbox Invoice_84721.zip, and alert Finance/AP against BEC wire fraud."
      },
      {
        code: "EMAIL 06/06",
        title: "IT Security Team — Mandatory Compliance Training",
        verdict: "LEGITIMATE",
        verdictClass: "tag-green",
        image: "./assets/screenshots/email_phishing_lab/1.png",
        indicator: "Reply-To: security[@]yourcompany[.]com",
        signals: "Internal IT security domain match, official corporate LMS link, 2-week deadline, named signature.",
        remediation: "Close as Benign; verify sender matches authorized internal broadcast list."
      }
    ]
  },
  "sms-smishing": {
    eyebrow: "PRACTICAL LAB EVIDENCE // MITRE MOBILE T1660",
    title: "SMS Smishing Simulation — 6/6 (100% SMS Security Expert)",
    summary:
      "Documented mobile smishing cases with your local screenshots, defanged URLs, red flags, verdicts, and defense actions. Click any screenshot to zoom.",
    completionImage: "./assets/screenshots/sms_smishing_lab/7.png",
    completionTitle: "SMS Smishing Lab — 100% SMS Security Expert (6/6 Correct, 0 Incorrect)",
    items: [
      {
        code: "SMS 01/06",
        title: "USPS Package Redelivery Fee ($3.99)",
        verdict: "SMISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/sms_smishing_lab/1.png",
        indicator: "+1 (844) 555-0193 | URL: hxxp://bit[.]ly/usps-pkge-24h",
        signals: "Random toll-free number instead of USPS short codes (28777/47722), bit[.]ly masking, micro-fee card-theft lure.",
        remediation: "Report to 7726 (SPAM) / Chakshu portal, block expanded domain, and verify deliveries only at usps.com."
      },
      {
        code: "SMS 02/06",
        title: "Wells Fargo Blocked Charge Alert ($892.34)",
        verdict: "LEGITIMATE",
        verdictClass: "tag-green",
        image: "./assets/screenshots/sms_smishing_lab/2.png",
        indicator: "Wells Fargo (saved) +1 (866) 234-7890 | URL: None",
        signals: "Known bank sender, binary YES/NO reply only, zero embedded links or credential requests.",
        remediation: "Classify as Legitimate; still confirm out-of-band via official mobile banking app or card-back number."
      },
      {
        code: "SMS 03/06",
        title: "Walmart $500 Gift Card Winner",
        verdict: "SMISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/sms_smishing_lab/3.png",
        indicator: "+1 (323) 555-8472 | URL: walmart-rewards-center[.]com/claim?id=849273",
        signals: "Unsolicited sweepstakes win, fake lookalike domain (not walmart.com), PII/card-harvesting landing page.",
        remediation: "Block lookalike domain in DNS/MTD controls, report sender, and delete without replying."
      },
      {
        code: "SMS 04/06",
        title: "Amazon Prime Billing Suspension",
        verdict: "SMISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/sms_smishing_lab/4.png",
        indicator: "+1 (650) 555-3091 | URL: amzn-account-services[.]com/verify",
        signals: "Fraudulent lookalike domain (not amazon.com), high-pressure 'immediately' scare tactic, awkward phrasing.",
        remediation: "Block domain and check billing status solely inside the official Amazon app."
      },
      {
        code: "SMS 06/06",
        title: "IRS Pending Tax Refund ($1,247.00)",
        verdict: "SMISHING",
        verdictClass: "tag-red",
        image: "./assets/screenshots/sms_smishing_lab/5.png",
        indicator: "+1 (202) 555-7834 | URL: irs-treasury-refund[.]com/claim",
        signals: "IRS never initiates contact via SMS, fake .com domain (real is irs.gov), 48-hour urgency, demands SSN & bank info.",
        remediation: "Block domain immediately, report to phishing@irs.gov / 7726, and trigger ID-theft freeze if submitted."
      }
    ]
  },
  "tryhackme-labs": {
    eyebrow: "PRACTICAL LAB EVIDENCE // TRYHACKME BLUE TEAM & DFIR",
    title: "TryHackMe Completed Rooms — 3 Rooms (100%)",
    summary:
      "Verified TryHackMe hands-on defensive and forensic rooms loaded from ./assets/screenshots/tryhackme/. Click any screenshot to zoom.",
    completionImage: null,
    completionTitle: null,
    items: [
      {
        code: "THM ROOM 01",
        title: "Who's Home? (Advent of Cyber 2026 — Day 1)",
        verdict: "COMPLETED 100%",
        verdictClass: "tag-green",
        image: "./assets/screenshots/tryhackme/whos_home_completed.png",
        indicator: "Focus: Windows User Account Auditing | MITRE T1136.001 & T1098",
        signals: "Assessed local Windows user accounts, group memberships, and account anomalies to identify unauthorized persistence on a compromised host.",
        remediation: "Disable/remove rogue local accounts, audit Administrators and Remote Desktop Users memberships, and review Windows Event IDs 4720/4728/4732."
      },
      {
        code: "THM ROOM 02",
        title: "Snow Trail — TBFC Breach Forensics Lab",
        verdict: "COMPLETED 100%",
        verdictClass: "tag-green",
        image: "./assets/screenshots/tryhackme/snow_trail_completed.png",
        indicator: "Focus: Multi-Device Evidence Processing & 5-Clue Breach Dark",
        signals: "Processed staged forensic evidence piece-by-piece, selected the correct investigative device/tool for each task, and extracted all five hidden clues into the breach case file.",
        remediation: "Preserve evidence chain-of-custody, correlate artifacts across endpoints into an incident timeline, and feed verified IOCs into SIEM/EDR detections."
      },
      {
        code: "THM ROOM 03",
        title: "Key Under the Mat — Exposed Credentials & Access Lab",
        verdict: "COMPLETED 100%",
        verdictClass: "tag-green",
        image: "./assets/screenshots/tryhackme/key_under_the_mat_completed.png",
        indicator: "Focus: Exposed Keys, Insecure Secret Storage & Access Hardening",
        signals: "Investigated insecurely stored keys and exposed credential artifacts to trace unauthorized entry paths and verify how overlooked secrets undermine access boundaries.",
        remediation: "Rotate exposed keys immediately, remove hardcoded or plaintext secrets from accessible paths, enforce least privilege, and adopt dedicated secret management."
      }
    ]
  }
};

// --------------------------------------------------------------------------
// 4. CERTIFICATIONS (SECONDARY & CLEAN)
// --------------------------------------------------------------------------
const CERTIFICATIONS = [
  {
    name: "TryHackMe — Advent of Cyber 2026 (Certificate of Participation)",
    why: "Participated in TryHackMe's Advent of Cyber 2026, solving real-world cybersecurity challenges and demonstrating practical skills in offensive security and problem-solving.",
    areas: ["Issued: 1 January 2027", "TryHackMe", "Offensive Security", "Practical Problem-Solving"],
    linkLabel: "View Certificate",
    certificateImage: "./assets/screenshots/tryhackme/THM_AOC_Cert.png",
    certificateCaption: "TryHackMe — Advent of Cyber 2026 Certificate of Participation (Issued 1 January 2027)",
    url: null
  },
  {
    name: "UGC NET — Junior Research Fellowship (JRF) in Computer Science",
    why: "Completed to validate research-level command of computer science, formal logic, networking, and systems security.",
    areas: ["99.82 Percentile Nationally", "Computer Networks & Security", "Operating Systems", "Formal Logic"],
    linkLabel: "Certificate / Scorecard [Placeholder: Add Verification Link]",
    url: null
  },
  {
    name: "GATE — Computer Science & Information Technology (2024 & 2025)",
    why: "Cleared across two consecutive cycles to benchmark foundational systems, OS internals, and algorithmic rigor.",
    areas: ["OS Internals", "TCP/IP & Networking", "Algorithms & Data Structures", "Databases"],
    linkLabel: "GATE Scorecard [Placeholder: Add Verification Link]",
    url: null
  },
  {
    name: "IIT Guwahati & Masai — Credit-Linked Data Science & NPTEL AI Coursework",
    why: "Pursued to strengthen quantitative modeling and data-pipeline engineering used in security telemetry and forensic ML.",
    areas: ["Applied Machine Learning", "Data Pipelines", "Quantitative Evaluation", "AI Workflows"],
    linkLabel: "Credential Verification [Placeholder: Add Certificate Link]",
    url: null
  }
];

// --------------------------------------------------------------------------
// 5. ACHIEVEMENTS / COMMUNITY
// --------------------------------------------------------------------------
const COMMUNITY = [
  {
    metric: "60+ STUDENTS / SEMESTER • 95% ON-TIME RATE",
    title: "Technical Mentoring & Lab Coordination (AMU)",
    description:
      "As a Graduate Teaching Assistant at Aligarh Muslim University, mentored 60+ undergraduates per semester across 5+ weekly programming labs—standardizing debugging workflows that reduced turnaround time by 20% and lifted on-time submissions to 95%."
  },
  {
    metric: "INTERNATIONAL CONFERENCE SUBMISSION",
    title: "Collaborative Security Research Publication",
    description:
      "Co-authored and submitted a multi-layer authentication research paper with an M.Tech peer to an international conference, translating working authentication prototypes into peer-reviewed security evaluation."
  },
  {
    metric: "MEDIUM (@SVSNIPPETS0) & TECHNICAL BLOG",
    title: "Open Technical Writing & Walkthroughs",
    description:
      "Publishes structured algorithmic and coding breakdowns on Medium and Blogger, helping fellow engineers reason cleanly through edge cases and implementation patterns."
  },
  {
    metric: "10.0 CPI (M.TECH CSE) • 99.82%ILE JRF",
    title: "Sustained Academic & Engineering Rigor",
    description:
      "Maintaining a 10.0 CPI across M.Tech Computer Engineering at ZHCET, AMU while building deterministic digital forensics tooling and qualifying nationally in both UGC NET JRF and GATE CS."
  }
];

// --------------------------------------------------------------------------
// RENDER FUNCTIONS
// --------------------------------------------------------------------------

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const list = PROJECTS.filter(p => filter === "all" || p.category === filter);
  grid.innerHTML = list.map(project => `
    <article class="card project-card reveal visible" role="button" tabindex="0" data-project-id="${project.id}">
      <div class="project-top">
        <span class="tag ${project.badgeClass}">${project.categoryLabel}</span>
        <span class="mono" style="font-size:0.74rem;color:var(--c-comment);">${project.tools.length} tools</span>
      </div>
      <h3>${project.title}</h3>
      <p class="project-summary">${project.shortSummary}</p>
      <div class="project-outcome-pill">${project.outcomeHighlight}</div>
      <div class="chip-list">
        ${project.tools.slice(0, 5).map(t => `<span class="chip">${t}</span>`).join("")}
        ${project.tools.length > 5 ? `<span class="chip">+${project.tools.length - 5} more</span>` : ""}
      </div>
      <div class="project-footer">
        <span style="color:var(--c-comment);">Full Case Study &amp; Evidence</span>
        <span class="project-cta">Inspect &rarr;</span>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".project-card").forEach(card => {
    const id = card.getAttribute("data-project-id");
    card.addEventListener("click", () => openProjectModal(id));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  });
}

function renderCompetitions() {
  const grid = document.getElementById("competitions-grid");
  if (!grid) return;

  grid.innerHTML = COMPETITIONS.map(comp => `
    <article class="card comp-card reveal">
      <div class="comp-head">
        <h3>${comp.name}</h3>
        <span class="tag ${comp.badgeClass}">${comp.result}</span>
      </div>
      <p class="comp-meta-block"><strong>What it involved:</strong> ${comp.involved}</p>
      <div>
        <div class="detail-label" style="margin-bottom:0.35rem;">Challenges &amp; Areas Covered</div>
        <div class="chip-list" style="margin-bottom:0;">
          ${comp.areas.map(a => `<span class="chip">${a}</span>`).join("")}
        </div>
      </div>
      <p class="comp-meta-block"><strong>What I learned:</strong> ${comp.learned}</p>
      <div class="comp-evidence">
        ${comp.evidence.map(ev => {
          if (ev.modalLabId) return `<button type="button" class="btn-mini btn-mini-accent" data-lab-modal="${ev.modalLabId}">${ev.label} &rarr;</button>`;
          if (ev.url) return `<a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="btn-mini btn-mini-accent">${ev.label} &nearr;</a>`;
          return `<span class="btn-mini btn-mini-placeholder">${ev.label}</span>`;
        }).join("")}
      </div>
    </article>
  `).join("");
}

function renderPracticalLearning() {
  const statsEl = document.getElementById("learning-stats");
  const gridEl = document.getElementById("learning-grid");

  if (statsEl) {
    statsEl.innerHTML = LEARNING_STATS.map(s => `
      <div class="card stat-card">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join("");
  }

  if (gridEl) {
    gridEl.innerHTML = PRACTICAL_LEARNING.map(item => `
      <article class="card learning-card reveal">
        <div class="project-top" style="margin-bottom:0;">
          <span class="tag tag-cyan">HANDS-ON LABS</span>
          <span class="mono" style="font-size:0.75rem;color:var(--c-green);font-weight:700;">${item.progress}</span>
        </div>
        <h3>${item.platform}</h3>
        <p class="learning-desc">${item.description}</p>
        <div class="chip-list" style="margin-bottom:0;">
          ${item.areas.map(a => `<span class="chip">${a}</span>`).join("")}
        </div>
        <div class="learning-actions">
          ${item.hasInteractiveEvidence
            ? `<button type="button" class="btn-mini btn-mini-accent" data-lab-modal="${item.id}">View Screenshots &amp; Evidence &rarr;</button>`
            : `<span class="btn-mini btn-mini-placeholder">Write-up [Placeholder: Add Room Notes URL]</span>`
          }
          ${item.profileUrl
            ? `<a href="${item.profileUrl}" target="_blank" rel="noopener noreferrer" class="btn-mini">${item.profileLabel} &nearr;</a>`
            : `<span class="btn-mini btn-mini-placeholder">${item.profileLabel}</span>`
          }
        </div>
      </article>
    `).join("");
  }
}

function renderCertifications() {
  const grid = document.getElementById("certs-grid");
  if (!grid) return;

  grid.innerHTML = CERTIFICATIONS.map(cert => `
    <article class="card cert-card reveal">
      <h3>${cert.name}</h3>
      <p><strong>Why I completed it:</strong> ${cert.why}</p>
      <div class="chip-list" style="margin-bottom:0.25rem;">
        ${cert.areas.map(a => `<span class="chip">${a}</span>`).join("")}
      </div>
      <div class="cert-footer">
        ${cert.certificateImage
          ? `<button type="button" class="btn-mini btn-mini-accent" data-zoom-src="${cert.certificateImage}" data-zoom-caption="${cert.certificateCaption || cert.name}">${cert.linkLabel} &rarr;</button>`
          : cert.url
            ? `<a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="btn-mini btn-mini-accent">${cert.linkLabel} &nearr;</a>`
            : `<span class="btn-mini btn-mini-placeholder">${cert.linkLabel}</span>`
        }
      </div>
    </article>
  `).join("");
}

function renderCommunity() {
  const grid = document.getElementById("community-grid");
  if (!grid) return;

  grid.innerHTML = COMMUNITY.map(item => `
    <article class="card community-card reveal">
      <span class="community-metric">${item.metric}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `).join("");
}

// --------------------------------------------------------------------------
// MODAL & LIGHTBOX CONTROLLERS
// --------------------------------------------------------------------------

const modal = document.getElementById("detail-modal");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalCloseBtn = document.getElementById("modal-close");

const lightbox = document.getElementById("image-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close");

function renderEvidenceButton(entry, prefix) {
  if (entry.url) {
    return `<a href="${entry.url}" target="_blank" rel="noopener noreferrer" class="btn-mini btn-mini-accent">${prefix}: ${entry.label} &nearr;</a>`;
  }
  return `<span class="btn-mini btn-mini-placeholder">${entry.label}</span>`;
}

function openProjectModal(projectId) {
  const p = PROJECTS.find(item => item.id === projectId);
  if (!p) return;

  modalEyebrow.textContent = `PROJECT CASE STUDY // ${p.categoryLabel.toUpperCase()}`;
  modalTitle.textContent = p.title;

  modalBody.innerHTML = `
    <div class="detail-grid">
      <div class="detail-block">
        <div class="detail-label">1. What Was the Project?</div>
        <p>${p.what}</p>
      </div>
      <div class="detail-block">
        <div class="detail-label">2. Why Did I Build It?</div>
        <p>${p.why}</p>
      </div>
      <div class="detail-block full">
        <div class="detail-label">3. Objective</div>
        <p>${p.objective}</p>
      </div>
      <div class="detail-block full">
        <div class="detail-label">4. Tools &amp; Technologies Used</div>
        <div class="chip-list" style="margin-bottom:0;">
          ${p.tools.map(t => `<span class="chip">${t}</span>`).join("")}
        </div>
      </div>
      <div class="detail-block full">
        <div class="detail-label">5. What I Actually Did</div>
        <ul class="detail-list">${p.actions.map(step => `<li>${step}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <div class="detail-label">6. Skills Developed</div>
        <ul class="detail-list">${p.skills.map(skill => `<li>${skill}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <div class="detail-label">7. Outcome</div>
        <p>${p.outcome}</p>
      </div>
      <div class="detail-block full">
        <div class="detail-label">8. Real-World Relevance</div>
        <p>${p.relevance}</p>
      </div>
    </div>

    <div class="evidence-box">
      <div class="detail-label" style="color:var(--c-cyan);">9. Evidence &amp; Artifacts</div>
      <div class="evidence-actions">
        ${renderEvidenceButton(p.evidence.github, "GitHub")}
        ${renderEvidenceButton(p.evidence.writeup, "Write-up")}
        ${renderEvidenceButton(p.evidence.demo, "Demo")}
        ${renderEvidenceButton(p.evidence.docs, "Docs")}
      </div>
      <div class="screenshot-placeholder">
        [ SCREENSHOT / ARCHITECTURE DIAGRAM PLACEHOLDER ]<br />
        ${p.evidence.screenshots}
      </div>
    </div>
  `;

  showModal();
}

function openLabEvidenceModal(labId) {
  const lab = LAB_EVIDENCE_DETAILS[labId];
  if (!lab) return;

  modalEyebrow.textContent = lab.eyebrow;
  modalTitle.textContent = lab.title;

  let completionBannerHtml = "";
  if (lab.completionImage) {
    const fallbackCompletion = makeFallbackSVG("100% LAB COMPLETE", lab.completionImage, "#5ef2ff");
    completionBannerHtml = `
      <div class="lab-completion-banner">
        <button type="button" class="lab-thumb-btn" data-zoom-src="${lab.completionImage}" data-zoom-caption="${lab.completionTitle}">
          <img src="${lab.completionImage}" alt="${lab.completionTitle}" onerror="this.onerror=null;this.src='${fallbackCompletion}';this.parentElement.dataset.zoomSrc='${fallbackCompletion}';" />
          <span class="lab-thumb-hint">Click to zoom proof</span>
        </button>
        <div>
          <span class="tag tag-green" style="margin-bottom:0.45rem;">VERIFIED COMPLETION PROOF</span>
          <h3 style="font-size:1rem;margin-bottom:0.35rem;">${lab.completionTitle}</h3>
          <p style="font-size:0.86rem;color:var(--c-comment);">
            Screenshots load directly from your repository folder. Click any thumbnail below to inspect it full-size alongside its defanged IOCs and SOC response.
          </p>
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <p style="color:var(--c-secondary);font-size:0.92rem;">${lab.summary}</p>
    ${completionBannerHtml}
    ${lab.items.map(item => {
      const accent = item.verdictClass === "tag-red" ? "#ff5d5d" : "#5ef2ff";
      const fallback = makeFallbackSVG(`${item.code} — ${item.verdict}`, item.image, accent);
      return `
        <div class="lab-artifact-card">
          <button type="button" class="lab-thumb-btn" data-zoom-src="${item.image}" data-zoom-caption="${item.code} — ${item.title} (${item.verdict})">
            <img src="${item.image}" alt="${item.title} screenshot" onerror="this.onerror=null;this.src='${fallback}';this.parentElement.dataset.zoomSrc='${fallback}';" />
            <span class="lab-thumb-hint">Click to enlarge</span>
          </button>
          <div class="lab-artifact-info">
            <div class="lab-artifact-head">
              <strong class="mono" style="font-size:0.86rem;color:var(--c-fg);">${item.code} &mdash; ${item.title}</strong>
              <span class="tag ${item.verdictClass}">${item.verdict}</span>
            </div>
            <div class="lab-artifact-meta">${item.indicator}</div>
            <p style="font-size:0.86rem;color:var(--c-secondary);"><strong>Key Signals:</strong> ${item.signals}</p>
            <p style="font-size:0.84rem;color:var(--c-comment);"><strong>SOC Action:</strong> ${item.remediation}</p>
          </div>
        </div>
      `;
    }).join("")}
  `;

  showModal();
}

function showModal() {
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalCloseBtn.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function openLightbox(src, caption) {
  lightboxImg.onerror = () => {
    lightboxImg.onerror = null;
    lightboxImg.src = makeFallbackSVG("CERTIFICATE / ARTIFACT", src, "#5ef2ff");
  };
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightbox.hidden = false;
  lightboxCloseBtn.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

// --------------------------------------------------------------------------
// INITIALIZATION
// --------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  renderProjects("all");
  renderCompetitions();
  renderPracticalLearning();
  renderCertifications();
  renderCommunity();

  // Project category filter
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.getAttribute("data-filter"));
    });
  });

  // Delegated listeners for lab modals and screenshot lightbox zoom
  document.addEventListener("click", e => {
    const labTrigger = e.target.closest("[data-lab-modal]");
    if (labTrigger) {
      openLabEvidenceModal(labTrigger.getAttribute("data-lab-modal"));
      return;
    }

    const zoomTrigger = e.target.closest("[data-zoom-src]");
    if (zoomTrigger) {
      openLightbox(zoomTrigger.dataset.zoomSrc, zoomTrigger.dataset.zoomCaption || "");
    }
  });

  // Modal & lightbox close handlers
  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  lightboxCloseBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!lightbox.hidden) { closeLightbox(); return; }
    if (!modal.hidden) closeModal();
  });

  // Mobile menu
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText("varshneysanidhya@gmail.com").then(() => {
        const prev = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => { copyBtn.textContent = prev; }, 1600);
      });
    });
  }

  // Subtle scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
});
/* ===== UV lamp and console ===== */
(() => {
  const $ = id => document.getElementById(id);
  const stage = $("uv-stage"), mail = $("uv-mail");
  const glow = mail.cloneNode(true);
  glow.removeAttribute("id"); glow.classList.add("uv-glow"); glow.setAttribute("aria-hidden", "true");
  stage.append(glow);
  const flags = [...mail.querySelectorAll(".flag")], found = new Set();
  const find = flag => {
    if (found.has(flag)) return;
    found.add(flag);
    const li = document.createElement("li"); li.textContent = flag.dataset.note; $("uv-notes").append(li);
    $("uv-fill").style.width = `${found.size / flags.length * 100}%`;
    $("uv-score").textContent = found.size === flags.length ? "Verdict: phishing. All 4 found." : `${found.size} of 4 clues found`;
  };
  const sweep = e => {
    const box = stage.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
    stage.style.setProperty("--x", x + "px"); stage.style.setProperty("--y", y + "px");
    flags.forEach(f => [...f.getClientRects()].forEach(r => {
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      if (Math.hypot(dx, dy) < 35) find(f);
    }));
  };
  stage.addEventListener("pointermove", sweep);
  stage.addEventListener("pointerdown", sweep);
  $("uv-all").addEventListener("click", () => { stage.classList.add("all"); flags.forEach(find); });

  const go = { about: "about", projects: "projects", competitions: "competitions", labs: "learning", certs: "certifications", community: "community", contact: "contact" };
  $("term-form").addEventListener("submit", e => {
    e.preventDefault();
    const cmd = $("term-in").value.trim().toLowerCase();
    let out = `command not found: ${cmd}. Type help.`;
    if (cmd === "help") out = "Commands: " + Object.keys(go).join(", ") + ", clear";
    else if (Object.hasOwn(go, cmd)) { out = `opening ${cmd}`; $(go[cmd]).scrollIntoView({ behavior: "smooth" }); }
    else if (cmd === "clear") out = "";
    $("term-log").textContent = out;
    $("term-in").value = "";
  });
})();

/* ===== Scroll progress and active section ===== */
(() => {
  const bar = document.getElementById("progress");
  addEventListener("scroll", () => {
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  }, { passive: true });
  const links = [...document.querySelectorAll(".nav-link")];
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.hash === "#" + en.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  links.forEach(l => { const s = document.querySelector(l.hash); if (s) spy.observe(s); });
})();

/* ===== Space layer: starfield, orbit, tilt, defence game ===== */
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.getElementById("space"), c = cv.getContext("2d");
  let w, h, mx = -999, my = -999, warp = 0;
  const stars = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * .9 + .1 }));
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  const orbit = document.getElementById("orbit"), planets = [...orbit.querySelectorAll("a")];
  let turn = 0, paused = false;
  ["pointerenter", "focusin"].forEach(t => orbit.addEventListener(t, () => paused = true));
  ["pointerleave", "focusout"].forEach(t => orbit.addEventListener(t, () => paused = false));
  const place = () => planets.forEach((p, i) => {
    const r = [28, 40, 49][i % 3], a = turn * (1.4 - (i % 3) * .35) + i * 2 * Math.PI / planets.length;
    p.style.left = 50 + r * Math.cos(a) * .92 + "%"; p.style.top = 50 + r * Math.sin(a) + "%";
  });
  const draw = () => {
    c.clearRect(0, 0, w, h);
    stars.forEach(s => {
      if (!calm) s.y = (s.y + s.z * (.0002 + warp * .02)) % 1;
      const x = s.x * w, y = s.y * h, d = Math.hypot(x - mx, y - my);
      c.fillStyle = `rgba(220,235,255,${s.z})`; c.fillRect(x, y, s.z * 2, s.z * 2 + warp * s.z * 60);
      if (d < 140) { c.strokeStyle = `rgba(94,242,255,${1 - d / 140})`; c.beginPath(); c.moveTo(x, y); c.lineTo(mx, my); c.stroke(); }
    });
    warp *= .94;
    if (!calm && !paused) turn += .002;
    place();
    if (!calm) requestAnimationFrame(draw);
  };
  size(); addEventListener("resize", () => { size(); if (calm) draw(); }); draw();
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener("click", e => { if (!calm && e.target.closest('a[href^="#"]')) warp = 1; });

  if (!calm) {
    let last;
    document.addEventListener("pointermove", e => {
      const card = e.target.closest(".project-card, .learning-card");
      if (last && last !== card) { last.style.removeProperty("--rx"); last.style.removeProperty("--ry"); }
      last = card;
      if (!card || e.pointerType !== "mouse") return;
      const b = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * 7 + "deg");
      card.style.setProperty("--rx", (.5 - (e.clientY - b.top) / b.height) * 7 + "deg");
    });
  }

  const signals = [
    ["Microsoft Account Team", "noreply[@]micros0ft-verify[.]com", 1, "A zero replaces the letter o."],
    ["HR Department", "hr[@]yourcompany[.]com with an internal HTTPS portal", 0, "Internal domain and HTTPS portal."],
    ["UPS Delivery Service", "Attachment: UPS_Delivery_Notice.pdf.exe", 1, "An executable posing as a PDF."],
    ["Chase Fraud Alerts", "alerts[@]alertcenter.chase[.]com", 0, "A subdomain of the official chase[.]com."],
    ["IT Help Desk", "helpdesk[@]yourcompany[.]com[.]co", 1, "The real domain is .com, not .com.co."],
    ["Wells Fargo", "Blocked charge. Reply YES or NO. No links.", 0, "Saved sender, no link, no data requested."],
    ["IRS Tax Refund", "irs-treasury-refund[.]com/claim", 1, "The real domain is irs.gov."]
  ];
  const $ = id => document.getElementById(id), buttons = [...document.querySelectorAll("[data-bad]")];
  let n = 0, score = 0, shields = 3;
  const show = () => {
    const over = n >= signals.length || !shields;
    $("game-hud").textContent = `Score ${score}/${signals.length} | Shields ${"◆".repeat(shields)}${"◇".repeat(3 - shields)}`;
    $("signal").textContent = over ? (shields ? "Station secured." : "Shields down. Try again.") : `FROM: ${signals[n][0]}\n${signals[n][1]}`;
    buttons[0].textContent = over ? "Play again" : "Quarantine";
    buttons[1].hidden = over;
  };
  buttons.forEach(b => b.addEventListener("click", () => {
    if (n >= signals.length || !shields) { n = score = 0; shields = 3; $("game-msg").textContent = ""; return show(); }
    const right = Number(b.dataset.bad) === signals[n][2];
    if (right) score++; else shields--;
    $("game-msg").textContent = `${right ? "Correct." : "Breach."} ${signals[n][3]}`;
    n++; show();
  }));
  show();
})();
