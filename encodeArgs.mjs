import { ethers } from "ethers";

// Total supply 1,000,000 tokens
const totalSupply = 1000000;

// AbiCoder instance
const abiCoder = new ethers.AbiCoder();

// Encode constructor arguments
const encoded = abiCoder.encode(["uint256"], [totalSupply]);

console.log(encoded);
