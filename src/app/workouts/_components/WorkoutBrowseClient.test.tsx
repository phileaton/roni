import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { WorkoutBrowseClient } from "./WorkoutBrowseClient";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => new URLSearchParams("goal=strength"),
}));

vi.mock("convex/react", () => ({
  usePaginatedQuery: () => ({
    results: [],
    status: "Exhausted",
    loadMore: vi.fn(),
  }),
}));

describe("WorkoutBrowseClient", () => {
  beforeEach(() => {
    mockPush.mockReset();
  });

  it("clears all filters with client-side navigation from the empty state", () => {
    render(<WorkoutBrowseClient initialWorkouts={[]} />);

    fireEvent.click(screen.getByRole("button", { name: "Clear all filters" }));

    expect(mockPush).toHaveBeenCalledWith("/workouts");
  });
});
