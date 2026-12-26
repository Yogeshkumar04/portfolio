# Typography system

Geist variable is the shared neo-grotesque family (100–900 supported, most text uses 400–600). Instrument Serif regular is reserved for Editorial display headings and publication titles. The optional technical face is the operating system monospace stack; no third font download is required.

Fonts are self-hosted using `next/font/local`, with swap display and CSS variables. Geist WOFF2 is from Vercel's official Geist repository; Instrument Serif TTF is from Google Fonts' official font service. OFL licenses are included in `public/fonts/`. The serif is not preloaded; the shared sans is. No runtime font-service call or font npm package is needed.

Body: 16px, line-height 1.65, generally ≤70 characters. Intro descriptions: 17–19px, 1.7. Technical and metadata labels: 12–14px with restrained tracking. Desktop display: clamp(2.8rem, 6vw, 5.8rem), with a smaller mobile-specific name scale. Editorial uses a larger, lighter serif scale. Section headings: clamp(2rem, 3.4vw, 3.25rem), adjusted for Editorial. Publication titles retain comfortable line heights and wrap naturally. No uppercase display marketing headings or animated type.

The portrait has explicit dimensions and responsive `sizes`; diagrams are native text/CSS, preserving crisp labels without image bytes. There is no remote image dependency.
