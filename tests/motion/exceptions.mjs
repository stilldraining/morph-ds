// Exceptions to the motion checks (scripts/check-motion.mjs), in one place, each with its reason
// and the owner's approval. An entry the owner hasn't approved (approved: null) still fails the
// check, so nothing is excused quietly: an AI that hits the check proposes an entry here and asks.
//
//   untested:  a declared move no audit step plays.                      { component, part, because, approved }
//   handBuilt: motion code the check would otherwise reject, in one
//              function, so many times (a new one beside it still fails). { file, fn, kind, count, because, approved }
//
// `approved` is who approved it and when, in their words: "owner 2026-12-05".

export const untested = [];

export const handBuilt = [
  {
    file: "components/ui/sidebar.tsx",
    fn: "Sidebar",
    kind: "after an animation",
    count: 1,
    because:
      "When the width's spring ends, the width hands back to its class, which is in rem, so a later zoom or font change still fits; the spring itself runs on a motion value.",
    approved: "owner 2026-12-05, as the independent evaluator agreed",
  },
  {
    file: "components/ui/sidebar.tsx",
    fn: "Sidebar",
    kind: "style write",
    count: 1,
    because:
      "Measuring, not motion: the inline width comes off for one synchronous read of where the class puts it, and the width value sets it again before the next paint. Motion's layout prop would measure for us but animates by scale, squashing the labels.",
    approved: "owner 2026-12-05, as the independent evaluator agreed",
  },
  {
    file: "components/ui/sheet.tsx",
    fn: "useScrollLock",
    kind: "style write",
    count: 6,
    because:
      "The page's scroll lock, not motion: it hides the scrollbar and pads the body by its width, so nothing shifts (owner 2026-12-05), and publishes the scrollbar's width as --scroll-lock-gap for fixed parts; counted, so locks closing out of order don't undo each other (the evaluator's change). Base UI's lock keeps the scrollbar's strip (scrollbar-gutter: stable), which the backdrop can't cover, and has no option to change it.",
    approved: "owner 2026-12-05, as the independent evaluator agreed",
  },
];
