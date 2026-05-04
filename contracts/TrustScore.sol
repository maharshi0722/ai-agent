// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TrustScore {
    mapping(address => uint256) public trustScore;
    address public updater;

    constructor(address _updater) {
        updater = _updater;
    }

    modifier onlyUpdater() {
        require(msg.sender == updater, "Not authorized");
        _;
    }

    function updateScore(address user, uint256 score) external onlyUpdater {
        require(score <= 100, "Invalid score");
        trustScore[user] = score;
    }
}
