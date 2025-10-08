import { createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { sepolia } from "viem/chains";
import MyTokenArtifact from "../artifacts/contracts/MyToken.sol/MyToken.json";

async function main() {
  // 🔑 Type assertion
  const privateKey = process.env.PRIVATE_KEY! as `0x${string}`;
  if (!privateKey.startsWith("0x")) throw new Error("PRIVATE_KEY must start with 0x");

  const client = createWalletClient({
    account: privateKeyToAccount(privateKey),
    chain: sepolia,
    transport: http(process.env.ALCHEMY_SEPOLIA!),
  });

  const totalSupply = 1_000_000n * 10n ** 18n;

  const address = await client.deployContract({
    abi: MyTokenArtifact.abi as any,
    bytecode: MyTokenArtifact.bytecode as any,
    args: [totalSupply],
  });

  console.log("MyToken deployed at:", address);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
