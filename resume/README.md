# Resume sources

LaTeX sources for Karanvir (Karan) Khanna's resume.

| File | Output | Pages |
| --- | --- | --- |
| `resume.tex` | master / detailed version | 2 |
| `resume_one_page.tex` | strict one-page version | 1 |

## Compile

Requires a TeX distribution (MacTeX / TeX Live). On macOS the binaries live in
`/Library/TeX/texbin`, so add that to `PATH` if `latexmk` is not found.

```sh
cd resume
latexmk -pdf resume.tex
latexmk -pdf resume_one_page.tex
```

Or with plain pdflatex (run twice so `hyperref` settles):

```sh
pdflatex resume.tex && pdflatex resume.tex
```

## Publish to the site

The site serves the PDFs from `public/`:

```sh
cd resume
latexmk -pdf resume.tex resume_one_page.tex
cp resume.pdf ../public/resume.pdf
cp resume_one_page.pdf ../public/resume_one_page.pdf
latexmk -c        # remove aux/log/fls/fdb files
```

## Editing notes

- Both files share the same preamble and the `\resumeItem` / `\resumeSubheading` /
  `\resumeProjectHeading` macros. Keep them in sync when changing style.
- Body text is `\small` at an 11pt base, i.e. 10pt. Do not go below that; if
  content overflows, cut words or adjust `\textheight` / list spacing instead.
- `resume.tex` must stay at exactly 2 pages and `resume_one_page.tex` at exactly 1.
  Verify with `pdfinfo resume.pdf | grep Pages`.
- After compiling, check the log for layout problems:
  `grep Overfull resume.log` — anything over ~10pt should be fixed by shortening
  the offending heading or bullet.
- Escape LaTeX specials in content: `%` `&` `$` `#` `_` as `\%` `\&` `\$` `\#` `\_`.
  Use `$\rightarrow$` for arrows, `$\sim$` for "approximately", `$\times$` for "x".
- Every claim should be traceable to the fact dossier; do not add metrics that are
  not sourced.
