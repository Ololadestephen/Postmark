import { useBalance } from "../hooks/useBalance";
import { useWithdraw } from "../hooks/useWithdraw";
import { Card, SectionLabel } from "../components/ui";
import { formatEther } from "viem";

export default function Dashboard({ address }: { address: string }) {
  const { balance, loading } = useBalance(address);
  const { withdraw, pending, error } = useWithdraw(address);

  // Hide the Withdraw button when there is nothing to withdraw.
  // This matches the intended UX: the button should only appear when the
  // user has a positive balance.
  const showWithdraw = !loading && balance > 0n;

  return (
    <Card>
      <SectionLabel>Balance</SectionLabel>
      <p>{loading ? "Loading…" : `${formatEther(balance)} ETH`}</p>
      {showWithdraw && (
        <button
          type="button"
          onClick={() => withdraw()}
          disabled={pending}
        >
          Withdraw
        </button>
      )}
      {error && <p className="text-red-500">{error.message}</p>}
    </Card>
  );
}