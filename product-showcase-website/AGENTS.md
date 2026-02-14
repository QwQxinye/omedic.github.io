# AGENTS.md - Agentic Coding Guidelines

## Project Overview

Next.js 16 + React 19 + TypeScript product showcase website using Tailwind CSS and shadcn/ui components.

## Commands

```bash
# Development server with Turbopack
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Run ESLint
pnpm lint
```

**Note:** No test framework is currently configured. If adding tests, use Jest or Vitest with React Testing Library.

## Code Style Guidelines

### Imports

- Use `@/` path alias for project imports (e.g., `@/components/ui/button`)
- Group imports: React, external libs, internal, types
- Use `type` keyword for type-only imports:
  ```ts
  import type { Metadata } from 'next'
  import { cva, type VariantProps } from 'class-variance-authority'
  ```

### Formatting

- Single quotes for strings
- No semicolons (ASI)
- 2-space indentation
- No trailing commas in multi-line objects
- Max line length: 80-100 characters

### Naming Conventions

- **Components:** PascalCase (e.g., `ProductCard`, `Button`)
- **Files:** kebab-case for components (e.g., `product-card.tsx`)
- **Hooks:** camelCase with `use` prefix (e.g., `useMobile`, `useToast`)
- **Utils:** camelCase (e.g., `cn`, `getProductById`)
- **Types/Interfaces:** PascalCase (e.g., `Product`, `ButtonProps`)
- **Constants:** UPPER_SNAKE_CASE for true constants

### Component Patterns

- Use functional components with arrow functions
- Export components as named exports
- Use `React.forwardRef` for ref-forwarding components
- Set `displayName` for forwardedRef components:
  ```ts
  const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(...)
  Button.displayName = 'Button'
  ```

### TypeScript

- Strict mode enabled
- Prefer explicit return types on exported functions
- Use interfaces for object shapes
- Use type for unions/aliases
- Use `Readonly<>` for immutable props

### Styling

- Use Tailwind CSS utility classes
- Combine classes with `cn()` utility from `@/lib/utils`
- Use CVA (class-variance-authority) for variant components
- Follow shadcn/ui color system (primary, secondary, accent, muted, etc.)
- Use CSS variables for theming (hsl format)

### Error Handling

- Use early returns for guard clauses
- Type-safe error handling with proper types
- Validate forms with Zod schemas

### File Organization

```
app/           # Next.js App Router pages
components/    # React components
  ui/          # shadcn/ui components
hooks/         # Custom React hooks
lib/           # Utility functions, data
styles/        # Global CSS, Tailwind config
```

### Language/Locale

- Primary language: Chinese (zh-CN)
- Use Noto Sans SC for Chinese text
- Use Playfair Display for serif/English headings

## Key Dependencies

- Next.js 16 with App Router
- React 19
- TypeScript 5.7
- Tailwind CSS 3.4
- Radix UI primitives
- Lucide React icons
- Zod for validation
- React Hook Form

## Notes

- Uses pnpm (see `pnpm` section in package.json)
- Dark mode supported via `next-themes`
- Turbopack enabled for dev (`--turbo`)
