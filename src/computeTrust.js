function computeTrust({expenses, settlements}) {
  let score = 50;
  console.log('[computeTrust] INPUT expenses:', JSON.stringify(expenses, null, 2));
  console.log('[computeTrust] INPUT settlements:', JSON.stringify(settlements, null, 2));

  const expenseList = expenses || [];
  const settlementList = settlements || [];

  // Count on-time vs delayed
  const onTime = settlementList.filter(s => s.settledOnTime === true).length;
  const delayed = settlementList.filter(s => s.settledOnTime !== true).length;
  const totalCount = settlementList.length;

  console.log('[computeTrust] onTime:', onTime, 'delayed:', delayed, 'total:', totalCount);

  // Rule 1: On-time payments boost score
  if (totalCount > 0 && onTime >= totalCount * 0.7) {
    score += 20;
  }

  // Rule 2: Multiple delays penalize heavily
  if (delayed >= 2) {
    score -= 30;
  }

  // Rule 3: Calculate totals correctly (use float, not string)
  const totalExpenses = expenseList.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const totalSettled = settlementList.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  
  console.log('[computeTrust] totalExpenses:', totalExpenses, 'totalSettled:', totalSettled);

  // Over-contribution: if settled more than owed
  if (totalSettled > totalExpenses * 1.1 && totalSettled > 0) {
    score += 15;
  }

  // Rule 4: Any unpaid balance counts as delay
  const unpaidCount = delayed > 0 ? delayed : 0;
  if (unpaidCount > 0) {
    score -= Math.min(25, unpaidCount * 10);
  }

  // Clamp to 0-100
  score = Math.max(0, Math.min(100, Math.round(score)));

  const risk_level = score >= 70 ? 'LOW' : score >= 40 ? 'MEDIUM' : 'HIGH';
  const summary = `Based on ${totalCount} transactions: ${onTime} on-time, ${delayed} delayed. Score: ${score}/100.`;

  console.log('[computeTrust] OUTPUT score:', score, 'risk_level:', risk_level);

  return {
    score,
    trust_score: score,
    risk_level,
    summary,
    details: { onTime, delayed, totalCount, totalExpenses, totalSettled, unpaidCount }
  };
}

module.exports = { computeTrust };
