---
name: borough
description: See what the code actually did, from Borough's recorded traces, errors and problems, with the bh command, before guessing. Use when a test fails, something errors, crashes or panics, an error or stack trace shows in the terminal or logs, a request or command is slow, someone asks why something happened, a production issue or a problem id such as P-12 comes up, you cannot reproduce a bug, or after deploying a change.
---

# See what happened, with `bh`

This repo's programs send Borough a record of each request, query, command, job, log line and error, joined into traces. Read them before you guess, and before you read code to work out what ran.

## This repo

This repo's app is `jxd`. The commands pass `--app jxd`, which covers it and everything under it.

## When

Look at the records in these cases, before you guess.

- **A test failed.** See what the code did in it: `bh telemetry tail --env local --trace last --app jxd`.
- **An error, panic or stack trace** shows in the terminal or the logs.
- **Someone asks why something happened,** or why it is slow.
- **Before you say you cannot reproduce it.** Production's records may show it: `bh telemetry problems --env all --app jxd`.
- **After a deploy.** `bh telemetry since 4f2a91c --app jxd`, with the deployed commit, says what it broke.
- **An app is down, or an alert fired.** `bh telemetry alerts --app jxd` says what is alerting.
- **A check failed.** `bh telemetry why docs`, with the check's name from `bh telemetry checks --app jxd`, shows how far its newest failed run got.

## Rules

These hold for every `bh` command.

- **`bh` never asks outside a terminal.** A missing value is an error that names the flag to pass.
- **Every command shows `production` unless you pass `--env`.** Records from a laptop are `local`.
- Pass `--env local` after a local run, and `--env all` when unsure.
- **No records for a run means that code sends none.** Say so, and add the signal (below), rather than concluding nothing ran.
- **An empty result is real.** A wrong command, flag, column, field, app path or problem id is an error, not an empty answer.
- Only a misspelt value in a `where` matches nothing.
- **"inconclusive" means the records do not show a cause.** Say so. Do not invent one.
- **`--plain` is for parsing:** tab-separated, nothing cut. The next commands worth running go to standard error.
- **Keep what you found** with `bh telemetry note P-12 "Credits ran out."`, so the next person or agent sees it.

## Keys and tokens

Set `BOROUGH_KEY` to a key with `records:read`, which a person makes with `bh keys new agent --allow records:read --app acme/reader`. Every read uses it, within its app path.

A note, a close or a sync needs `BOROUGH_TOKEN`, an access token from `bh signin --print-token`. With neither, `bh` reads the keychain, which can wait on a dialog nobody sees, so run each command with a timeout, such as `timeout 60 bh telemetry problems`.

## Commands

```bash
bh telemetry tail --env local --trace last --app jxd
bh telemetry trace last --env local --plain --app jxd
bh telemetry tail --env local --errors --once --app jxd
bh telemetry problems --env all --app jxd
bh telemetry why P-12 --plain
bh telemetry since 4f2a91c --env all --app jxd
bh telemetry schema
bh telemetry query "select name, count(*) from records where outcome = 'error' and at > now() - interval '1 hour' group by 1 order by 2 desc"
bh telemetry note P-12 "Credits ran out. Added a balance check."
bh people show ada@example.com
bh telemetry events --app jxd
bh telemetry views --app jxd
bh telemetry view sign-ups --app jxd
bh telemetry checks --app jxd
bh telemetry alerts --app jxd
bh telemetry why docs --plain
```

`--help` on any command describes every flag and every `--plain` field.

- `tail --trace last` and `trace last` draw the newest journey as a tree: each request, query and log line.
- Each line of the tree shows how long it took, how it ended, and an error's message, why and fix.
- `tail --errors --once` prints the newest failures and stops. Without `--once`, `tail` follows live until stopped.
- `problems` lists each bug once, newest first. `why` gives one problem's journey, why, fix, `where` (file and line), `differs` and notes.
- `since` lists new and reopened problems, slower operations and names that stopped or began after a commit started to run.
- `query` runs one `SELECT` over `records` and `people`. Run `schema` first for the columns and fields.
- `people show` gives one person's attributes and newest records, by key or email.
- `events` lists the product events the repo defines, with their fields, and the ones that arrived and matched none.
- `views` lists the questions the repo keeps as views; `view` runs one by its file's name and prints its answer.

## A trace

```console
Trace 392e65fc292ff499730e63c0fd02d3eb · started 12:04:01 · took 3.5 s · 4 records

command  signin                                 3.5 s    error     acme/cli
│   The server failed.
└ request  AuthService/VerifySignIn             5 ms     error     acme/api
  │   relation "signin_attempts" does not exist
  └ query  SELECT email, code_hash FROM …       2 ms     error
next: bh telemetry trace 392e65fc292ff499730e63c0fd02d3eb --plain
```

A trace looks like this.

## When the records do not show enough

Add the signal, run it again, and look again. Borough's docs have the rest: the Rust quickstart's "Errors" and "Add your own fields", and the other quickstarts for other languages.

In Rust, with the `telemetry` crate:

- `#[tracing::instrument]` on a function records it as a span, with its arguments.
- `telemetry::set("mail.provider", "ses")` adds a field to the current operation.
- `telemetry::error(telemetry::Error::new(message).why("…").fix("…"))` says why it failed and how to fix it.
- `telemetry::rejected("signin.code.wrong")` marks a failure that is not a bug.

## Product events

To record something a person did, use a product event from `bh telemetry events --app jxd`, never a name made up in the code.

A new one goes in `.borough/telemetry/events.proto`: run `bh generate`, call the function it writes, and `bh sync` before the code ships, or Borough drops the event.

## Views

A question someone will ask again is a view: `.borough/telemetry/views/sign-ups.sql`, with `-- title:` and `-- chart:` (`number`, `line`, `bar` or `table`) lines above one `SELECT`.

`bh sync --check --app jxd` checks it, its fields and the event names it compares `name` with, and sends nothing; `bh sync --app jxd` sends it.
