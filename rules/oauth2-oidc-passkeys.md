# OAuth 2.1, PKCE S256 & WebAuthn Passkeys — AI Agent Engineering Rules (`AGENTS.md` / `.cursorrules`)

## Core Objective
Mandatory PKCE S256, exact redirect_uri matching, short-lived access tokens, HttpOnly refresh.

## Non-Negotiable Engineering Guardrails
1. **Think Before Coding:** State assumptions explicitly; trace callers and edge cases before editing.
2. **Simplicity First:** Write the minimum clean, idiomatic code required — zero speculative abstractions or dead code.
3. **Surgical Changes:** Touch only lines directly required by the task; match surrounding naming and formatting conventions.
4. **Goal-Driven Verification:** Verify every change with automated unit/type checks and explicit edge-case assertions.
5. **Security & Performance:** Validate all external inputs at boundaries, never hardcode secrets, and avoid N+1 or blocking I/O.

---
*Curated by Eng. Mahmoud Bek ElNemer — https://tools.elnemer-ai.com/dev/ai-rules.php*
