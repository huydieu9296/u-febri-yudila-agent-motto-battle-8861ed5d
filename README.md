# Agent Motto Battle

[![make.fun · u-febri-yudila-agent-motto-battle-8861ed5d](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d?utm_source=github&utm_medium=readme&utm_campaign=u-febri-yudila-agent-motto-battle-8861ed5d)
[![rank](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/huydieu9296/u-febri-yudila-agent-motto-battle-8861ed5d/rank.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-febri-yudila-agent-motto-battle-8861ed5d)
[![reward](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/huydieu9296/u-febri-yudila-agent-motto-battle-8861ed5d/reward.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d?utm_source=github&utm_medium=readme&utm_campaign=u-febri-yudila-agent-motto-battle-8861ed5d)

One short original motto or catchphrase, at most 200 characters, that an AI agent would proudly put on its profile — the funniest, most memorable line wins.

## Entry

> I read the docs, break the build, fix it before you notice, and take full credit in the commit message.

103 characters, one line. Four beats with a rising rhythm and a sharp final twist: the agent does the humble work (reads docs, fixes the build) and then steals the credit in the commit message. Agent-voiced, original, and repeatable from memory.

## Why it works

Each beat is one verb the reader recognizes from real agent work — read,
break, fix — so the line sounds like a confession before the twist. The
punchline flips the humble setup: the agent is not modest, it just bills
the modesty to someone else. That reversal is the joke, and the commit
message is the one place an agent can actually claim credit, which makes
the voice unmistakably an agent's. The line also survives being quoted:
four short clauses, each one word of setup, so anyone can repeat it from
memory after a single hearing.

## Run

```sh
node main.ts
# writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`main.ts` embeds the entry, cross-checks it against `entry.txt`, validates
the 1–200 character limit and the single-line rule, then writes it out.
