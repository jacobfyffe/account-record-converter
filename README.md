# Account Record Converter

A lightweight, browser-based utility that transforms legacy semicolon-delimited account records into valid CSV format for import into a modern accounting system.

Built with vanilla HTML, CSS, and JavaScript. No dependencies, no build step.

## Live Demo

https://jacobfyffe.github.io/account-record-converter/

## What It Does

Legacy systems often store records in a simple semicolon-delimited format:

```
field1;field2;field3
```

This breaks when a field itself contains a comma (for example, a city like `Williamsburg, KY` or a name like `Shearer, Jessica`), because the new accounting system expects comma-separated values. This tool converts the records and correctly handles fields that need quoting.

| Input (legacy) | Output (CSV) |
| --- | --- |
| `field1;field2;field3` | `field1,field2,field3` |
| `00884;Ralph's Donuts;LaFollette, TN` | `00884,Ralph's Donuts,"LaFollette, TN"` |

## CSV Quoting Rules

The converter follows RFC 4180. A field is wrapped in double quotes when it contains any of the following:

- A comma
- A double quote (which is then escaped by doubling it, `"` becomes `""`)
- A newline

Fields without these characters are passed through unchanged.

## Features

- Paste a record and convert it with one click (or Ctrl/Cmd + Enter)
- One-click copy of the converted result to the clipboard
- Clear button to reset both fields
- Sample records you can click to load and try instantly
- HTML escaping on sample display to prevent injection
- Responsive layout that works on mobile

## Usage

1. Paste a semicolon-delimited record into the input field.
2. Click **Convert Record** (or press Ctrl/Cmd + Enter).
3. Click **Copy** to copy the CSV output to your clipboard.

You can also click any of the sample records to load it into the input field.

## Tech Stack

- HTML5
- CSS3 (custom properties, responsive layout)
- Vanilla JavaScript (ES6)
- IBM Plex Mono and IBM Plex Sans via Google Fonts

## Running Locally

No build tools required. Clone the repository and open `index.html` in any modern browser:

```
git clone https://github.com/jacobfyffe/account-record-converter.git
cd account-record-converter
```

Then open `index.html`.

## License

All Rights Reserved. Copyright 2026 Jacob Fyffe.
