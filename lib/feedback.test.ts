import { describe, expect, it } from "vitest";
import { FEEDBACK_EMAIL, FEEDBACK_SUBJECT, feedbackHref } from "./feedback";

describe("feedbackHref", () => {
  it("drafts a mail to the feedback address with the subject", () => {
    expect(feedbackHref()).toBe(
      "mailto:jordansmithdev@gmail.com?subject=Wingspan%20score%20sheet"
    );
    expect(FEEDBACK_EMAIL).toBe("jordansmithdev@gmail.com");
    expect(FEEDBACK_SUBJECT).toBe("Wingspan score sheet");
  });

  it("encodes characters a mail link can't carry raw", () => {
    expect(feedbackHref("a@b.c", "Bugs & ideas?")).toBe(
      "mailto:a@b.c?subject=Bugs%20%26%20ideas%3F"
    );
  });
});
