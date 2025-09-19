import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../../src/components/HomePage";
import AllProviders from "../AllProviders";

describe("HomePage", () => {
  it("should render the heading and project description", () => {
    render(<HomePage />, { wrapper: AllProviders });

    expect(screen.getByText(/MOCKED_welcomeMessage/i)).toBeInTheDocument();
    expect(screen.getByText(/MOCKED_aboutProject/i)).toBeInTheDocument();
  });
});
