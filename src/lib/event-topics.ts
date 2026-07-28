/**
 * Compact InboxBase event topic0 hashes (current CREATE3 inbox).
 * Computed as keccak256 of the canonical event signature strings from
 * coti-pod-inbox-contracts `InboxBase.sol` (not the legacy full methodCall tuple).
 */
export const EVENT_TOPICS = {
  messageSent:
    "0x2e489ff6032dec69660f6781fde68ecdaf7d42d1511806cd4e0781d44488fcad",
  messageReceived:
    "0x5ad2a92be88d95755ae993e704720aa5cc56a7312518c9352a561a7fec2b952b",
  responseReceived:
    "0x2e58a9a9da8f950879e524a06e33834a54fee2efe5378327cfbafde627023a76",
  raiseReceived:
    "0xed9d8bc820ea89fa15395c16cb27bf0ec8ce890b11b1085bfba2eb5ef89ba2f4",
  incomingResponseReceived:
    "0x118867117cb9a056a7c657d6ed6909420b7731483aefdf3d93eabf192d42c889",
  errorReceived:
    "0x6d7ecb6a7752227ab4b3ad8929707723e2dcd32c7299df32fc38aadf49957406",
  feeExecutionSettled:
    "0xd07b914766ee18e6b7d815e14c64d41af98562862324bdf1d2427a15928791f8",
  validateCiphertextStart:
    "0xe87280f881e13be09165a6d19de01358993fdadcbba1f7ce7fd7db8de23a233d",
  validateCiphertextSuccess:
    "0x9bbb0b110439a6673356ba43f12e4a33d486e53db05beb8ad4aaa3e45a3cd694",
} as const;

/** Canonical compact signatures used to derive the topic0 values above. */
export const EVENT_SIGNATURES = {
  messageSent:
    "MessageSent(bytes32,uint256,address,bytes4,bytes32,uint256,uint16,uint16,bytes4,bytes4)",
  messageReceived:
    "MessageReceived(bytes32,uint256,address,bytes4,bytes32,uint256,uint16,uint16)",
  responseReceived: "ResponseReceived(bytes32,bytes)",
  raiseReceived: "RaiseReceived(bytes32,bytes)",
  incomingResponseReceived: "IncomingResponseReceived(bytes32,bytes32)",
  errorReceived: "ErrorReceived(bytes32,uint64,bytes)",
  feeExecutionSettled: "FeeExecutionSettled(bytes32,uint256,uint256)",
} as const;
