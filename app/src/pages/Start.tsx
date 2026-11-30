import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { QOREX_DOWNLOAD_URLS } from "@qorechain/qorex-types";
import { PageBody, PageHeader } from "../components/Page";
import { JOIN_VERIFIER_PATH } from "../data/verifiers";

import { FAUCET_URL } from "../data/links";
const TABS = [
  { id: "fund", label: "Fund" },
  { id: "claim", label: "Claim" },
  { id: "verify", label: "Verify" },
  { id: "types", label: "Bounty types" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const btn = "inline-block rounded-lg border border-ink/20 bg-white px-3 py-1.5 text-sm font-medium hover:bg-ink/5";
const primary = "inline-block rounded-lg bg-deep px-3 py-1.5 text-sm font-medium text-paper hover:brightness-110";
const ext = { target: "_blank", rel: "noreferrer" } as const;

function InstallQorex() {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      <a className={primary} href={QOREX_DOWNLOAD_URLS.chrome} {...ext}>QoreX for Chrome</a>
      <a className={btn} href={QOREX_DOWNLOAD_URLS.firefox} {...ext}>Firefox</a>
      <a className={btn} href={QOREX_DOWNLOAD_URLS.safari} {...ext}>Safari</a>
    </div>
  );
}

function connectWallet() {
  document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')?.click();
}

interface Step { title: string; body: ReactNode; action?: ReactNode }

const REGISTER_KEY: Step = {
  title: "Register your post-quantum key",
  body: "In QoreX, make one send (any small amount). That registers your ML-DSA-87 key on QoreChain diana.",
};

const SWITCH_TESTNET: Step = {
  title: "Switch QoreX to testnet",
  body: (<>
    QoreX starts on mainnet and a website can't switch it for you. <strong>Extension:</strong> unlock it, tap the version
    number at the bottom 7 times, then choose <em>Switch to testnet (diana)</em>; the Home badge then shows TESTNET.{" "}
    <strong>Phone app:</strong> Settings, then <em>Use testnet (developers)</em>.
  </>),
};

const COIN60_ACCOUNT: Step = {
  title: "Add an Ethereum account in QoreX",
  body: (<>
    QoreX's default account is a different key and can't sign for an EVM address. In QoreX open <em>Your accounts</em>, choose{" "}
    <em>Add an Ethereum account (coin 60)</em> and select it. It has its own address, so the next steps use that account.
  </>),
};

const IMPORT_PHRASE: Step = {
  title: "Import the same phrase into MetaMask",
  body: "Import the same QoreX recovery phrase (a testing phrase only) into MetaMask on chain 9800, so MetaMask and QoreX show the same 0x address.",
};

const FAUCET_STEP: Step = {
  title: "Get free test QOR for that account",
  body: "Payouts are test QOR with no monetary value. Request some from the faucet for the coin-60 account's address.",
  action: <a className={`${btn} mt-2`} href={FAUCET_URL} {...ext}>Open the faucet</a>,
};

const stepsFor = (showTypes: () => void): Record<Exclude<TabId, "types">, Step[]> => ({
  fund: [
    { title: "Install QoreX", body: "QoreX is the QoreChain wallet that holds your post-quantum key.", action: <InstallQorex /> },
    SWITCH_TESTNET,
    COIN60_ACCOUNT,
    FAUCET_STEP,
    REGISTER_KEY,
    IMPORT_PHRASE,
    { title: "Connect your EVM wallet",
      body: "Today the EVM wallet you send transactions from (for example MetaMask) must hold the same account as QoreX — QoreX can sign, but it cannot send EVM transactions yet.",
      action: <button type="button" className={`${btn} mt-2`} onClick={connectWallet}>Connect wallet</button> },
    { title: "Check the “Before you fund” list",
      body: "The Create page shows what's still missing and shows the rest, including how to open the EVM access window in QoreX.",
      action: <Link className={`${primary} mt-2`} to="/create">Open Create</Link> },
    { title: "Write the GitHub issue",
      body: "Open an issue that says what done looks like. For a testing or URL bounty, also say how it will be judged (what earns PAY, what earns REFUND)." },
    { title: "Choose the bounty type",
      body: (<>
        On Create, paste the issue URL; the type buttons appear under it: Code, On-chain call, On-chain deploy,
        Testing or URL deliverable. For anything but Code, Create shows a small{" "}
        <code className="font-mono text-ink">postmark-task</code> block — paste it into the issue body so the
        verifiers know the task.
      </>),
      action: <button type="button" className={`${btn} mt-2`} onClick={showTypes}>Bounty types</button> },
    { title: "Set reward, deadline and verifiers",
      body: "Pick the reward, a deadline and a claim window (how long one claimant holds the bounty). Pick three verifiers, or let Create pick for you; for Testing and URL bounties at least two must be people, because the bots abstain." },
    { title: "Fund it",
      body: "Create sends one transaction inside your EVM window. If nobody finishes by the deadline, refund it from the bounty page." },
  ],
  claim: [
    { title: "Install QoreX", body: "You sign your claim with your post-quantum key.", action: <InstallQorex /> },
    SWITCH_TESTNET,
    COIN60_ACCOUNT,
    FAUCET_STEP,
    REGISTER_KEY,
    IMPORT_PHRASE,
    { title: "Find a bounty", body: "Browse open bounties and pick one you can finish.",
      action: <Link className={`${primary} mt-2`} to="/explore">Browse bounties</Link> },
    { title: "Claim it",
      body: "Post the claim line as a comment on the GitHub issue, then sign it with QoreX. Your wallet and QoreX must be the same account today.",
      action: <button type="button" className={`${btn} mt-2`} onClick={connectWallet}>Connect wallet</button> },
    { title: "Do the work and submit it",
      body: (<>
        Code: open a PR that says <code className="font-mono text-ink">Fixes #N</code>. On-chain tasks: send the
        transaction, then post the <code className="font-mono text-ink">postmark-proof v1 tx=…</code> line the
        bounty page builds for you. Testing and URL: post one{" "}
        <code className="font-mono text-ink">postmark-submission v1 url=…</code> comment while your claim is
        live. After 2 of 3 verifiers sign PAY and the 24-hour window passes, withdraw from your dashboard.
      </>) },
  ],
  verify: [
    { title: "Install QoreX", body: "Verdicts are signed with your post-quantum key.", action: <InstallQorex /> },
    SWITCH_TESTNET,
    COIN60_ACCOUNT,
    FAUCET_STEP,
    REGISTER_KEY,
    { title: "List yourself as a verifier", body: "Sign one line with QoreX so funders can find you.",
      action: <Link className={`${primary} mt-2`} to={JOIN_VERIFIER_PATH}>Become a verifier</Link> },
    { title: "Review the work",
      body: "When a funder picks you, open the bounty's review page and check the work against the issue: the pull request, the proof transaction, or the claimant's submission for testing and URL bounties. Then choose PAY or REFUND." },
    { title: "Sign with QoreX", body: "Two of three matching verdicts release the reward. Anyone can submit the merged verdicts." },
  ],
});

interface BountyType { name: string; work: ReactNode; posts: ReactNode; decides: ReactNode }

const BOUNTY_TYPES: BountyType[] = [
  { name: "Code",
    work: (<>A merged pull request by the claimant that says <code className="font-mono text-ink">Fixes #N</code>{" "}
      (or Closes/Resolves #N) — a mere mention doesn't count.</>),
    posts: "The pull request.",
    decides: "The verifier bots check GitHub." },
  { name: "On-chain call",
    work: "A successful transaction from the claimant's address to the contract named in the brief (optionally a given function), after the claim and before the deadline.",
    posts: <>A <code className="font-mono text-ink">postmark-proof v1 tx=0x…</code> comment on the issue.</>,
    decides: "The verifier bots, from diana chain data." },
  { name: "On-chain deploy",
    work: "A contract deployed from the claimant's address (optionally matching a given runtime code hash).",
    posts: <>A <code className="font-mono text-ink">postmark-proof v1 tx=0x…</code> comment on the issue.</>,
    decides: "The verifier bots, from diana chain data." },
  { name: "Testing",
    work: "Test what the brief asks and write a report with evidence.",
    posts: (<>One comment whose first line is <code className="font-mono text-ink">postmark-submission v1 url=https://…</code>{" "}
      (a link to screenshots), with the report below it — not edited afterwards.</>),
    decides: "Human verifiers — the bots abstain, so at least two of the three verifiers must be people." },
  { name: "URL deliverable",
    work: "Anything delivered at a public URL — a guide, a design, a video.",
    posts: <>A <code className="font-mono text-ink">postmark-submission v1 url=https://…</code> comment with the deliverable's URL.</>,
    decides: "Human verifiers — at least two people." },
];

export default function Start() {
  const [tab, setTab] = useState<TabId>("fund");
  const steps = stepsFor(() => setTab("types"));
  const base = useId();
  return (
    <div>
      <PageHeader>
        <h1 className="font-sans text-4xl font-semibold tracking-tight text-ink">Get started</h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal">
          Pick what you want to do. Everything here runs on QoreChain diana testnet — test QOR, no monetary value.
        </p>
      </PageHeader>
      <PageBody>
        <div role="tablist" aria-label="What do you want to do?" className="flex gap-1 border-b border-ink/10">
          {TABS.map((t) => (
            <button key={t.id} role="tab" id={`${base}-tab-${t.id}`} aria-selected={tab === t.id}
              aria-controls={`${base}-panel-${t.id}`} onClick={() => setTab(t.id)}
              className={`-mb-px border-b-2 px-5 py-2.5 text-sm font-medium ${
                tab === t.id ? "border-deep text-ink" : "border-transparent text-gray hover:text-ink"}`}>
              {t.label}
            </button>
          ))}
        </div>
        {TABS.map((t) => (
          <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`}
            hidden={tab !== t.id} className="pt-6">
            {t.id === "types" ? (
              <div className="max-w-3xl space-y-4">
                {BOUNTY_TYPES.map((b) => (
                  <section key={b.name} className="rounded-xl border border-ink/10 bg-white p-5">
                    <h2 className="font-semibold tracking-tight">{b.name}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal">
                      <strong className="font-medium text-ink">The work.</strong> {b.work}
                    </p>
                    <p className="text-sm leading-relaxed text-charcoal">
                      <strong className="font-medium text-ink">What the claimant posts.</strong> {b.posts}
                    </p>
                    <p className="text-sm leading-relaxed text-charcoal">
                      <strong className="font-medium text-ink">Who decides.</strong> {b.decides}
                    </p>
                  </section>
                ))}
                <p className="text-sm leading-relaxed text-charcoal">
                  Every type pays the same way: 2 of 3 verifier signatures, a 24-hour challenge window, then the payee withdraws.
                </p>
              </div>
            ) : (
              <ol className="max-w-3xl space-y-4">
                {steps[t.id].map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-xl border border-ink/10 bg-white p-5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-leaf font-mono text-sm font-semibold text-ink">{i + 1}</span>
                    <div className="min-w-0">
                      <h2 className="font-semibold tracking-tight">{s.title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal">{s.body}</p>
                      {s.action}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        ))}
      </PageBody>
    </div>
  );
}
