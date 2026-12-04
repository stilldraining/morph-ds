// The push guard: blocks a push that would publish anything private. The repository is public, so
// whatever a push sends is public from then on, history included.
//
// Git runs it before every push through .githooks/pre-push, once a checkout has been pointed at that
// folder (git config core.hooksPath .githooks; it covers every worktree of the checkout). It reads
// what the push would send: every commit the remote doesn't have yet, and every file version those
// commits add or change. It blocks the push if a commit isn't under the no-reply address, or a file
// is a key, credentials, local settings, a recording or over 25 MB, looks like a secret, or holds
// any line of the private list.
//
// The private list is .git/push-guard-private.txt, one string per line (# starts a comment). It
// lives inside .git, so it is never pushed; never write those strings anywhere else.
//
// Never bypass it with git push --no-verify: fix the commit, or fix a wrong rule here.
//
// Check without pushing:  node scripts/push-guard.mjs --range origin/main..main
// The whole history:      node scripts/push-guard.mjs --range main
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/** The only identity allowed as author or committer of a pushed commit. */
const NOREPLY = /^\d+\+stilldraining@users\.noreply\.github\.com$/;
const MAX_MB = 25;
/** File versions larger than this are checked for their name and size, not read. */
const READ_MB = 5;

const git = (args, input) => {
  const r = spawnSync("git", args, { input, maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr.toString().trim()}`);
  return r.stdout;
};
const text = (args, input) => git(args, input).toString();
const lines = (s) => s.split("\n").filter(Boolean);

/** The commits this push would send, from git's pre-push input or from --range. */
function commitsToCheck() {
  const i = process.argv.indexOf("--range");
  if (i > 0) return lines(text(["rev-list", process.argv[i + 1]]));
  const remote = process.argv[2] ?? "origin";
  const zero = /^0+$/;
  const shas = new Set();
  for (const line of lines(readFileSync(0, "utf8"))) {
    const [, localSha, , remoteSha] = line.trim().split(" ");
    if (!localSha || zero.test(localSha)) continue; // deleting a branch sends nothing
    // A new branch sends what no branch of the remote has; an existing one, what's past its old tip.
    const range = zero.test(remoteSha) ? [localSha, "--not", `--remotes=${remote}`] : [localSha, `^${remoteSha}`];
    for (const c of lines(text(["rev-list", ...range]))) shas.add(c);
  }
  return [...shas];
}

/** Paths that must never be published, whatever is in them. */
const PATH_RULES = [
  [/\.(mp4|mov|webm|mkv|avi|mp3|wav|m4a)$/i, "a recording"],
  [/\.(glb|gltf|splat|spz|ksplat|ply|onnx|gguf|safetensors|ckpt|pt|pth)$/i, "a downloaded model"],
  [/(^|\/)\.env(\.|$)/i, "an .env file", (p) => !/(^|\/)\.env\.example$/i.test(p)],
  [/\.(pem|key|p12|pfx|crt|cer|jks|keystore)$/i, "a key or certificate file"],
  [/(^|\/)id_(rsa|ed25519|ecdsa)/i, "an SSH key"],
  [/(credentials?|secrets?|service-account)[^/]*\.json$/i, "a credentials file"],
  [/(^|\/)\.claude\/settings(\.local)?\.json$/i, "local Claude settings"],
  [/(^|\/)\.(npmrc|netrc)$/i, "a login config file"],
  [/^evals\/agents\/.+\/transcript\.jsonl$/, "an agent test's transcript (they stay on this machine)"],
];

/** Contents that look like a secret. */
const SECRET_RULES = [
  ["an AWS key", /\bAKIA[0-9A-Z]{16}\b/],
  ["a GitHub token", /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ["an Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["an OpenAI-style key", /\bsk-(proj-)?[A-Za-z0-9]{32,}\b/],
  ["a Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ["a Slack or Discord webhook", /hooks\.slack\.com\/services\/|discord(app)?\.com\/api\/webhooks\//i],
  ["a Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["a Stripe key", /\b(sk|rk)_(live|test)_[A-Za-z0-9]{16,}\b/],
  ["a Notion token", /\b(secret_|ntn_)[A-Za-z0-9]{40,}\b/],
  ["an npm token", /\bnpm_[A-Za-z0-9]{36}\b/],
  ["a private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["a JWT", /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
  ["a database URL with a password", /\b(postgres(ql)?|mysql|mongodb(\+srv)?|redis|amqp):\/\/[^\s:@/]+:[^\s@/]+@/i],
  ["a password or key assignment", /\b(pass(word|wd)?|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\b\s*[:=]\s*["'][^"'\s]{12,}["']/i],
];

const privateFile = resolve(text(["rev-parse", "--git-common-dir"]).trim(), "push-guard-private.txt");
const PRIVATE = existsSync(privateFile)
  ? readFileSync(privateFile, "utf8")
      .split(/\r?\n/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s && !s.startsWith("#"))
  : [];
const holdsPrivate = (s) => {
  const lower = s.toLowerCase();
  return PRIVATE.some((p) => lower.includes(p));
};

const problems = [];
const commits = commitsToCheck();
const input = commits.join("\n") + "\n";

// Each commit's identities and message, in one call.
if (commits.length) {
  for (const record of text(["log", "--no-walk=unsorted", "--stdin", "--format=%H%x00%ae%x00%ce%x00%B%x1e"], input).split("\x1e")) {
    const [sha, author, committer, message] = record.replace(/^\n/, "").split("\0");
    if (!sha) continue;
    const subject = (message ?? "").split("\n")[0];
    if (!NOREPLY.test(author) || !NOREPLY.test(committer)) problems.push(`${sha.slice(0, 7)} "${subject}": its author or committer isn't the no-reply address`);
    if (holdsPrivate(message ?? "")) problems.push(`${sha.slice(0, 7)} "${subject}": its message holds a private string`);
  }
}

// Every file version the commits add or change, in one call (-m: a merge against each parent).
const blobs = new Map();
if (commits.length) {
  const tokens = git(["diff-tree", "--stdin", "-r", "-m", "--root", "--no-renames", "--diff-filter=AMT", "-z"], input).toString().split("\0");
  for (let i = 0; i < tokens.length; i++) {
    if (!tokens[i].startsWith(":")) continue; // a commit's id, or the end
    const [, mode, , blob] = tokens[i].split(" ");
    const path = tokens[++i];
    if (mode !== "160000" && !blobs.has(blob)) blobs.set(blob, path);
  }
}

for (const [blob, path] of blobs) {
  for (const [re, why, unless] of PATH_RULES) if (re.test(path) && (!unless || unless(path))) problems.push(`${path}: ${why}`);
  if (holdsPrivate(path)) problems.push(`${path}: its name holds a private string`);
}

// Sizes in one call, then the contents of every version small enough to read, in one more.
const sizes = new Map();
if (blobs.size) {
  for (const line of lines(text(["cat-file", "--batch-check"], [...blobs.keys()].join("\n") + "\n"))) {
    const [sha, , size] = line.split(" ");
    sizes.set(sha, Number(size));
  }
}
const toRead = [...blobs.keys()].filter((b) => {
  if (sizes.get(b) > MAX_MB * 1048576) problems.push(`${blobs.get(b)}: over ${MAX_MB} MB`);
  return sizes.get(b) <= READ_MB * 1048576;
});
if (toRead.length) {
  const out = git(["cat-file", "--batch"], toRead.join("\n") + "\n");
  let at = 0;
  while (at < out.length) {
    const eol = out.indexOf(10, at);
    const [sha, , size] = out.subarray(at, eol).toString().split(" ");
    const body = out.subarray(eol + 1, eol + 1 + Number(size));
    at = eol + 1 + Number(size) + 1;
    if (body.includes(0)) continue; // a binary file: an image or a font
    const path = blobs.get(sha);
    const content = body.toString("utf8");
    for (const [why, re] of SECRET_RULES) {
      const m = content.match(re);
      if (m) problems.push(`${path}: looks like ${why} ("${m[0].slice(0, 12)}…")`);
    }
    if (holdsPrivate(content)) problems.push(`${path}: holds a private string`);
  }
}

const summary = `${commits.length} commit(s), ${blobs.size} file version(s) checked`;
if (problems.length) {
  console.error(`\npush guard: BLOCKED, nothing was pushed (${summary})\n`);
  for (const p of new Set(problems)) console.error(`  - ${p}`);
  console.error("\nTake these out of the commits, or fix a wrong rule in scripts/push-guard.mjs, then push again.\n");
  process.exit(1);
}
console.error(`push guard: ok (${summary}${PRIVATE.length ? "" : "; no private list in .git/push-guard-private.txt"})`);
