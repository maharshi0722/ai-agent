# 🚀 MVP Frontend Complete — End-to-End Demo Ready

## ✅ What's Built

### 1. **Connect Wallet** 
- RainbowKit integration with Ritual Chain support
- Shows connected address

### 2. **Input Data**
Simple form to add expenses:
- Amount (RITUAL)
- Paid by (address/name)
- Date (picker)
- Days delayed (0 = on-time)

### 3. **Compute Trust Score**
- Calls backend API `/api/compute-trust`
- Runs the exact scoring logic from `src/computeTrust.js`
- Returns: score (0-100), risk level (LOW/MEDIUM/HIGH), summary

### 4. **Show Output**
Displays:
- Trust score with color coding
- Risk level badge
- Analysis summary
- On-chain transaction details

### 5. **Update On-Chain (Optional)**
- "🚀 Update On-Chain" button
- Uses wagmi to call `updateScore(wallet, score)` on deployed contract
- Shows transaction hash on success

---

## 🎯 Architecture

```
User (Browser)
    ↓
Frontend (Next.js)
    ↓ add expenses → compute score
Backend API (/api/compute-trust)
    ↓ uses computeTrust.js logic
    ↓
Response with score + transaction args
    ↓
Frontend displays result
    ↓ user clicks "Update On-Chain"
    ↓
wagmi submits TX to 0xFafb87852491643b87a18Bc6117269C3c90ceF88
    ↓
TX mined on Ritual Chain (ID 1979)
    ↓
Trust score stored on-chain
```

---

## 🔧 Key Files

| File | Purpose |
|------|---------|
| `frontend/app/page.tsx` | Main MVP layout (2-column: input + output) |
| `frontend/app/components/ExpenseForm.tsx` | Form to add expenses |
| `frontend/app/components/ResultDisplay.tsx` | Shows trust score + risk level |
| `frontend/app/components/UpdateOnChain.tsx` | On-chain submit button (wagmi) |
| `frontend/app/api/compute-trust/route.ts` | Backend API (uses scoring logic) |
| `frontend/app/providers.tsx` | Wagmi + RainbowKit config |

---

## 🧪 Test It Live

### URL
```
http://localhost:3000
```

### Steps to Test
1. **Click "Connect Wallet"**
   - Connect MetaMask or any wallet
   - Make sure you're on Ritual Chain (ID 1979)

2. **Add Expenses**
   - Amount: `100`
   - Paid by: `0xabc...`
   - Date: pick today
   - Delay: `0` (on-time)
   - Click "➕ Add Expense"
   - Repeat 2-3 times with different delays

3. **Click "🤖 Compute Trust Score"**
   - Wait for calculation
   - See result: score + risk level + summary

4. **Click "🚀 Update On-Chain" (Optional)**
   - Confirms TX in wallet
   - Submits to deployed contract
   - Shows TX hash on success
   - View on block explorer

---

## 📊 Example Scenario

**Input:**
- Expense 1: 100 RITUAL, on-time (delay: 0)
- Expense 2: 150 RITUAL, on-time (delay: 0)
- Expense 3: 200 RITUAL, unpaid (delay: 30)

**Calculation:**
```
Base:              50
+ on-time (2/3):   +20
- unpaid (1):      -25
= Score:           45 (MEDIUM risk)
```

**Output:**
```json
{
  "wallet": "0x...",
  "trust_score": 45,
  "risk_level": "MEDIUM",
  "summary": "Mostly reliable but 1 unpaid balance...",
  "transaction": {
    "contract": "0xFafb87852491643b87a18Bc6117269C3c90ceF88",
    "function": "updateScore",
    "args": ["0x...", 45]
  }
}
```

---

## 🎨 Design

- **Dark theme** (Ritual Chain vibes)
- **Two-column layout** (input left, output right)
- **Color coding** (green/yellow/red for risk levels)
- **Responsive** (mobile-friendly)
- **Clean, minimal** (no dashboards, groups, or history yet)

---

## 🚀 What's NOT Included Yet (Phase 2)

❌ Groups / multi-user expenses
❌ Dashboard / history graphs
❌ Auto agent runs
❌ Complex UI elements
❌ Backend database

---

## 📝 Notes

- **API endpoint**: `/api/compute-trust` (same logic as CLI)
- **Smart contract**: `0xFafb87852491643b87a18Bc6117269C3c90ceF88`
- **Network**: Ritual Chain (ID 1979, RPC: https://rpc.ritualfoundation.org)
- **Wallets**: MetaMask, RainbowKit (all EVM wallets)

---

## ✨ Why This Works End-to-End

1. ✅ Backend agent logic already proven (CLI works)
2. ✅ Contract deployed and working
3. ✅ Frontend calls same scoring function
4. ✅ wagmi sends TX directly to contract
5. ✅ No intermediaries — direct on-chain write

**This is a real, working demo. Not a mock.**

---

## 🔗 Quick Links

- **Frontend**: http://localhost:3000
- **Backend Command**: `npm run agent` (in parent dir)
- **Contract**: `0xFafb87852491643b87a18Bc6117269C3c90ceF88`
- **Block Explorer**: https://explorer.ritualfoundation.org

---

**Status**: ✅ MVP Complete & Ready for Testing
