import { feedbackHref } from "@/lib/feedback";

/** The quiet line at the foot of the page: who made this, and how to reach them. */
export const FeedbackFooter = () => (
  <footer className="site-footer hand-caps">
    Unofficial, fan-made ·{" "}
    <a className="text-link" href={feedbackHref()}>
      Send feedback
    </a>
  </footer>
);
