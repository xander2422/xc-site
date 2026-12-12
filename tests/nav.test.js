import { navLinks } from "../src/lib/nav.js";

test("Videos link only when there are videos", () => {
  expect(navLinks(false).map(([l]) => l)).toEqual(["Journey", "Services", "FAQ"]);
  expect(navLinks(true).map(([l]) => l)).toEqual(["Journey", "Services", "Videos", "FAQ"]);
});
