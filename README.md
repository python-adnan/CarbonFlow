# CarbonFlow

Interactive CarbonFlow climate-fintech product prototype built with React, Vite, TypeScript, and Tailwind CSS.

## Deploy to Vercel

### Vercel dashboard

1. Download the complete source folder.
2. Create a Git repository and upload the source, including `vercel.json`, `pnpm-lock.yaml`, and the `.figma` directory.
3. In Vercel, select **Add New → Project** and import the repository.
4. Vercel will read the included configuration automatically:
   - Install: `pnpm install --frozen-lockfile`
   - Build: `pnpm build`
   - Output: `dist`
5. Select **Deploy**.

No environment variables or external services are required for this interactive prototype.

### Vercel CLI

From the project directory:

```bash
pnpm install --frozen-lockfile
pnpm dlx vercel
```

Follow the prompts. For a production deployment:

```bash
pnpm dlx vercel --prod
```

## Local production check

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm preview
```

The compiled static site is written to `dist`.
