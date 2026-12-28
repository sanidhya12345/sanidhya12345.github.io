# 🛡️ Sanidhya Varshney — Cyber Defender & DFIR Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-sanidhya12345.github.io-00e5ff?style=for-the-badge&logo=github)](https://sanidhya12345.github.io) [![Focus](https://img.shields.io/badge/Focus-Blue%20Team%20%7C%20SOC%20%7C%20DFIR-10b981?style=for-the-badge)](#) [![Labs Completed](https://img.shields.io/badge/Labs%20Completed-2-f59e0b?style=for-the-badge)](#completed-security-labs)

Welcome to my **Cybersecurity & Digital Forensics Lab Portfolio**, hosted directly on GitHub Pages. This repository documents my hands-on defensive security exercises, threat triage investigations, Indicators of Compromise (IOCs), MITRE ATT&CK mappings, and recommended SOC remediation playbooks.

👉 **Explore the interactive portfolio & Artifact Inspector live:** **<https://sanidhya12345.github.io>**

---

## 👨‍💻 About Me

* **Education:** M.Tech in Computer Engineering, Aligarh Muslim University (10.0 CPI) | B.Tech CSE, GLA University Mathura (8.75 CPI)
* **Credentials:** UGC NET JRF (99.82 Percentile, CS) | GATE CS Qualified (2024 & 2025)
* **Core Focus:** SOC Triage, Phishing & Smishing Analysis, Digital Media Forensics, Anti-Fraud Engineering, and Applied AI Security.

---

## 🧪 Completed Security Labs

| Lab # | Lab Title | Category | MITRE Mapping | Score / Result |
| :---: | :--- | :--- | :--- | :---: |
| **01** | [Email Phishing Detection & Artifact Analysis](#lab-01-email-phishing-detection--artifact-analysis) | SOC Email Triage | `T1566.001`, `T1566.002`, `T1036.007` | **100% (6/6 — Expert Analyst)** |
| **02** | [SMS Smishing Detection & Mobile Threat Analysis](#lab-02-sms-smishing-detection--mobile-threat-analysis) | Mobile & SMS Triage | `Mobile T1660` | **100% (6/6 — SMS Security Expert)** |

---

### Lab 01: Email Phishing Detection & Artifact Analysis

**Platform:** Just For Phishing | **Accuracy:** 100% (6/6 Correct, 0 False Positives)

Evaluated 6 realistic corporate and personal emails—3 malicious phishing lures and 3 legitimate operational notices—focusing on sender alignment, lookalike domains, attachment disguises, and social-engineering triggers.

| Sample | Claimed Sender | Defanged Reply-To / Key Indicator | Verdict |
| :---: | :--- | :--- | :---: |
| **01** | Microsoft Account Team | `noreply[@]micros0ft-verify[.]com` (typosquatted `0` for `o`, HTTP link) | 🔴 **Phishing** |
| **02** | HR Department | `hr[@]yourcompany[.]com` (internal HTTPS portal, valid phone ext.) | 🟢 **Legitimate** |
| **03** | UPS Delivery Service | `support[@]ups-delivery-notice[.]com`, `UPS_Delivery_Notice.pdf.exe` | 🔴 **Phishing** |
| **04** | Chase Fraud Alerts | `alerts[@]alertcenter.chase[.]com` (official subdomain, no login links) | 🟢 **Legitimate** |
| **05** | Accounts Receivable | `ar-dept[@]tempmail[.]net`, `Invoice_84721.zip` (BEC wire pressure) | 🔴 **Phishing** |
| **06** | IT Security Team | `security[@]yourcompany[.]com` (official LMS, 2-week notice) | 🟢 **Legitimate** |

**Key SOC Takeaways:**

* Inspect `From` vs. `Reply-To` mismatches and verify SPF/DKIM/DMARC alignment.
* Block executable and double-extension attachments (`.pdf.exe`) at the Secure Email Gateway (SEG).
* Detonate suspicious `.zip` and `.exe` payloads in an isolated sandbox and hunt SHA-256 hashes across endpoints.

---

### Lab 02: SMS Smishing Detection & Mobile Threat Analysis

**Platform:** Just For Phishing | **Accuracy:** 100% (6/6 Correct, 0 Incorrect)

Completed a mobile smishing triage simulation covering delivery-fee lures, fake retail rewards, account-suspension panic texts, government tax-refund identity theft, and legitimate bank fraud alerts.

| Sample | Claimed Sender | Defanged Indicator / URL | Verdict |
| :---: | :--- | :--- | :---: |
| **01** | USPS (Unknown Number) | `hxxp://bit[.]ly/usps-pkge-24h` (\$3.99 redelivery fee scam) | 🔴 **Smishing** |
| **02** | Wells Fargo (Saved) | No links; simple `YES / NO` verification for blocked charge | 🟢 **Legitimate** |
| **03** | Walmart Prize Scam | `walmart-rewards-center[.]com/claim?id=849273` (fake \$500 reward) | 🔴 **Smishing** |
| **04** | Amazon Prime Alert | `amzn-account-services[.]com/verify` (urgent billing suspension) | 🔴 **Smishing** |
| **06** | IRS Tax Refund | `irs-treasury-refund[.]com/claim` (SSN & bank info harvesting) | 🔴 **Smishing** |

**Key Mobile Defense Takeaways:**

* Distinguish official carrier short codes from random 10-digit/toll-free numbers.
* Never tap shortened or lookalike URLs in unsolicited texts—always verify out-of-band via the official app or the phone number on the back of your card.
* Report smishing to **7726 (SPAM)** or the **Chakshu portal (Sanchar Saathi)** and move high-value accounts to **FIDO2 passkeys** or authenticator apps.

---

## 📁 Repository Structure

```text
sanidhya12345.github.io/
├── index.html                           # Interactive Cyber Defender Portfolio & Artifact Inspector
├── style.css                            # Dark SOC Theme (Bootstrap 5.3 + Tailwind CSS)
├── README.md                            # Portfolio overview & lab documentation
└── assets/
    └── screenshots/
        ├── email_phishing_lab/          # Lab 01 evidence screenshots (1.png – 7.png)
        └── sms_smishing_lab/            # Lab 02 evidence screenshots (1.png – 7.png)
```

---

## ⚠️ Safety & Ethics Notice

All domains, email addresses, and URLs documented in this repository are **defanged** (e.g., `hxxp://`, `[.]`, `[@]`) to prevent accidental clicks. All exercises were performed strictly in authorized, simulated training environments for defensive education.

---

## 📫 Connect

* **Portfolio:** <https://sanidhya12345.github.io>
* **Email:** varshneysanidhya@gmail.com
* **LinkedIn:** [Sanidhya Varshney](https://linkedin.com)