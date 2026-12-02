import { expect, it } from "vitest";
import { FEEDBACK_HREF } from "./feedback";

it("drafts a mail to the feedback address with the subject", () => {
  expect(FEEDBACK_HREF).toBe(
    "mailto:jordansmithdev@gmail.com?subject=Wingspan%20score%20sheet"
  );
});
