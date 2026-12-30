# 🛡️ Sanidhya Varshney — Cybersecurity & Digital Forensics Project Hub

[![Live Portfolio](https://img.shields.io/badge/Live%20Hub-sanidhya12345.github.io-bd93f9?style=for-the-badge&logo=github)](https://sanidhya12345.github.io) [![Focus](https://img.shields.io/badge/Focus-DFIR%20%7C%20Blue%20Team%20%7C%20AppSec-50fa7b?style=for-the-badge)](#) [![Triage Accuracy](https://img.shields.io/badge/Triage%20Labs-20%2F20%20(100%25)-8be9fd?style=for-the-badge)](#completed-practical-labs) [![TryHackMe](https://img.shields.io/badge/TryHackMe-3%20Rooms%20(100%25)-ff79c6?style=for-the-badge)](#tryhackme-defensive--forensics-rooms)

Welcome to my **Cybersecurity & Digital Forensics Project Hub**.

👉 **Explore the live interactive portfolio:** **<https://sanidhya12345.github.io>**

---

## 🔍 Featured Security & Forensics Projects

1. **req2code — Requirements-to-Code Conformance Verification** *(Software Digital Forensics)*: Deterministic AST/CFG, Semgrep, and Docker dynamic interrogation (`strace`, `tcpdump`, `mitmproxy`) pipeline detecting undocumented logic bombs, sandbox evasion, and covert C2 behavior.
2. **Multi-Feature Image Forgery Detection & Localization** *(Media Forensics)*: Four-branch CNN (RGB, ELA, SRM Noise, DCT) + XGBoost + U-Net + Grad-CAM web platform achieving 92%+ accuracy and 70% faster manual review.
3. **Novel Sequence-Based Graphical Authentication Scheme** *(Auth Security)*: Expanded credential space (>10⁶ sequences) achieving a 0% breach rate across 1,000+ simulated brute-force trials.
4. **Adversarial AI & Model Security Evaluation Suite** *(AI Security)*: Modular PyTorch labs covering FGSM/PGD evasion, backdoor data poisoning, model extraction, transferability, and adversarial training.
5. **Production Bot Mitigation & Fraud Verification Pipeline** *(Anti-Fraud)*: Account-verification and Google reCAPTCHA hardening reducing abusive bot traffic by 60% and spam listings by 40%.
6. **Real-Time Edge ANPRS on Raspberry Pi** *(Edge IoT)*: YOLOv8 + Tesseract OCR + Hugging Face classifier logging 1,000+ timestamped detections to MongoDB Atlas.

---

## 🧪 Completed Practical Labs

| Track | Lab Title | Category | MITRE Mapping | Score / Status |
| :---: | :--- | :--- | :--- | :---: |
| **01** | [Targeted Spear-Phishing Lab](#lab-01-targeted-spear-phishing-88--100) | Advanced Spear-Phishing Triage | `T1566.001`, `T1566.002` | **100% (8/8 — Expert Analyst)** |
| **02** | [Email Phishing Detection & Artifact Analysis](#lab-02-email-phishing-triage-66--100) | SOC Email Triage | `T1566.001`, `T1566.002`, `T1036.007` | **100% (6/6 — Expert Analyst)** |
| **03** | [SMS Smishing Detection & Mobile Analysis](#lab-03-sms-smishing-simulation-66--100) | Mobile & SMS Triage | `Mobile T1660` | **100% (6/6 — SMS Security Expert)** |
| **04** | [TryHackMe Defensive & Forensics Rooms](#tryhackme-defensive--forensics-rooms) | Endpoint, Breach Forensics & Access Hygiene | `T1136.001`, `T1098` | **3 Rooms Completed (100%)** |

---

### Lab 01: Targeted Spear-Phishing (8/8 — 100%)

**Platform:** Just For Phishing | **Screenshots:** `assets/screenshots/targeted_phishing_lab/`

| Scenario | Claimed Sender | Defanged Key Indicator | Verdict |
| :---: | :--- | :--- | :---: |
| **01** | VA Benefits Admin | `noreply[@]va-gov[.]us`, `hxxp://va-gov[.]us/verify-enrollment` | 🔴 **Targeted Phishing** |
| **02** | Jane Doe via LinkedIn | `messages-noreply[@]linkedin[.]com` (official LinkedIn job URL) | 🟢 **Legitimate** |
| **03** | EHR Compliance Dept | `support[@]ehr-systems[.]org`, `patch-hs2025-04.exe` | 🔴 **Targeted Phishing** |
| **04** | Global Relief Fund | `donations[@]global-relief-international[.]com` (disaster scam) | 🔴 **Targeted Phishing** |
| **05** | Springfield High Alumni | `contact[@]springfield-alumni[.]org` (HTTPS, 1-year notice) | 🟢 **Legitimate** |
| **06** | Fidelity Investments | `noreply[@]fidelity-online[.]net` (lookalike financial domain) | 🔴 **Targeted Phishing** |
| **07** | IT Help Desk | `helpdesk[@]yourcompany[.]com[.]co` (`.com.co` VPN ticket lure) | 🔴 **Targeted Phishing** |
| **08** | Sarah Jenkins | `s.jenkins[@]yourcompany-portal[.]com` (external `.xlsx` pretext) | 🔴 **Targeted Phishing** |

---

### Lab 02: Email Phishing Triage (6/6 — 100%)

**Platform:** Just For Phishing | **Screenshots:** `assets/screenshots/email_phishing_lab/`

| Sample | Claimed Sender | Defanged Reply-To / Key Indicator | Verdict |
| :---: | :--- | :--- | :---: |
| **01** | Microsoft Account Team | `noreply[@]micros0ft-verify[.]com` (`0` for `o`, HTTP link) | 🔴 **Phishing** |
| **02** | HR Department | `hr[@]yourcompany[.]com` (internal HTTPS HR portal) | 🟢 **Legitimate** |
| **03** | UPS Delivery Service | `support[@]ups-delivery-notice[.]com`, `UPS_Delivery_Notice.pdf.exe` | 🔴 **Phishing** |
| **04** | Chase Fraud Alerts | `alerts[@]alertcenter.chase[.]com` (official subdomain) | 🟢 **Legitimate** |
| **05** | Accounts Receivable | `ar-dept[@]tempmail[.]net`, `Invoice_84721.zip` (BEC wire lure) | 🔴 **Phishing** |
| **06** | IT Security Team | `security[@]yourcompany[.]com` (official corporate LMS) | 🟢 **Legitimate** |

---

### Lab 03: SMS Smishing Simulation (6/6 — 100%)

**Platform:** Just For Phishing | **Screenshots:** `assets/screenshots/sms_smishing_lab/`

| Sample | Claimed Sender | Defanged Indicator / URL | Verdict |
| :---: | :--- | :--- | :---: |
| **01** | USPS (Unknown) | `hxxp://bit[.]ly/usps-pkge-24h` ($3.99 redelivery fee scam) | 🔴 **Smishing** |
| **02** | Wells Fargo (Saved) | No links; simple `YES / NO` verification for blocked charge | 🟢 **Legitimate** |
| **03** | Walmart Prize Scam | `walmart-rewards-center[.]com/claim?id=849273` ($500 lure) | 🔴 **Smishing** |
| **04** | Amazon Prime Alert | `amzn-account-services[.]com/verify` (billing suspension scare) | 🔴 **Smishing** |
| **06** | IRS Tax Refund | `irs-treasury-refund[.]com/claim` (SSN & bank info theft) | 🔴 **Smishing** |

---

### TryHackMe Defensive & Forensics Rooms

**Profile:** [tryhackme.com/p/varshneysanidhya](https://tryhackme.com/p/varshneysanidhya) | **Screenshots:** `assets/screenshots/tryhackme/`

* **Who's Home? (Advent of Cyber 2026 — Day 1):** Completed 100% — Windows user account auditing and local persistence investigation (`T1136.001`, `T1098`).
* **Snow Trail (TBFC Breach Forensics Lab):** Completed 100% — Multi-device evidence processing and extracting five hidden breach clues into an incident case file.
* **Key Under the Mat:** Completed 100% — Exposed keys, insecure secret storage investigation, and access hardening.

---

## 📁 Repository Structure

```text
sanidhya12345.github.io/
├── index.html                               # Static Dracula Cybersecurity Project Hub
├── style.css                                # Official Dracula Theme (Pure Vanilla CSS)
├── script.js                                # Interactive Case Studies, Lab Modals & Zoom Lightbox
├── README.md                                # Repository documentation & lab summary
└── assets/
    └── screenshots/
        ├── email_phishing_lab/              # Email Phishing Lab (1.png – 4.png, s5.png, 6.png, 7.png)
        ├── sms_smishing_lab/                # SMS Smishing Lab (1.png – 5.png, 7.png)
        ├── targeted_phishing_lab/           # Targeted Phishing Lab (tpls1.png – tpls8.png, tpls_completed.png)
        └── tryhackme/                       # TryHackMe proofs (whos_home_completed.png, snow_trail_completed.png, key_under_the_mat_completed.png)
```

---

## ⚠️ Safety & Ethics Notice

All malicious domains, email addresses, and URLs documented in this repository are **defanged** (`hxxp://`, `[.]`, `[@]`) to prevent accidental clicks. All exercises were performed strictly in authorized simulated training environments for defensive security education.

---

## 📫 Connect

* **Portfolio:** <https://sanidhya12345.github.io>
* **GitHub:** <https://github.com/sanidhya12345>
* **TryHackMe:** <https://tryhackme.com/p/varshneysanidhya>
* **LinkedIn:** [Sanidhya Varshney](https://www.linkedin.com/in/sanidhya-varshney-33489b190/)
* **Email:** varshneysanidhya@gmail.com
