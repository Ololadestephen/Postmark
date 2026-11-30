import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Link, Routes, Route, useNavigate } from "react-router";
import { ScrollToTop } from "../../src/components/ScrollToTop";

function Back() {
  const navigate = useNavigate();
  return <button type="button" onClick={() => navigate(-1)}>back</button>;
}

describe("ScrollToTop", () => {
  it("scrolls to the top on a new page but not on back/forward", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Link to="/start">go</Link>} />
          <Route path="/start" element={<Back />} />
        </Routes>
      </MemoryRouter>,
    );
    scrollTo.mockClear();
    fireEvent.click(screen.getByRole("link", { name: "go" }));
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    scrollTo.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "back" }));
    expect(screen.getByRole("link", { name: "go" })).toBeInTheDocument();
    expect(scrollTo).not.toHaveBeenCalled();
    scrollTo.mockRestore();
  });
});
