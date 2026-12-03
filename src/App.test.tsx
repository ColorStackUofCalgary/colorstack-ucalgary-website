import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, test } from "vitest";
import App from "./App";

test("shows the home page", () => {
    render(
        <MemoryRouter initialEntries={["/"]}>
            <App />
        </MemoryRouter>
    );
    expect(
        screen.getByRole("heading", {
            level: 1,
            name: /find your people in tech/i,
        })
    ).toBeInTheDocument();
});

test("shows not found for unknown pages", () => {
    render(
        <MemoryRouter initialEntries={["/nope"]}>
            <App />
        </MemoryRouter>
    );
    expect(
        screen.getByRole("heading", { name: "Page not found" })
    ).toBeInTheDocument();
});
