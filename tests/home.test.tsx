import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { PracticeDesk } from "@/components/practice-desk";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { phrases } from "@/lib/language-forge";

describe("home page", () => {
  it("renders the App shell desk, every phrase in the bank, the honest note and the hub footer", () => {
    const html = renderToString(<Home />);
    expect(html).toContain("Make a phrase stay with you");
    for (const phrase of phrases) expect(html).toContain(phrase.thai);
    expect(html).toContain("Illustrative content");
    expect(html).toContain('href="https://bookchaowalit.com/"');
    expect(html).toContain('href="#main"');
    expect(html).not.toContain("08 MIN");
  });
  it("opens the first phrase with its prompt, hides its meaning and keeps Check disabled until an answer is picked", () => {
    const html = renderToString(<Home />);
    expect(html).toContain(phrases[0].prompt);
    expect(html).not.toContain(`Meaning: ${phrases[0].meaning}`);
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Check phrase<\/button>/);
    expect(html).toContain("None of 4 checked yet");
  });
  it("shows an empty state when there are no phrases", () => {
    const html = renderToString(<PracticeDesk items={[]} />);
    expect(html).toContain("No phrases yet");
  });
});

describe("site files", () => {
  it("points robots and the sitemap at the site's own domain", () => {
    expect(robots().sitemap).toBe("https://language.bookchaowalit.com/sitemap.xml");
    expect(sitemap()[0].url).toBe("https://language.bookchaowalit.com/");
  });
});
