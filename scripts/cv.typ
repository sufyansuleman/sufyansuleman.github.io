// CV PDF, generated from the same data sources as src/pages/cv.astro.
// Compile with: typst compile --root . scripts/cv.typ public/cv.pdf
// (or: quarto typst compile --root . scripts/cv.typ public/cv.pdf)

#let profile = yaml("../src/data/profile.yml")
#let cv = yaml("../src/data/cv.yml")
#let pubcfg = yaml("../src/data/publications.yml")
#let works = json("../src/data/generated/works.json")

#let navy = rgb("#0B2545")
#let muted = rgb("#64748B")

#set page(paper: "a4", margin: (x: 2cm, y: 1.8cm))
#set text(font: "Libertinus Serif", size: 9.5pt, lang: "en")
#set par(justify: false, leading: 0.55em)
#set list(marker: [•], body-indent: 0.5em)
#show link: set text(fill: navy)
#show heading.where(level: 1): it => [
  #set text(size: 12.5pt, weight: "bold", fill: navy)
  #v(0.7em)
  #it.body
  #v(0.1em)
  #line(length: 100%, stroke: 0.5pt + navy)
  #v(0.2em)
]

#let months = ("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec")
#let fmt-date(d) = {
  if d == "present" { return "present" }
  let parts = d.split("-")
  if parts.len() == 2 { months.at(int(parts.at(1)) - 1) + " " + parts.at(0) } else { d }
}
#let get(d, k) = d.at(k, default: none)
#let entry(head, sub, body: none) = block(breakable: false, spacing: 0.9em)[
  #head \
  #if sub != none [#text(fill: muted)[#sub]]
  #if body != none [#parbreak()#body]
]

// -- Header -----------------------------------------------------------
#align(center)[
  #text(size: 19pt, weight: "bold", fill: navy)[#profile.name] \
  #v(0.1em)
  #text(size: 11pt)[#profile.title] \
  #text(size: 9.5pt, fill: muted)[
    #profile.affiliation \
    #profile.affiliation_secondary
  ] \
  #v(0.2em)
  #text(size: 9pt)[
    #link("mailto:" + profile.socials.email)[#profile.socials.email]
    · #link("mailto:" + profile.email_personal)[#profile.email_personal]
    · #link("https://sufyansuleman.github.io/")[sufyansuleman.github.io]
    · #link(profile.socials.orcid)[ORCID 0000-0001-6612-6915]
    #if profile.socials.scholar != none and profile.socials.scholar != "" [· #link(profile.socials.scholar)[Google Scholar]]
  ]
]

// -- Profile -----------------------------------------------------------
= Profile
#profile.bio_short

// -- Positions -----------------------------------------------------------
= Positions
#for p in cv.positions [
  #entry(
    [*#p.title*, #p.org],
    [#p.location · #fmt-date(p.start) to #fmt-date(p.end)],
    body: if get(p, "highlights") != none { list(..p.highlights.map(h => [#h])) } else { none },
  )
]

// -- Education -----------------------------------------------------------
= Education
#for e in cv.education [
  #entry(
    [*#e.degree, #e.field*],
    [#e.institution · #e.location · #fmt-date(e.start) to #fmt-date(e.end)],
    body: [
      #if get(e, "thesis") != none [Thesis: #e.thesis. ]
      #if get(e, "supervisors") != none [Supervisors: #e.supervisors. ]
      #if get(e, "defended") != none [Defended #e.defended. ]
      #if get(e, "note") != none [#e.note]
    ],
  )
]

// -- Grants -----------------------------------------------------------
= Grants
#list(..cv.grants.map(g => [
  #g.title, #g.funder#if get(g, "amount") != none [, #g.amount], #g.period.
  #if get(g, "note") != none [#g.note]
]))

// -- Awards -----------------------------------------------------------
= Awards
#list(..cv.awards.map(a => [#a.title, #a.org, #a.period]))

// -- Teaching and supervision -----------------------------------------------
= Teaching and supervision
#for t in cv.teaching [
  #entry(
    [*#t.title*],
    [#t.role · #t.org · #t.period],
    body: if get(t, "note") != none { t.note } else { none },
  )
]
#list(..cv.supervision.map(s => [#s.text #s.org.]))

// -- Publications -----------------------------------------------------------
= Publications

#let excluded = pubcfg.exclude
#let ov(id) = pubcfg.entries.at(id, default: (:))
#let yr(p) = ov(p.id).at("year", default: p.year)
#let kind(p) = ov(p.id).at("type", default: p.type)
#let articles = (
  works.publications
    .filter(p => p.id not in excluded)
    .filter(p => kind(p) == "journal-article" and not p.title.starts-with("Abstract "))
    .sorted(key: p => (-yr(p), p.title))
)
#let first-author = articles.filter(p => p.authors.len() > 0 and p.authors.at(0).is_self)

#text(fill: muted)[#articles.len() journal articles, #first-author.len() as first author]

#let author-line(authors) = {
  let fmt(a) = if a.is_self { strong(a.name) } else { a.name }
  if authors.len() <= 10 {
    authors.map(fmt).join(", ")
  } else {
    let head = authors.slice(0, 3).map(fmt).join(", ")
    let self-pos = authors.position(a => a.is_self)
    if self-pos != none and self-pos >= 3 {
      // Up to two names after his own, so that he is not read as the last author.
      let end = calc.min(self-pos + 3, authors.len())
      let tail = authors.slice(self-pos, end).map(fmt).join(", ")
      [#head, #if self-pos > 3 […, ]#tail#if end < authors.len() [, et al]]
    } else { [#head, et al] }
  }
}

#for p in articles [
  #block(breakable: false, spacing: 0.8em)[
    #author-line(p.authors)#if p.authors.len() > 0 [.] #p.title. #emph(ov(p.id).at("journal", default: p.journal)), #yr(p).#if p.doi != none [ #link("https://doi.org/" + p.doi)[doi:#p.doi]]
  ]
]

// -- Tools -----------------------------------------------------------
= Book
#list(..cv.books.map(b => [
  #strong[#b.title]
  #if get(b, "details") != none [ · #b.details]
  · #b.year
  #if get(b, "doi") != none [ · #link("https://doi.org/" + b.doi)[doi:#b.doi]]
]))

= Tools
#list(..cv.software.map(s => [
  #strong[#s.name], #s.role
  #if get(s, "platform") != none [ · #s.platform]
  #if get(s, "note") != none [ · #s.note]
  #if get(s, "doi") != none [ · #link("https://doi.org/" + s.doi)[doi:#s.doi]]
]))

// -- Conference abstracts and posters -----------------------------------------------------
= Conference abstracts and posters
#list(..cv.talks.map(t => [#t.title, #t.venue, #t.year (#t.type)]))

// -- Service and memberships -----------------------------------------------
= Service and memberships
#list(
  ..cv.service.map(v => [#v.title, #v.org, #v.period.#if get(v, "note") != none [ #v.note]]),
  ..cv.memberships.map(m => [#m.name, member since #m.since]),
)

// -- Consortia -----------------------------------------------------------
= Consortia
#list(..cv.consortia.map(c => [
  #strong[#c.name], #c.role · #c.period
  #if get(c, "outcome") != none [ · #c.outcome]
]))

// -- Languages -----------------------------------------------------------
= Languages
#cv.languages.map(l => [#l.language (#lower(l.level))]).join(linebreak())
