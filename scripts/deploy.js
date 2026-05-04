require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { ethers } = require('ethers');

async function main() {
  const providerUrl = process.env.RITUAL_RPC || 'https://rpc.ritualfoundation.org';
  const updater = process.env.UPDATER || '0xd65a6608b2666995ee1ecf3a8d3b25c68e3800cd';
  const privateKey = process.env.PRIVATE_KEY;

  if (!privateKey) {
    console.error('ERROR: PRIVATE_KEY environment variable is not set.');
    process.exit(1);
  }

  // Load compiled contract
  const contractPath = path.join(__dirname, '../artifacts/contracts/TrustScore.sol/TrustScore.json');
  const contractArtifact = JSON.parse(fs.readFileSync(contractPath, 'utf8'));

  const provider = new ethers.JsonRpcProvider(providerUrl);
  const signer = new ethers.Wallet(privateKey, provider);

  console.log('Deploying TrustScore with updater:', updater);
  console.log('Signer address:', signer.address);

  const ContractFactory = new ethers.ContractFactory(contractArtifact.abi, contractArtifact.bytecode, signer);
  const contract = await ContractFactory.deploy(updater);
  const deployTx = contract.deploymentTransaction();

  console.log('Deployment tx hash:', deployTx.hash);
  console.log('Waiting for confirmation...');

  await contract.waitForDeployment();
  const deployed = await contract.getAddress();

  console.log('TrustScore deployed at:', deployed);
  console.log('\nSave this address:');
  console.log(`export CONTRACT_ADDRESS=${deployed}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
