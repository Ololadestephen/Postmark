import { describe, it, expect, vi } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { QOREX_DOWNLOAD_URLS } from "@qorechain/qorex-types";
import { renderApp } from "../fixtures";
import Start from "../../src/pages/Start";

describe("Get started page", () => {
  it("has Fund, Claim, Verify and Bounty types tabs with numbered steps", () => {
    renderApp(<Start />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual(["Fund", "Claim", "Verify", "Bounty types"]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Fund" }).querySelectorAll("li")).toHaveLength(12);
    expect(screen.getByText("Choose the bounty type")).toBeInTheDocument();
    expect(screen.getAllByText(/Add an Ethereum account \(coin 60\)/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Switch to testnet \(diana\)/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("tab", { name: "Verify" }));
    expect(screen.getByRole("tab", { name: "Verify" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Verify" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Become a verifier" }))
      .toHaveAttribute("href", "/verifiers/join");
  });

  it("the Bounty types tab lists all five types and the submission formats", () => {
    renderApp(<Start />);
    fireEvent.click(screen.getByRole("tab", { name: "Bounty types" }));
    const panel = screen.getByRole("tabpanel", { name: "Bounty types" });
    expect(panel).toBeVisible();
    expect(panel.querySelectorAll("section")).toHaveLength(5);
    for (const name of ["Code", "On-chain call", "On-chain deploy", "Testing", "URL deliverable"]) {
      expect(panel).toHaveTextContent(name);
    }
    expect(panel).toHaveTextContent("postmark-submission v1 url=https://");
    expect(panel).toHaveTextContent("postmark-proof v1 tx=0x");
    expect(panel).toHaveTextContent("at least two of the three verifiers must be people");
    expect(panel).toHaveTextContent("2 of 3 verifier signatures");
  });

  it("the Fund tab's bounty-type step links to the Bounty types tab", () => {
    renderApp(<Start />);
    fireEvent.click(screen.getByRole("button", { name: "Bounty types" }));
    expect(screen.getByRole("tab", { name: "Bounty types" })).toHaveAttribute("aria-selected", "true");
  });

  it("links the QoreX downloads and the faucet, and is honest about the same-account requirement", () => {
    renderApp(<Start />);
    expect(screen.getAllByRole("link", { name: "QoreX for Chrome" })[0]).toHaveAttribute("href", QOREX_DOWNLOAD_URLS.chrome);
    expect(screen.getByRole("link", { name: "Open the faucet" })).toHaveAttribute("href", expect.stringContaining("qorechain.io"));
    expect(screen.getByText(/must hold the same account as QoreX/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open Create" })).toHaveAttribute("href", "/create");
  });

  it("the Connect button opens the header wallet picker", () => {
    renderApp(<><button aria-haspopup="dialog" onClick={() => { (window as unknown as { hit: boolean }).hit = true; }}>Connect wallet</button><Start /></>);
    const [, startConnect] = screen.getAllByRole("button", { name: "Connect wallet" });
    fireEvent.click(startConnect!);
    expect((window as unknown as { hit?: boolean }).hit).toBe(true);
    vi.restoreAllMocks();
  });
});
