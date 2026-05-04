require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { computeTrust } = require('./computeTrust');
const { ethers } = require('ethers');

async function run(inputPath) {
  const inputRaw = inputPath ? fs.readFileSync(path.resolve(inputPath),'utf8') : fs.readFileSync(0, 'utf8');
  const input = JSON.parse(inputRaw);

  const {wallet, expenses, settlements} = input;
  const result = computeTrust({expenses, settlements});
  const trust_score = result.score;

  let risk_level = 'LOW';
  if (trust_score <= 33) risk_level = 'HIGH';
  else if (trust_score <= 66) risk_level = 'MEDIUM';

  const summary = `Computed trust score ${trust_score} — details: ${JSON.stringify(result.details)}`;

  const contractAddress = process.env.CONTRACT_ADDRESS || null;

  const transaction = {
    contract: contractAddress || 'DEPLOYED_CONTRACT_ADDRESS',
    function: 'updateScore',
    args: [wallet, trust_score]
  };

  const output = {
    wallet,
    trust_score,
    risk_level,
    summary,
    transaction
  };

  console.log(JSON.stringify(output, null, 2));

  // If CONTRACT_ADDRESS and PRIVATE_KEY are present, send the transaction
  if (contractAddress && process.env.PRIVATE_KEY) {
    const provider = new ethers.JsonRpcProvider(process.env.RITUAL_RPC || 'https://rpc.ritualfoundation.org');
    const walletSigner = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    const abi = ["function updateScore(address user, uint256 score) external"];
    const contract = new ethers.Contract(contractAddress, abi, walletSigner);
    const tx = await contract.updateScore(wallet, trust_score, { gasLimit: 3_500_000n });
    const receipt = await tx.wait();
    console.log('Transaction sent:', tx.hash);
    console.log('Block:', receipt?.blockNumber);
  } else {
    console.log('Contract address or PRIVATE_KEY missing — not sending transaction.');
  }
}

if (require.main === module) {
  const arg = process.argv[2];
  run(arg).catch(e => { console.error(e); process.exit(1); });
}
