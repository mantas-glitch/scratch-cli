---
name: scratch
description: Quick scratch notes from CLI. Capture thoughts, TODOs, or snippets without leaving the terminal. Named files for different contexts.
---

# scratch - Quick CLI Notes

Capture fleeting thoughts without leaving the terminal.

## Install

```bash
npm i -g scratch-cli
```

## Usage

```bash
# Add a note
sc "remember to fix the auth bug"
sc "call client at 3pm"

# Show all notes
sc

# Clear scratch
sc -c

# List all scratch files
sc -l

# Named scratch files (contexts)
sc -f work "deploy by Friday"
sc -f ideas "new feature concept"
sc -f work     # Show work notes
```

## When to use

- Quick thoughts during coding
- Temporary TODOs
- Copy-paste snippets
- Meeting notes
- Ideas that pop up mid-task

## Storage

Notes stored in `~/.scratch/`:
- `default.md` — main scratch
- `work.md`, `ideas.md` — named files

## Notes

- Notes are timestamped automatically
- Markdown format for easy reading
- Named files let you separate contexts
- Clear when done to keep it focused
