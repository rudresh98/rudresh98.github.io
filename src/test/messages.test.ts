import { describe, expect, it, vi } from "vitest";

describe("Language dictionaries", () => {
  it("ships English and loads every other language on demand", async () => {
    // A fresh copy of the module, without the dictionaries the test setup registers.
    vi.resetModules();
    const { hasMessages, loadMessages, messagesFor, subscribeMessages } =
      await import("@/lib/messages");
    const { en } = await import("@/lib/messages/en");
    expect(hasMessages("en")).toBe(true);
    expect(hasMessages("de")).toBe(false);
    // Until a language arrives, callers get English instead of crashing.
    expect(messagesFor("de").chrome.letsTalk).toBe(en.chrome.letsTalk);

    const listener = vi.fn();
    const unsubscribe = subscribeMessages(listener);
    const de = await loadMessages("de");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(hasMessages("de")).toBe(true);
    expect(messagesFor("de")).toBe(de);
    expect(de.chrome.letsTalk).not.toBe(en.chrome.letsTalk);
    // Loading it again reuses the dictionary and notifies nobody.
    expect(await loadMessages("de")).toBe(de);
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    expect(hasMessages("ja")).toBe(false);
  });
});
