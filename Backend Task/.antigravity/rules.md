# Project Rules: Osumare Tasks REST API
- Stack: Node.js + Express.js (ES Modules or clean CommonJS, consistent throughout). No database; store tasks in memory.
- Architecture: Modular folders under src/ (routes/, controllers/, middleware/, store/, utils/).
- Validation & Errors: Validate required fields (title, description) and types; use a centralized Express error-handling middleware and proper HTTP status codes (200, 201, 400, 401, 404, 500).
- Code Hygiene: Write concise, idiomatic JavaScript. No unnecessary AI comments, dead code, or unused packages.