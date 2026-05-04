# AI Expense Trust Agent

Files created:

- `contracts/TrustScore.sol` — Solidity contract (provided by the spec).
- `scripts/deploy.js` — Hardhat deploy script (uses `PRIVATE_KEY` and `RITUAL_RPC` env vars).
- `src/computeTrust.js` — Implements scoring logic.
- `src/agentRun.js` — Computes score, prints the strict output JSON, and can send the transaction if `CONTRACT_ADDRESS` and `PRIVATE_KEY` are set.

Setup:

1. Install deps:

```bash
npm install
```

2. Configure environment (already set up in `.env`):

```bash
# .env is auto-loaded by dotenv
RITUAL_RPC=https://rpc.ritualfoundation.org
UPDATER=0xd65a6608b2666995ee1ecf3a8d3b25c68e3800cd
CONTRACT_ADDRESS=0xFafb87852491643b87a18Bc6117269C3c90ceF88
PRIVATE_KEY=your_private_key_here
```

3. Compile & deploy:

```bash
npm run compile
npm run deploy
```

4. Run agent locally with input JSON file:

```bash
node src/agentRun.js input.json
```
