/**
 * Unpacks InboxBase request ids:
 * `[sourceChainId:64][targetChainId:64][nonce:128]` (big-endian).
 */
export function unpackRequestId(requestId: string) {
  const padded = requestId.replace(/^0x/, "").padStart(64, "0");
  const source = padded.slice(0, 16);
  const target = padded.slice(16, 32);
  const nonce = padded.slice(32);

  return {
    sourceChainId: Number(BigInt(`0x${source}`)),
    targetChainId: Number(BigInt(`0x${target}`)),
    nonce: Number(BigInt(`0x${nonce}`)),
  };
}
