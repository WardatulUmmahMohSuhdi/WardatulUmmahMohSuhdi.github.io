# Flaw 4: Dynamic SQL Injection

## Overview
Demonstrates how building SQL queries by string concatenation allows
SQL Injection, and how PreparedStatement prevents it. Local mock
environment using Java and an in-memory H2 database, with dummy data
only. No real systems or customer data involved.

## Vulnerability Summary
- **Vulnerability:** SQL Injection (CWE-89)
- **Root cause:** Dynamic SQL built using direct string concatenation
  in the login query
- **Impact:** Authentication bypass, unauthorised data access
- **Mitigation:** Parameterised queries using Java's `PreparedStatement`

## Files
- `FinCoreSqliDemo.java` — vulnerable and secure login demo (runs both
  in one program, using an in-memory H2 database)
- `attack-flow-diagram.png` — attack flow diagram (add your exported
  Mermaid diagram here)
- `screenshots/` — output of vulnerable and secure login tests (add
  your own screenshots here)

## How to Run
1. Install a JDK (version 11 or newer).
2. Download `h2-2.2.224.jar` from Maven Central
   (https://repo1.maven.org/maven2/com/h2database/h2/2.2.224/) and
   place it in the same folder as this file.
3. Compile:
   ```
   javac -cp h2-2.2.224.jar FinCoreSqliDemo.java
   ```
4. Run (Windows CMD/PowerShell):
   ```
   java -cp ".;h2-2.2.224.jar" FinCoreSqliDemo
   ```
   Run (Mac/Linux):
   ```
   java -cp ".:h2-2.2.224.jar" FinCoreSqliDemo
   ```

## Test Cases
| Test | Username | Password | Vulnerable Result | Secure Result |
|---|---|---|---|---|
| 1 | alice | alice123 | Login successful | Login successful |
| 2 | alice | wrongpass | Invalid username or password | Invalid username or password |
| 3 | `' OR '1'='1' -- ` | anything | **Login successful** | Invalid username or password |
| 4 | `alice' -- ` | anything | **Login successful** | Invalid username or password |

## Demo Video
[Add your video link here]

## References
- MITRE. (n.d.). *CWE-89: Improper neutralization of special elements
  used in an SQL command ('SQL Injection')*.
  https://cwe.mitre.org/data/definitions/89.html
- OWASP Foundation. (n.d.). *SQL injection prevention cheat sheet*.
  https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
