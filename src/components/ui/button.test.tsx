import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Button } from "./button";

test("renders a button with its label", () => {
  render(<Button>Join us</Button>);
  expect(screen.getByRole("button", { name: "Join us" })).toBeInTheDocument();
});
