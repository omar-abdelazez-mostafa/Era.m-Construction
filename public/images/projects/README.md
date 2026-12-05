# Project Portfolio Assets Directory

Place real Mo.Co Construction project images (facade renders, architectural plans, structural drawings, BIM boards, or site-supervision photos) in this directory (`public/images/projects/`).

## Recommended Specifications
- **Aspect ratio:** `4:3` (e.g., `1200x900` px or `1600x1200` px)
- **Formats:** `.webp`, `.jpg`, or `.png`
- **File size:** Keep under `400 KB` per image for fast loading on mobile networks.

## How to Wire Up Real Photos
Open `src/data/projectsData.ts` and update the matching project entry:
1. Set `image: '/images/projects/your-image-file.webp'`
2. Set `isPlaceholder: false`
3. Update `title`, `location`, `category`, and `description` in both `ar` and `en`.
