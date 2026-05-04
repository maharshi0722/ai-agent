require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    ritual: {
      url: process.env.RITUAL_RPC || "https://rpc.ritualfoundation.org",
      chainId: 1979
    }
  }
};
