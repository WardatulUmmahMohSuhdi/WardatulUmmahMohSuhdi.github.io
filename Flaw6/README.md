# FinCore P2P Payment Gateway – Security Audit & Remediation (Member 2)

**Course:** TTTN3133 Secure Programming (Semester I 2026/2027)  
**Case Study:** Case Study 2 – FinCore P2P Payment Gateway & Banking API  

## Overview
This repository contains vulnerable Proofs-of-Concept (PoCs) and remediated implementations for two assigned security flaws:
- **Flaw 3 (Java):** Insecure Password Storage (Unsalted MD5) & Cryptographically Weak PRNG (`java.util.Random`) remediated using **BCrypt** (cost factor 12) and **`SecureRandom`**.
- **Flaw 6 (Node.js & PostgreSQL):** Balance Race Condition (TOCTOU) remediated using **ACID transactions**, pessimistic row-level locking (`SELECT ... FOR UPDATE`), atomic conditional debits, and a SQL `CHECK (balance >= 0)` constraint.

## Repository Structure
```text
fincore-member2/
├── flaw3-java/
│   ├── vulnerable/    # Unsalted MD5 & predictable java.util.Random PoC
│   └── secure/        # Salted BCrypt & SecureRandom implementation
└── flaw6-node/        # Express + PostgreSQL TOCTOU vulnerable/secure APIs & race exploit script