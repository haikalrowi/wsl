## create

- ```md
  PROJECT_NAME="./"
  pnpm dlx create-next-app@^16.0.0 $PROJECT_NAME
  cd $PROJECT_NAME
  pnpm install --ignore-scripts
  pnpm dlx shadcn@latest add \
  haikalrowi/wsl/next-env \
  haikalrowi/wsl/next-prettier \
  haikalrowi/wsl/next-internationalization \
  haikalrowi/wsl/next-storyblok
  ```

- https://nextjs.org/docs/app/api-reference/cli/create-next-app
- https://prettier.io/docs/install
- https://github.com/tailwindlabs/prettier-plugin-tailwindcss
- https://nextjs.org/docs/app/guides/environment-variables
- https://next-international.vercel.app/docs/app-setup
- https://www.storyblok.com/docs/guides/nextjs

## development

- ```md
  rm -rf .next/ && pnpm run dev
  rm -rf .next/ && pnpm run build && pnpm run start
  pnpm clean && pnpm install && pnpm outdated
  pnpm clean && pnpm update --no-save --lockfile-only --ignore-pnpmfile && pnpm outdated
  ```

- ```md
  pnpm cache delete
  pnpm store prune
  rm -rf "$(pnpm store path)"
  npm cache clean --force
  ```

## with `shadcn`

- ```md
  pnpm dlx shadcn@latest add button
  ```
- ```md
  node -e 'const fs=require("fs"),cp=require("child_process"),path="components/ui/",files=fs.readdirSync(path);if(files.length){cp.spawnSync("pnpm",["dlx","shadcn@latest","add","--yes","--overwrite",...files.filter(item=>fs.statSync(path+item).isFile()).map(item=>item.slice(0,item.lastIndexOf(".")))],{stdio:"inherit"})}'
  ```

- https://ui.shadcn.com/docs/cli
- https://ui.shadcn.com/docs/changelog

## with `oxlint`

- ```md
  npx @oxlint/migrate --type-aware
  pnpm add --save-dev oxlint
  pnpm add --save-dev oxlint-tsgolint
  ```

- https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint.html#migrate-with-skills

## with `supabase.com`

- ```md
  pnpm dlx shadcn@latest add https://supabase.com/ui/r/supabase-client-nextjs.json
  ```

- https://supabase.com/ui/docs/nextjs/client

## with `husky`

- ```md
  pnpm add --save-dev husky@^9.0.0 &&
  pnpm exec husky init
  ```

- https://typicode.github.io/husky/get-started.html
