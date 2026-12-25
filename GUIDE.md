# Add a prompt

One prompt is one file in the `prompts` folder. You never touch the site code.

## Steps

1. Copy `prompts/_template.md`. Name the copy after the prompt, in lowercase with hyphens: `write-a-tooltip.md`. This name becomes the web address, so don't change it later.
2. Fill in the details at the top (see the table).
3. Write the prompt under `## Prompt`. Put anything people should change in square brackets, in lowercase: `[audience]`.
4. Under `blanks`, list each one with what you used when you tested it: `audience: first-time buyers`. If you pasted something long, describe it instead: `notes: 6 short interview notes`.
5. Add the real result, one of two ways:
   - **Image:** put the file in `prompts/images`, then write its name next to `result` and describe it in `result_alt`. Remove the `## Result` line.
   - **Text:** paste it under `## Result`, exactly as the AI wrote it. Leave `result` and `result_alt` empty.
6. Look at it, then publish it.

**Preview (optional, text results only):** the card and the prompt page can show the answer drawn as the thing it describes. Put it in `previews/` with the same name as the prompt, `write-a-tooltip.html`, and copy the closest one there as a start. Use only words from the answer or its blanks. Without this file the text is shown.

| Detail | What to write |
|---|---|
| `title` | Short, starts with a verb: Write a tooltip |
| `category` | UX writing, Research and personas, UI ideas, Design systems, Figma with AI, Case studies or Design review |
| `tool` | Claude, ChatGPT, Gemini, Figma Make… Spell it the same way each time |
| `model` | The exact model name the tool shows |
| `tested` | The date, as 2026-12-24 |
| `when` | One sentence: the situation that calls for this prompt |
| `tip` | One thing that makes the result better |

## Look at it first

```bash
npm run preview
```

Open http://localhost:8820. The first time on a computer, run `npm install` before this. After a change, stop it with Ctrl+C and run it again.

If something is wrong, it names the file and the problem, and builds nothing:

```
✗ prompts/write-a-tooltip.md
    Missing: model
    The prompt uses [screen] but "blanks" does not list it
```

## Publish it

Commit the new file (and image) and push to `main`. The site updates by itself in a few minutes. If a file has a problem, the site stays as it was and GitHub shows a red cross with the reason.

You can also do this without a computer set up: on GitHub, open `prompts`, choose **Add file**, and commit.

## Good to know

- **A prompt without a result is a draft.** You see it in the preview, marked "Draft, needs a real result". It never goes on the live site.
- Remove client names, personal details and anything confidential from screenshots and text first.
- Square brackets with capitals or symbols, like `[X]`, are left alone and don't become blanks.
- To remove a prompt, delete its file.
