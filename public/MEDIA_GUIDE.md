# Young Koncept — Media & Assets Upload Guide

This directory is pre-organised so you can upload your real photographs, videos, logos, and print samples without altering page layouts.

## Folder Structure

```text
public/
├── images/
│   ├── branding/        # Logo files (logo-light.png, logo-dark.png, favicon, brand marks)
│   ├── backgrounds/     # Hero banner, creative direction, and process banner imagery
│   ├── photography/     # Photography service showcase images
│   ├── videography/     # Videography stills and video poster frames
│   ├── graphic-design/  # Graphic design & social media campaign visuals
│   ├── printing/        # Digital offset, 1440dpi large format, and 3D spot varnish samples
│   ├── portfolio/       # Portfolio gallery project images
│   └── team/            # Studio environment and verified team portraits
├── videos/              # Optional hero showreel (MP4/WebM) and videography clips
├── icons/               # Custom SVG icons or app manifest icons
└── fonts/               # Optional custom licensed font files
```

## How to Activate Your Uploaded Images

1. Save your optimised image (`.webp`, `.avif`, `.jpg`, or `.png`) into the matching folder above.
2. Open `lib/media.ts` (for site-wide hero, about, process, and service visuals) or `lib/portfolio.ts` (for portfolio projects).
3. Replace `src: null` with the path starting from `/` (do **not** include `public`), for example:
   ```ts
   src: "/images/backgrounds/hero-showcase.webp",
   ```
4. For portfolio items in `lib/portfolio.ts`, also set `isPlaceholder: false` and update the project title, summary, and scope.
5. For custom logo files, set `BRAND_LOGOS.light` and `BRAND_LOGOS.dark` in `lib/media.ts`.

Next.js automatically serves AVIF and WebP optimised variants for every local image configured this way.
