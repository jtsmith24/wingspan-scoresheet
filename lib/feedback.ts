/** Where "Send feedback" goes. Change the address here and nowhere else. */
export const FEEDBACK_EMAIL = "jordansmithdev@gmail.com";

/** The subject a Gmail filter sorts feedback by. */
export const FEEDBACK_SUBJECT = "Wingspan score sheet";

/** Opens a mail draft to the feedback address with the subject filled in. */
export const feedbackHref = (
  email: string = FEEDBACK_EMAIL,
  subject: string = FEEDBACK_SUBJECT
) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
