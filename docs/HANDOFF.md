# LearnLinux — Teknik Devir Günlüğü (Handoff Log)

> **Kullanım Kuralı:** Her tamamlanan GitHub Issue için, PR merge edilmeden hemen önce `<!-- HANDOFF_ENTRIES_START -->` işaretçisinin **hemen altına** en fazla **5 kısa teknik madde** içeren yeni bir bölüm ekleyin. Yeni `/next-issue` oturumları bağlamı temiz tutmak için yalnızca bu dosyanın en üstündeki son girdileri okur.

## Girdi Şablonu

```markdown
### Issue #<no> — <Kısa Başlık> (`<YYYY-MM-DD>`)
- **Kontrat/API:** Eklenen veya değişen temel tipler, modüller ve dışa aktarımlar.
- **Mimari Karar:** Uygulamada alınan kritik teknik kararlar veya sınırlar.
- **Kalıcılık/Durum:** Varsa IndexedDB şema, store veya event değişiklikleri.
- **Doğrulama:** Çalıştırılan test kapsamı (`tsc`, `vitest`, `build`).
- **Sonraki Adım Notu:** Bağımlı issue'ların özellikle dikkat etmesi gereken nokta.
```

---

<!-- HANDOFF_ENTRIES_START -->

### Issue #0 — Proje İskeleti, Ajan Kuralları ve GitHub Planlaması (`2026-12-24`)
- **İskelet:** Next.js `16.5.3` (App Router, `src/`, `cacheComponents: true`), React `19.3.1`, TypeScript strict (`noUncheckedIndexedAccess: true`), Tailwind CSS v4 ve Vitest `5.1.2` + React Testing Library kuruldu; özellik kodu yazılmadı.
- **CI:** `.github/workflows/ci.yml` Node `24` üzerinde `npx tsc --noEmit`, `npm run test` ve `npm run build` kapılarını her `main` push/PR için zorunlu kılar.
- **Ajan Kuralları:** `.agent/rules/project-rules.md` (`always_on`), `.agent/workflows/next-issue.md` ve `/next-issue` slash komutu (`.agent/skills/next-issue/SKILL.md`) oluşturuldu.
- **Mimari & Plan:** `docs/ARCHITECTURE.md` içindeki 10 bölümlük kontratlar ile eşleşen 7 GitHub Milestone ve 28 atomik Issue (`#1`–`#28`) tanımlandı.
- **Sonraki Adım Notu:** İlk hazır geliştirme görevi **Issue #1** (VFS Çekirdek Veri Modeli, Path Çözümleyici ve Inode Ağacı). Windows PowerShell'de script policy nedeniyle `npm.cmd` / `npx.cmd` kullanın.
