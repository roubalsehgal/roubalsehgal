/**
 * Blog posts — add/edit posts here. Used by the home preview, /blog, and /blog/[slug].
 */

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  longDate: string;
  category: string;
  excerpt: string;
  readingTime: string;
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "package-json-vs-package-lock",
    title: "package.json vs package-lock.json in Node.js",
    date: "2022-10-02",
    displayDate: "02.10.22",
    longDate: "2nd October 2022",
    category: "Engineering",
    excerpt:
      "They look similar, but they solve different problems. Here’s the mental model I use when both show up in a repo.",
    readingTime: "4 min read",
    content: [
      "When you open a Node.js project, you almost always see two files sitting next to each other: package.json and package-lock.json. They look related, and they are — but they are not interchangeable.",
      "package.json is the contract. It describes your project, its scripts, and the dependency ranges you are willing to accept. That caret or tilde in a version range is intentional: it tells npm which updates are acceptable over time.",
      "package-lock.json is the snapshot. It records the exact dependency tree that was installed, including nested packages and resolved versions. That lockfile is what keeps installs reproducible across machines and CI.",
      "If you only commit package.json, two developers can end up with different transitive dependency versions. If you commit the lockfile, everyone installs the same graph — until you deliberately change it.",
      "A simple rule that has served me well: edit package.json when you want to change intent, and let the lockfile update as a result of install or update. Review both in pull requests, especially when the diff is large.",
      "This post is a placeholder for now. Later, I’ll replace it with the fuller write-up and real examples from production projects.",
    ],
  },
  {
    slug: "adopting-jetpack-compose",
    title: "Adopting Jetpack Compose in a production Android app",
    date: "2025-03-18",
    displayDate: "18.03.25",
    longDate: "18th March 2025",
    category: "Android",
    excerpt:
      "Lessons from introducing Compose into an existing codebase without freezing feature delivery.",
    readingTime: "6 min read",
    content: [
      "Moving a production Android app to Jetpack Compose is less about rewriting screens and more about choosing the right seams. You rarely get a clean slate — and that is fine.",
      "We started with new surfaces. Anything greenfield shipped in Compose first. That gave the team real practice without putting critical booking flows at risk on day one.",
      "Interop mattered more than purity. ComposeView and AndroidView let us migrate screen by screen while shared ViewModels and repositories stayed stable underneath.",
      "The biggest win was not syntax. It was state ownership. Once UI became a function of explicit state, a lot of brittle view-binding logic became easier to reason about and test.",
      "Perf still needs attention. Over-recomposition, unstable params, and heavy work on the composition path will show up quickly in large lists. Measure early, especially around search and filter screens.",
      "This is dummy content for the portfolio blog. The real post will cover migration sequencing, design-system tokens, and the Compose patterns that actually stuck on the team.",
    ],
  },
  {
    slug: "genai-hackathon-shipping-lessons",
    title: "What winning a GenAI hackathon taught me about shipping",
    date: "2024-11-12",
    displayDate: "12.11.24",
    longDate: "12th November 2024",
    category: "Shipping",
    excerpt:
      "Speed matters, but clarity matters more. A few lessons from a hackathon win that still apply at work.",
    readingTime: "5 min read",
    content: [
      "Hackathons compress product development into a weekend. That pressure makes priorities obvious: pick one sharp user problem, build the smallest demo that proves it, and make the story obvious.",
      "Our winning idea was not the most complex model integration. It was the clearest product loop — natural language in, useful travel filters out, with a demo path that anyone could understand in under a minute.",
      "I still use the same checklist at work. What is the user trying to do? What is the first successful outcome? What can we fake for now without faking the value?",
      "Another lesson: presentation is part of the product. A clean narrative, a tight demo script, and visible constraints often beat a sprawling prototype with no point of view.",
      "The lasting takeaway is that generative AI is leverage, not magic. It amplifies good product taste and good engineering judgment. Without those, it just accelerates confusion.",
      "Dummy article for now — I’ll expand this later with the actual feature path, evaluation notes, and what we would do differently in a production rollout.",
    ],
  },
  {
    slug: "building-in-public-after-work",
    title: "Building in public after a long day of shipping at work",
    date: "2025-08-04",
    displayDate: "04.08.25",
    longDate: "4th August 2025",
    category: "Mindset",
    excerpt:
      "How I keep side projects moving without turning evenings into another full-time job.",
    readingTime: "5 min read",
    content: [
      "A full-time engineering job already asks for deep focus. Side projects only survive if the system around them is light enough to keep going on tired evenings.",
      "I keep the scope embarrassingly small. One feature, one page, one decision. If a task needs more than an hour of setup, it probably needs to be broken down again.",
      "Building in public helps because it creates gentle accountability. A short update, a screenshot, or a note about what blocked me is often enough to keep momentum without performative hustle.",
      "I also protect recovery. Some nights are for shipping. Some nights are for reading, walking, or doing nothing. Consistency beats intensity when the goal is years, not weeks.",
      "The tools I come back to are boring on purpose: a notes file, a single active project, and a weekly review that asks only two questions — what shipped, and what is next?",
      "This is placeholder writing for the site. Real version coming later with the exact routines, project shortlist, and mistakes I keep repeating.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getAllPosts() {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
