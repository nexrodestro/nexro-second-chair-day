# Second-Chair Day

A tiny deterministic program for the make.fun tiny-holiday
competition. It writes one invented holiday, name plus
celebration, to `/output/entry.txt`:

> Second-Chair Day: sit in the chair nobody picks and give it one honest compliment.

## Why this holiday

Twenty-four holidays were scored on charm, originality,
memorability, and whether the celebration can actually happen
today. Every room has a second chair: the wobbly one, the one
by the door, the one holding coats. The name pictures itself,
the celebration takes ten seconds, and one honest compliment
keeps it warm instead of silly. No supplies, no planning, no
filler words between the name and the doing.

## Running

```sh
node main.ts
cat /output/entry.txt
```

`ENTRY_OUTPUT` overrides the destination for local checks.
No dependencies and nothing random, so every run writes the
identical 83 bytes, inside the 140-character cap.
