import { http, createConfig } from "wagmi";
import { base, mainnet, optimism, sepolia, avalanche } from "wagmi/chains";
import { injected, safe, metaMask } from "wagmi/connectors";

export const config = createConfig({
  chains: [mainnet, base, sepolia, avalanche, optimism],
  connectors: [injected(), safe(), metaMask()],
  transports: {
    [mainnet.id]: http(),
    [base.id]: http(),
    [sepolia.id]: http(),
    [avalanche.id]: http(),
    [optimism.id]: http(),
  },
});
