import type { ChainConfig, ChainSlug } from "../types/explorer";
import { EVENT_TOPICS } from "../lib/event-topics";

/** Shared CREATE3 inbox (`pod.inbox.v2.2`) on Sepolia, Fuji, and COTI testnet. */
export const SHARED_INBOX_ADDRESS =
  "0x3b8B70819f27e0438cBcE7f31894f799da52648F";

export const MESSAGE_RECEIVED_TOPIC = EVENT_TOPICS.messageReceived;

export const chainConfigs: ChainConfig[] = [
  {
    id: 7082400,
    slug: "coti-testnet",
    name: "COTI Testnet",
    shortName: "COTI",
    network: "Target / source chain for mined MPC execution",
    explorerBaseUrl: "https://testnet.cotiscan.io",
    apiBaseUrl: "https://testnet.cotiscan.io",
    inboxAddress: SHARED_INBOX_ADDRESS,
    messageReceivedTopic: MESSAGE_RECEIVED_TOPIC,
    rpcUrl: "https://testnet.coti.io/rpc",
    lookbackLogs: 16,
    accent: "#00c2ff",
    brand: "coti",
  },
  {
    id: 11155111,
    slug: "sepolia",
    name: "Sepolia",
    shortName: "Sepolia",
    network: "Ethereum testnet side of PoD",
    explorerBaseUrl: "https://sepolia.etherscan.io",
    apiBaseUrl: "https://eth-sepolia.blockscout.com",
    inboxAddress: SHARED_INBOX_ADDRESS,
    messageReceivedTopic: MESSAGE_RECEIVED_TOPIC,
    rpcUrl: "https://ethereum-sepolia-rpc.publicnode.com",
    lookbackLogs: 16,
    accent: "#627eea",
    brand: "ethereum",
  },
  {
    id: 43113,
    slug: "fuji",
    name: "Avalanche Fuji",
    shortName: "Fuji",
    network: "Avalanche C-Chain testnet side of PoD",
    explorerBaseUrl: "https://testnet.snowscan.xyz",
    // Etherscan-compatible Routescan API (`${apiBaseUrl}/api?...`) for getLogs/txlist.
    apiBaseUrl: "https://api.routescan.io/v2/network/testnet/evm/43113/etherscan",
    inboxAddress: SHARED_INBOX_ADDRESS,
    messageReceivedTopic: MESSAGE_RECEIVED_TOPIC,
    rpcUrl: "https://avalanche-fuji-c-chain-rpc.publicnode.com",
    lookbackLogs: 16,
    accent: "#e84142",
    brand: "avalanche",
  },
];

export const chainBySlug = new Map<ChainSlug, ChainConfig>(
  chainConfigs.map((chain) => [chain.slug, chain]),
);

export const chainById = new Map<number, ChainConfig>(
  chainConfigs.map((chain) => [chain.id, chain]),
);

export const explorerConfig = {
  chains: chainConfigs,
  autoRefreshMs: 60000,
  lookbackNote:
    "Everything is loaded directly in the browser from explorer APIs, with automatic refresh and direct request lookup from the configured inbox logs.",
};
