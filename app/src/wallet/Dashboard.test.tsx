import { render, screen } from "@testing-library/react";
import Dashboard from "./Dashboard";

test("renders balance loading state", () => {
  render(<Dashboard address="0x123" />);
  expect(screen.getByText("Loading…")).toBeInTheDocument();
});

test("does not render Withdraw button when balance is zero", () => {
  // Mock the useBalance hook to return a zero balance.
  jest.mock("../hooks/useBalance", () => ({
    useBalance: () => ({ balance: 0n, loading: false }),
  }));
  // Mock the useWithdraw hook to avoid side effects.
  jest.mock("../hooks/useWithdraw", () => ({
    useWithdraw: () => ({ withdraw: jest.fn(), pending: false, error: null }),
  }));

  render(<Dashboard address="0x123" />);
  const withdrawBtn = screen.queryByRole("button", { name: /withdraw/i });
  expect(withdrawBtn).toBeNull();
});