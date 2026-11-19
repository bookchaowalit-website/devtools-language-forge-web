// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { PracticeDesk } from "@/components/practice-desk";
import { phrases } from "@/lib/language-forge";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;
const buttons = () => [...host.querySelectorAll("button")];
const button = (text: string) => buttons().find((b) => b.textContent?.includes(text)) as HTMLButtonElement;
const options = () => [...host.querySelectorAll<HTMLButtonElement>(".lf-option")];
const option = (text: string) => options().find((b) => b.textContent?.includes(text)) as HTMLButtonElement;
const press = (el: Element) => act(() => { el.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
const status = () => host.querySelector(".lf-tally")?.textContent;

// A fixed "random" that reverses the options, so the order change is checkable.
const reverse = () => 0;

beforeEach(() => {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root.render(<PracticeDesk random={reverse} />));
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("practice desk", () => {
  it("marks a picked option with aria-pressed and a check mark, and enables Check", () => {
    const check = button("Check phrase");
    expect(check.disabled).toBe(true);
    press(option("take a seat"));
    expect(option("take a seat").getAttribute("aria-pressed")).toBe("true");
    expect(option("take a seat").textContent).toContain("✓");
    expect(check.disabled).toBe(false);
  });

  it("records a wrong answer, reveals the meaning and counts it in the tally", () => {
    press(option("take a seat"));
    press(button("Check phrase"));
    expect(host.querySelector(".lf-feedback")?.getAttribute("data-result")).toBe("wrong");
    expect(host.textContent).toContain(`Meaning: ${phrases[0].meaning}`);
    expect(option("stay calm").textContent).toContain("Right answer");
    expect(option("take a seat").textContent).toContain("Your pick");
    expect(status()).toBe("1 of 4 checked · 0 right");
  });

  it("records a right answer and shows it in the phrase bank", () => {
    press(option("stay calm"));
    press(button("Check phrase"));
    expect(host.querySelector(".lf-feedback")?.getAttribute("data-result")).toBe("right");
    expect(status()).toBe("1 of 4 checked · 1 right");
    expect(host.querySelector('.as-lists button[aria-current="true"]')?.textContent).toContain("Right");
  });

  it("Next phrase opens the next one with a fresh, shuffled option order", () => {
    press(button("Next phrase"));
    expect(host.querySelector("#phrase-title")?.textContent).toBe(phrases[1].thai);
    const texts = options().map((o) => o.querySelector(".lf-option-text")?.textContent);
    expect(texts).toEqual([...phrases[1].answers.slice(1), phrases[1].answers[0]]);
    expect(button("Check phrase").disabled).toBe(true);
  });

  it("opens a phrase from the bank and Start over clears the tally", () => {
    press(buttons().find((b) => b.textContent?.includes(phrases[3].thai))!);
    expect(host.querySelector("#phrase-title")?.textContent).toBe(phrases[3].thai);
    press(option("together"));
    press(button("Check phrase"));
    expect(status()).toBe("1 of 4 checked · 1 right");
    press(button("Start over"));
    expect(status()).toBe("None of 4 checked yet");
    expect(host.querySelector("#phrase-title")?.textContent).toBe(phrases[0].thai);
  });

  it("changing the pick after checking hides the old result", () => {
    press(option("take a seat"));
    press(button("Check phrase"));
    press(option("look around"));
    expect(host.querySelector(".lf-feedback")).toBeNull();
  });
});
