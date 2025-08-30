// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyPolygonToken is ERC20 {
    constructor(uint256 initialSupply) ERC20("MyPolygonToken", "MPT") {
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }
}
