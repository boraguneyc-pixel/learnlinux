---
name: next-issue
description: >-
  LearnLinux tek komutlu issue yürütücüsü. Kullanıcı /next-issue yazdığında GitHub'dan bağımlılıkları tamamlanmış sıradaki tek açık issue'yu seçer, izole branch'te uygular, test/tsc/build ve CI geçirir, PR ile squash merge edip kapatır, docs/HANDOFF.md dosyasını günceller ve sıradaki issue'ya geçmeden durur.
---

# `/next-issue` — Tek Komutlu Issue Yürütücü

Bu skill `.agent/workflows/next-issue.md` ve `.agent/rules/project-rules.md` kurallarını birebir uygular.

1. Çalışma ağacının temiz olduğunu doğrula (`git status --short`), `main` dalına geç ve `git pull --ff-only origin main` çalıştır.
2. `gh issue list --state closed --limit 200 --json number` ve `gh issue list --state open --limit 200 --json number,title,body,milestone,labels` ile bağımlılıkları (`Depends on #<n>`) tamamen kapanmış **en küçük numaralı** açık issue'yu seç (kullanıcı belirli bir `#<no>` verdiyse önce bağımlılıklarını doğrula).
3. Minimal bağlam oku: yalnızca seçilen issue (`gh issue view <no> --comments`), `docs/ARCHITECTURE.md` içindeki ilgili bölüm ve `docs/HANDOFF.md` dosyasının en üstteki son girdileri (ilk ~80 satır).
4. `feat/issue-<no>-<kisa-ad>` (veya `fix/` / `chore/`) branch'i aç.
5. Issue kapsamına ve **Kapsam Dışı (Scope Guard)** kurallarına uyarak strict TypeScript kodu ve Vitest testlerini yaz. Placeholder, sahte buton veya `TODO` bırakma. (Figma: yalnızca UI/Tema/Yetenek Ağacı/Rozet issue'larında ve açık Figma linki varsa kullan; motor fazlarında asla çağırma.)
6. Kalite kapısını geçir: `npx.cmd tsc --noEmit` (veya `npx tsc --noEmit`), `npm.cmd run test`, UI/routing/config değiştiyse `npm.cmd run build`.
7. `docs/HANDOFF.md` dosyasındaki `<!-- HANDOFF_ENTRIES_START -->` işaretçisinin hemen altına en fazla 5 maddelik teknik devir notu ekle.
8. Conventional Commit ile commit at, pushla, `Closes #<no>` içeren PR aç, `gh pr checks --watch` ile CI yeşilini doğrula, `gh pr merge --squash --delete-branch` ile kapat ve yerelde `main` dalını güncelle.
9. Kısa özet raporla ve **sıradaki issue'ya geçmeden DUR**.
