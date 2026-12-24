# LearnLinux

Ücretsiz, açık kaynak, **%100 istemci taraflı (zero-backend)**, çoklu dağıtımlı (Multi-OS) ve çoklu dilli (TR/EN) interaktif Linux öğrenme platformu.

## Vizyon

Tarayıcı içinde gerçekçi bir POSIX terminali, kalıcı sanal dosya sistemi (VFS), çoklu dağıtım profilleri (CachyOS, Debian, Linux Mint, Arch Linux, Fedora), canlı VFS görsel gezgini ve durum bazlı görev doğrulama motoru ile kullanıcıları sıfırdan ileri seviye sistem yöneticiliğine (Sysadmin) taşımak.

## Teknoloji Yığını

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (strict)
- **Stil & UI:** Tailwind CSS v4 + shadcn/ui + Framer Motion
- **Terminal:** `@xterm/xterm` (`@xterm/addon-fit`, `@xterm/addon-web-links`)
- **Durum & Kalıcılık:** Zustand + Dexie.js (IndexedDB, JSON export/import)
- **Çoklu Dil:** `next-intl` (TR & EN)
- **Test & CI:** Vitest + React Testing Library + GitHub Actions

## Geliştirme Komutları

```bash
npm run dev        # Geliştirme sunucusu
npm run typecheck  # TypeScript tip kontrolü (tsc --noEmit)
npm run test       # Vitest test paketi (tek koşum)
npm run test:watch # Vitest izleme modu
npm run build      # Üretim derlemesi
```

## Mimari ve Geliştirme Süreci

- [Mimari Belgesi](docs/ARCHITECTURE.md)
- [Teknik Devir Günlüğü](docs/HANDOFF.md)
- [Proje Anayasası](.agent/rules/project-rules.md)
- [Tek Issue İş Akışı (`/next-issue`)](.agent/workflows/next-issue.md)
