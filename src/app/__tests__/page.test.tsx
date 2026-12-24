import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Application skeleton", () => {
  it("renders the LearnLinux heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: "LearnLinux" }),
    ).toBeInTheDocument();
  });
});
