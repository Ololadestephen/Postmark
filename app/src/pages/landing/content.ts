import { ESCROW_ADDRESS, explorerAddress, explorerTx } from "../../chain/config";


export const BUILT_ON = [
  "QoreChain diana", "ML-DSA-87", "pqcVerify 0x…0a01", "pqcKeyStatus 0x…0a02", "GitHub", "diana chain data",
];

export const STEPS = [
  ["Fund", "A funder escrows test QOR against a GitHub issue: code, an onchain task, testing, or a URL deliverable."],
  ["Claim", "A contributor comments on the issue, then claims with an ML-DSA-87 signature."],
  ["Verify 2 of 3", "Three verifiers sign a verdict; any two matching seals settle it."],
  ["24h challenge", "Every verdict sits open a day. Anyone can post a bond and dispute it."],
  ["Withdraw", "The payee pulls their credit; payee credits need a live registered PQ key."],
];

export const FEATURES: [string, string][] = [
  ["PQ-signed claims", "Claims carry an ML-DSA-87 signature checked by a chain precompile, not by us."],
  ["2-of-3 quorum", "Two matching verifier seals release the escrow. No single signer can settle alone."],
  ["Bonded disputes", "A dispute posts a bond that freezes the payout until verifiers rule again."],
  ["Five bounty types", "Code is checked against the merged PR, onchain tasks against diana chain data, testing and URL deliverables by human verifiers."],
  ["Sign with QoreX", "ML-DSA-87 signing happens in QoreX; your post-quantum secret never leaves it."],
  ["Pull payouts", "Pull payments: payee credits withdraw only while a live PQ key is registered."],
];

export interface ProofItem { label: string; value: string; mono: boolean; href?: string; note?: string; hash?: string; count?: string }

export const PROOF: ProofItem[] = [
  { label: "production escrow", value: ESCROW_ADDRESS, mono: true,
    href: explorerAddress(ESCROW_ADDRESS) },
  { label: "bounty #3 verdict", value: "2-of-3 PAY", mono: false,
    href: explorerTx("0xaacfa1c0f5173dd2b42827567a28cabb1fb67f1c82451398272bb47f0a4fc101"),
    note: "real GitHub issue, signed by the verifier bots" },
  { label: "bounty #3 finalized", value: "finalize", mono: false,
    hash: "0xc1174bb5b3f1c735c4f276f7877fd1703c1a7c4cb016bb01e94c4e1d3c3b98d0",
    href: explorerTx("0xc1174bb5b3f1c735c4f276f7877fd1703c1a7c4cb016bb01e94c4e1d3c3b98d0"),
    note: "after the real 24h challenge window" },
  { label: "payout withdrawn", value: "withdraw 10.1 test QOR", mono: false,
    href: explorerTx("0x961bf677522f4d636d7f10a21567a703258734a35452bdb529d3e2aff257ea6b"),
    note: "an outside contributor's three payouts, one transaction" },
  { label: "test suite", value: "Foundry tests, real ML-DSA-87 signatures", count: "126", mono: false },
  { label: "audit", value: "QCAI Contract Auditor — docs/AUDIT.md", mono: false },
];

export const FAQ = [
  ["What kinds of work can I fund?",
   "Five types. Code: a merged PR that closes the issue. On-chain call or deploy: a transaction from the claimant, checked against diana chain data. Testing and URL deliverable: the claimant posts a link to the report or deliverable, and human verifiers judge it. The verifier bots judge code and onchain work; at least two of the three verifiers on a testing or URL bounty must be people."],
  ["Is this real money?",
   "No. Postmark pays in diana test QOR, which has no monetary value. It's a testnet payout demonstration."],
  ["Where do my keys live?",
   "In QoreX. Claims and verdicts are signed there with your ML-DSA-87 key, and the app checks every signature against your live registered key before sending. Developers can opt into a local signer instead."],
  ["What happens on a dispute?",
   "Anyone can post a bond before the 24-hour challenge window closes. The bond freezes the payout and the verifiers rule a second time."],
  ["Who can verify?",
   "Three verifier accounts chosen by the funder at creation. Each must hold a registered, live ML-DSA-87 key on diana."],
  ["What if nobody claims?",
   "The funder can refund the escrow after the deadline passes."],
  ["What if a PQ key is lost?",
   "Payee credits need a live registered key to withdraw; funder and disputer credits are ungated. If a payee's key lapses, their credit waits in the escrow until a key is registered."],
];
