import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const workspaceRoot = process.cwd();

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const basePath = path.join(workspaceRoot, "src", specifier.slice(2));
      const candidates = [
        basePath,
        `${basePath}.ts`,
        `${basePath}.tsx`,
        `${basePath}.js`,
        `${basePath}.mjs`,
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return { shortCircuit: true, url: pathToFileURL(candidate).href };
        }
      }
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (/\.(avif|gif|jpe?g|png|webp)$/i.test(url)) {
      return {
        shortCircuit: true,
        format: "module",
        source: `export default { src: ${JSON.stringify(url)}, width: 1200, height: 750 };`,
      };
    }
    if (url.endsWith(".tsx")) {
      const source = fs.readFileSync(new URL(url), "utf8");
      const { outputText } = ts.transpileModule(source, {
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
          jsx: ts.JsxEmit.ReactJSX,
        },
      });
      return {
        shortCircuit: true,
        format: "module",
        source: outputText,
      };
    }
    return nextLoad(url, context);
  },
});

const {
  availabilityCopy,
  getProject,
  getProjectNeighbors,
  projects,
  sortProjectsByLatestYear,
  sortProjectsForShowcase,
} = await import("@/lib/projects");
const { contactFieldErrors, contactSchema } = await import("@/lib/contact");
const { resolveActiveSection, sectionHref } = await import("@/lib/sections");
const { getProjectSummaries } = await import("@/lib/project-gallery");
const { techLabel } = await import("@/components/TechIcon");

test("MyClub project showcase metadata, narrative, links, and 10-tech stack are configured", () => {
  const myclub = getProject("myclub");
  assert.ok(myclub, "Expected MyClub project to exist");

  assert.equal(myclub.title, "MyClub");
  assert.equal(myclub.category, "Sports and SaaS");
  assert.equal(myclub.year, "2026");
  assert.equal(myclub.kind, "personal-product");
  assert.equal(myclub.availability, "coming-soon");
  assert.equal(availabilityCopy[myclub.availability].label, "Coming soon");
  assert.equal(availabilityCopy[myclub.availability].tone, "soon");
  assert.equal(myclub.githubUrl, "https://github.com/MrKwanZ/myclub");
  assert.equal(myclub.liveUrl, undefined);
  assert.equal(myclub.galleryFolder, "myclub");
  assert.equal(myclub.narrative.problem.startsWith("I "), true);

  assert.equal(myclub.highlights.length, 3);
  for (const section of ["problem", "constraints", "decisions", "implementation", "outcome"]) {
    assert.ok(myclub.narrative[section].length > 20, `Expected narrative.${section} copy`);
  }

  assert.deepEqual(myclub.tech, [
    "typescript",
    "react",
    "nextjs",
    "node",
    "nestjs",
    "prisma",
    "postgres",
    "githubactions",
    "expo",
    "aws",
  ]);
  assert.deepEqual(
    myclub.tech.map((key) => techLabel(key)),
    [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "GitHub Actions",
      "Expo",
      "AWS",
    ],
  );
});

test("sortProjectsByLatestYear sorts newest projects first while preserving same-year order", () => {
  const sample = [
    { slug: "older", year: "2020" },
    { slug: "first-2026", year: "2026" },
    { slug: "second-2026", year: "2026" },
    { slug: "middle", year: "2023" },
  ];

  const sorted = sortProjectsByLatestYear(sample);
  assert.deepEqual(
    sorted.map((item) => item.slug),
    ["first-2026", "second-2026", "middle", "older"],
  );
});

test("Home and Projects summaries lead with finished proof and keep MyClub later", () => {
  const summaries = getProjectSummaries();
  assert.deepEqual(
    summaries.map((item) => item.slug),
    ["ncshop", "bestock-analyzer", "myclub"],
  );
  assert.equal(summaries[2]?.image, "/myclub/myclub-1.png");

  const neighbors = getProjectNeighbors("ncshop");
  assert.equal(neighbors.previous, undefined);
  assert.equal(neighbors.next?.slug, "bestock-analyzer");
});

test("sortProjectsForShowcase puts live and open-source work ahead of coming-soon work", () => {
  const sorted = sortProjectsForShowcase(projects);
  assert.deepEqual(
    sorted.map((item) => item.slug),
    ["ncshop", "bestock-analyzer", "myclub"],
  );
});

test("sectionHref sends Work and Projects to the matching home anchors", () => {
  assert.equal(sectionHref("work"), "/#work");
  assert.equal(sectionHref("projects"), "/#projects");
});

test("resolveActiveSection highlights Projects after that section reaches the header", () => {
  const tops = {
    services: -900,
    work: -200,
    projects: 128,
    about: 1400,
  };

  assert.equal(
    resolveActiveSection(["services", "work", "projects", "about"], (id) => tops[id] ?? null),
    "projects",
  );
  assert.equal(
    resolveActiveSection(["services", "work", "projects", "about"], (id) =>
      id === "projects" ? 280 : (tops[id] ?? null),
    ),
    "work",
  );
});

test("contact schema returns readable required messages and caps the challenge", () => {
  const empty = contactFieldErrors({});
  assert.equal(empty.name?.[0], "Please enter your name.");
  assert.equal(empty.email?.[0], "Please enter your email.");
  assert.equal(empty.projectType?.[0], "Please choose a project type.");
  assert.equal(empty.challenge?.[0], "Please describe the current challenge.");

  const tooLong = contactSchema.safeParse({
    name: "Alex",
    email: "alex@example.com",
    projectType: "consultation",
    challenge: "x".repeat(2001),
  });
  assert.equal(tooLong.success, false);
});
