# Resume sources

LaTeX sources for Karanvir (Karan) Khanna's resume.

| File | Output | Pages | Body size |
| --- | --- | --- | --- |
| `resume.tex` | master / detailed version | 2 | 10.5pt |
| `resume_one_page.tex` | strict one-page version | 1 | 10pt |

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
latexmk -C        # remove aux/log/fls/fdb files and the local PDFs
```

`resume/*.pdf` is gitignored; the committed PDFs live in `public/`.

## Layout rules

- Page geometry is `geometry` with 0.5in left/right and 0.45in top/bottom margins.
  Do not shrink them.
- Body text: 10.5pt on the two-page master, 10pt on the one-pager, set once with
  `\fontsize{...}\selectfont` right after `\begin{document}`.
- Spacing is positive only. There are no negative `\vspace` hacks: block gaps come
  from `itemsep=5pt` (two-page) / `4pt` (one-page) on the outer list, bullet gaps
  from `itemsep=1.5pt`, and section gaps from `\titlespacing*{\section}{0pt}{9pt}{5pt}`.
  If content overflows, CUT content; never squeeze spacing.
- Section headings are small caps with a rule; dates are right-aligned via the
  `tabular*` in `\resumeSubheading` / `\resumeProjectHeading`.
- `resume.tex` must stay at exactly 2 pages and `resume_one_page.tex` at exactly 1.
- Orphan protection is automatic, not manual: there is no forced `\newpage`. Every
  `\section` in `resume.tex` is preceded by `\needspace{5-6\baselineskip}` plus
  `\nopagebreak`, and `\resumeSubheading` / `\resumeProjectHeading` each start with
  `\needspace` (4 and 3 `\baselineskip`) and end with `\nopagebreak`, so a heading
  always carries its first bullets onto the same page. Re-check the break after any
  content change with `pdftotext -layout -f 1 -l 1 resume.pdf -` (page 1 must not end
  on a heading).

## ATS rules (do not break these)

- Single column, no tables for layout other than the two-cell heading rows, no
  images, no icons, no text in headers or footers (`\pagestyle{empty}`).
- Section titles are exactly: Summary, Experience, Projects, Skills, Education, Awards.
- Bullets are plain `\textbullet`; `\pdfgentounicode=1` plus `\usepackage[T1]{fontenc}`
  keep the extracted text ligature-free.
- No em or en dashes anywhere. Use commas, colons, periods, or "to" for ranges.
  Dates are written `Jun 2024 - Sep 2025` with a plain hyphen.
- No `$\sim$`; write "roughly"/"about" instead. No `$\rightarrow$`; write "to".
- Keep the role keywords present and natural: Software Engineer, Machine Learning,
  Backend, Distributed Systems, Full Stack, Python, TypeScript, React, FastAPI, GCP,
  AWS, Docker, Kubernetes, PyTorch, LLM, RAG, Optimization.

## Verify after every change

```sh
pdfinfo resume.pdf | grep Pages                 # 2
pdfinfo resume_one_page.pdf | grep Pages        # 1
pdftotext resume.pdf - | grep -c "—\|–"         # 0
pdftotext -raw resume.pdf - | head -40          # title, dates, company must read in order
grep Overfull resume.log                        # should be empty
pdftoppm -r 80 -png resume.pdf /tmp/page        # eyeball the render
```

A bbox collision check (`pdftotext -bbox-layout`) should show no two lines
overlapping vertically by more than ~1pt (adjacent font bounding boxes graze).

## Content rules

- Escape LaTeX specials in content: `%` `&` `$` `#` `_` as `\%` `\&` `\$` `\#` `\_`.
- Every claim should be traceable to the fact dossier; do not add metrics that are
  not sourced. Do not use the GitHub contribution-calendar number.
