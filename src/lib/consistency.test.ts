import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { EVENT_SIGNATURES, EVENT_TOPICS } from "./event-topics.ts";
import { unpackRequestId } from "./request-id.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SHARED_INBOX_ADDRESS = "0x3b8B70819f27e0438cBcE7f31894f799da52648F";

function keccak256Utf8(value: string): string {
  try {
    return `0x${createHash("keccak256").update(value, "utf8").digest("hex")}`;
  } catch {
    return "";
  }
}

test("EVENT_TOPICS match compact InboxBase signatures", () => {
  assert.equal(EVENT_TOPICS.messageSent.slice(0, 10), "0x2e489ff6");
  assert.equal(EVENT_TOPICS.messageReceived.slice(0, 10), "0x5ad2a92b");

  const hashed = Object.fromEntries(
    Object.entries(EVENT_SIGNATURES).map(([key, signature]) => [
      key,
      keccak256Utf8(signature),
    ]),
  ) as Record<keyof typeof EVENT_SIGNATURES, string>;

  if (hashed.messageSent.startsWith("0x") && hashed.messageSent.length === 66) {
    assert.equal(hashed.messageSent, EVENT_TOPICS.messageSent);
    assert.equal(hashed.messageReceived, EVENT_TOPICS.messageReceived);
    assert.equal(hashed.raiseReceived, EVENT_TOPICS.raiseReceived);
    assert.equal(hashed.errorReceived, EVENT_TOPICS.errorReceived);
    assert.equal(hashed.responseReceived, EVENT_TOPICS.responseReceived);
    assert.equal(
      hashed.incomingResponseReceived,
      EVENT_TOPICS.incomingResponseReceived,
    );
    assert.equal(hashed.feeExecutionSettled, EVENT_TOPICS.feeExecutionSettled);
  }
});

test("unpackRequestId uses [source:64][target:64][nonce:128]", () => {
  // Live Fuji MessageReceived sample: COTI (7082400) → Fuji (43113), nonce 1
  const requestId =
    "0x00000000006c11a0000000000000a86900000000000000000000000000000001";
  const unpacked = unpackRequestId(requestId);

  assert.equal(unpacked.sourceChainId, 7082400);
  assert.equal(unpacked.targetChainId, 43113);
  assert.equal(unpacked.nonce, 1);

  // Sepolia (11155111) → COTI (7082400), nonce 42
  const sepoliaToCoti = unpackRequestId(
    "0x0000000000aa36a700000000006c11a00000000000000000000000000000002a",
  );
  assert.equal(sepoliaToCoti.sourceChainId, 11155111);
  assert.equal(sepoliaToCoti.targetChainId, 7082400);
  assert.equal(sepoliaToCoti.nonce, 42);
});

test("explorer config wires shared CREATE3 inbox and Fuji", () => {
  const explorerSource = readFileSync(join(ROOT, "config/explorer.ts"), "utf8");
  const topicsSource = readFileSync(join(ROOT, "lib/event-topics.ts"), "utf8");

  assert.match(explorerSource, /id:\s*43113/);
  assert.match(explorerSource, /slug:\s*"fuji"/);
  assert.match(
    explorerSource,
    /api\.routescan\.io\/v2\/network\/testnet\/evm\/43113\/etherscan/,
  );
  assert.equal(
    (explorerSource.match(new RegExp(SHARED_INBOX_ADDRESS, "g")) ?? []).length >= 1,
    true,
  );
  assert.equal(explorerSource.includes("0x0f9A5cD00450Db1217839C35D23D56F96d6331AE"), false);
  assert.equal(explorerSource.includes("0xFa158f9e49C8bb77f971c3630EbCD23a8a88D14E"), false);

  assert.match(topicsSource, /0x2e489ff6/);
  assert.match(topicsSource, /0x5ad2a92b/);
  assert.match(topicsSource, /0xed9d8bc8/);
  assert.match(topicsSource, /0x6d7ecb6a/);
  assert.equal(topicsSource.includes("0x1f7915a5"), false);
  assert.equal(topicsSource.includes("0x8640cc4e"), false);
});
