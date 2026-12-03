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
        screen.getByRole("heading", { name: "ColorStack UCalgary" })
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
