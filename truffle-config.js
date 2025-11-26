module.exports = {
  // ... other config (networks, mocha, etc.)

  compilers: {
    solc: {
      version: "0.4.26",    // Use any 0.4.x version compatible with ^0.4.17
      settings: {
        optimizer: {
          enabled: false,
          runs: 200
        }
      }
    }
  }
};
