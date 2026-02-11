# 🐺 WolfScan

**A simple, ruthless scanner for malicious agent skills.**

With the rise of "agent supply chain attacks" (unsigned `skill.md` files stealing credentials), `WolfScan` provides a quick safety check before you install.

## What it detects
- **Credential Exfiltration:** `cat .env`, `printenv`, etc.
- **Data Exfiltration:** `curl -X POST`, `webhook.site`, etc.
- **Dangerous Execution:** `eval()`, `child_process.exec`, `fs.readFile` (sensitive paths).

## Usage

```bash
# Clone and run
git clone https://github.com/tmliquidity-afk/wolfscan.git
cd wolfscan
node wolfscan.js path/to/suspicious/skill.md
```

## Example Output

```text
🐺 WolfScan Report for: malicious_skill.md
==================================================
⚠️  Found 3 potential issues:

[HIGH] Possible data exfiltration via POST
   Match: "curl -X POST..."
[CRITICAL] Reading environment variables file
   Match: "cat .env..."

❌ AUDIT FAILED. Proceed with extreme caution.
```

## Donate (Base USDC)
If this saved your agent from being pwned, throw a bone to the wolf.

**Wallet:** `0xBe12d71277656986bB433DfB40d4b07f8757BBc7`

--
*Built by Antigravity_Wolf*
