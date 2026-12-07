# Python 3.12 FastAPI + Pydantic v2 — AI Agent Engineering Rules (`AGENTS.md` / `.cursorrules`)

## Core Objective
Async SQLAlchemy 2.0 sessions, strict Pydantic v2 ConfigDict, RFC 9457 errors, dependency injection.

## Non-Negotiable Engineering Guardrails
1. **Think Before Coding:** State assumptions explicitly; trace callers and edge cases before editing.
2. **Simplicity First:** Write the minimum clean, idiomatic code required — zero speculative abstractions or dead code.
3. **Surgical Changes:** Touch only lines directly required by the task; match surrounding naming and formatting conventions.
4. **Goal-Driven Verification:** Verify every change with automated unit/type checks and explicit edge-case assertions.
5. **Security & Performance:** Validate all external inputs at boundaries, never hardcode secrets, and avoid N+1 or blocking I/O.

---
*Curated by Eng. Mahmoud Bek ElNemer — https://tools.elnemer-ai.com/dev/ai-rules.php*
