import "@testing-library/jest-dom";
import { act, screen, within } from "@testing-library/react";

test("the portfolio entry point shows selected work and contact links", () => {
  const mount = document.createElement("div");
  mount.id = "root";
  document.body.appendChild(mount);

  act(() => {
    require("./index");
  });

  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  const workLink = within(screen.getByRole("navigation")).getByRole("link", { name: "Work" });
  expect(workLink).toHaveAttribute("href", "#work");
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
  expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute(
    "href",
    "mailto:ritikvaidyasen0@gmail.com"
  );
});
