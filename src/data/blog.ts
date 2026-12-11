import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building an Agent Model Router for Risk-Aware LLM Workflows",
    excerpt:
      "How I built a cost-aware Agent Model Router that selects the cheapest eligible LLM, verifies workflow outputs, escalates failures, and safely abstains when evidence or budgets are insufficient.",
    content: `
As multi-agent systems grow, model selection becomes more than an API configuration choice. Every agent call has a task category, risk level, cost limit, quality requirement, and potentially sensitive data. I built the Agent Model Router to make those decisions explicit and repeatable.

### The Challenge

The router needed to choose a model for each step of a planner → worker → synthesizer workflow while enforcing provider restrictions, quality floors, context limits, tool requirements, data-approval rules, and worst-case budgets.

### Evidence-Backed Model Selection

I maintained a capability registry by model, agent role, and task category. Conservative Bayesian lower bounds prevent an under-tested model from appearing reliable too quickly. A model must earn trust through evidence, while observed performance can be measured and compared.

### Routing as a Guarded Decision

For every call, the router first evaluates hard constraints and removes ineligible models. It then selects the cheapest remaining candidate rather than automatically choosing the strongest or most expensive option.

The FastAPI backend exposes health, model catalog, workflow, benchmark, routing, and cost-trace endpoints. A React and TypeScript dashboard makes each routing decision and run visible instead of hiding it behind an opaque API call.

### Verification and Safe Failure

The bounded workflow sends agent outputs through deterministic schema and rule checks before an optional independent LLM judge. Failed answers are escalated with verification evidence. If outputs remain unverified or the workflow exhausts its budget, the system safely abstains instead of presenting a weak answer as reliable.

### Benchmarking the Strategy

I added a reproducible benchmark comparing five routing strategies on generated tasks. Guarded profiling tools can also measure real providers and build capability profiles, with the hosted demo intentionally running in simulation mode so it works without provider API keys. These benchmark figures are simulated and are not presented as production performance claims.

### What I Learned

Reliable agent systems need both routing policy and verification policy. Cost optimisation is useful, but it only becomes safe when eligibility constraints, evidence, traceability, escalation, and fallback behaviour are designed together.
    `,
    date: "2026-12-11",
    readTime: "6 min read",
    tags: ["LLM Routing", "FastAPI", "AI", "Case Study"],
    slug: "building-risk-aware-agent-model-router",
  },
  {
    id: "2",
    title: "Why I Switched from Create React App to Next.js",
    excerpt:
      "After building several projects with CRA, here is why Next.js App Router changed how I think about React applications — and why I will never go back.",
    content: `
Create React App was my entry point into React. It worked fine for small projects but as my applications grew I kept hitting the same walls.

## The Problems with CRA

No built-in routing, no server-side rendering, slow builds, and a bloated dependency tree that was impossible to customize without ejecting.

## Enter Next.js App Router

The App Router changed everything. File-based routing that just works. Server components that reduce JavaScript sent to the browser. Built-in image optimization. Edge functions. And \`next/font\` for zero-layout-shift font loading.

## The Learning Curve

The mental model shift from client-only to server-first takes time. Understanding when to use Server Components vs Client Components, how layouts work, and how to handle data fetching at the right level — these took practice.

## My Recommendation

If you are building anything beyond a simple prototype, start with Next.js. The App Router is opinionated in the right ways and the deployment experience on Vercel is genuinely magical.
    `,
    date: "2025-02-20",
    readTime: "4 min read",
    tags: ["Next.js", "React", "Web Development"],
    slug: "switched-cra-to-nextjs",
  },
  {
    id: "3",
    title: "Understanding TypeScript Generics — A Practical Guide",
    excerpt:
      "Generics confused me for months. Here is the mental model that finally made them click, with real examples from projects I have built.",
    content: `
TypeScript generics are one of those concepts that look intimidating but become obvious once the mental model clicks.

## The Simple Mental Model

Think of generics as variables for types. Just like a function takes a value and returns a value, a generic function takes a type and returns a type.

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

The \`T\` here is a type variable. When you call \`identity("hello")\`, TypeScript infers that \`T\` is \`string\`. When you call \`identity(42)\`, \`T\` is \`number\`.

## Real World Example

In my portfolio project I use a generic API response type:

\`\`\`typescript
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}
\`\`\`

This means I can have \`ApiResponse<User>\`, \`ApiResponse<Project[]>\`, or any other shape — all with full type safety.

## Constraints

You can constrain generics to only accept certain types:

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
\`\`\`

This ensures \`key\` is always a valid key of the object passed in.

## Practice Makes Perfect

The best way to learn generics is to use them in real code. Start with simple cases and gradually increase complexity.
    `,
    date: "2025-01-10",
    readTime: "6 min read",
    tags: ["TypeScript", "Programming", "Tutorial"],
    slug: "typescript-generics-practical-guide",
  },
];