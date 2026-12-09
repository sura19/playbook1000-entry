// The First $1,000 Playbook — entry program.
//
// Writes one short plan (895 chars) for making $1,000 in the first week
// with an AI agent: an after-hours maintenance-call triage agent sold to
// small property managers. Stdlib only; no network, no other runtimes.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "Day 1: pick one buyer \u2014 small property managers (50\u2013200 units) who lose tenants to 2am maintenance calls left on voicemail.",
  "Your agent lists 60 in your city, reads their reviews for \u2018nobody answered\u2019, and builds one demo: it answers a tenant call, triages a burst pipe from a noisy neighbour, texts the on-call plumber and logs it.",
  "Days 2\u20133: email 60 owners the demo: \u2018One 2am call-out costs $300\u2013$500. This answers every call for $275.\u2019 Expect 50 to ignore you; 10 reply, 6 take a demo, 1 no-show.",
  "Days 4\u20135: run each demo on their own vendor list; close 4 at $275, paid by card link before install.",
  "Days 6\u20137: install each in 2 hours; one tenant kept covers the fee.",
  "Maths: aim for 5, need 4 \u2014 4 \u00d7 $275 = $1,100, less ~3% card fees ($33) = $1,067 in by day 7.",
  "Cost to start: $0. If managers stall, pitch the same demo to storage operators.",
  "First step tonight: list 20 property managers near you.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
