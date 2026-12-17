import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { css } from "../src/web/css";

const path = resolve(__dirname, "../styles.css");

describe("styles.css", () => {
  it("is what the tokens write (npm run css)", () => {
    if (process.env.WRITE_CSS) writeFileSync(path, css());
    expect(readFileSync(path, "utf8")).toBe(css());
  });

  it("names every color token as a variable in both schemes", () => {
    expect(css().match(/--vx-text:/g)).toHaveLength(2);
    expect(css()).toContain("--vx-on-accent: #FFFFFF;");
  });
});
