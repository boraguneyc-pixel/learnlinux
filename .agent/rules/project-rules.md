---
trigger: always_on
description: LearnLinux proje anayasası — tek oturumda tek issue, kapsam koruması, kalite kapısı, GitHub PR/handoff disiplini ve koşullu Figma kuralı.
---

# LearnLinux Proje Anayasası (Project Rules)

Bu kurallar **her oturumda otomatik geçerlidir** ve istisnasız uygulanır.

## 1. Tek Oturum = Tek Issue Disiplini
- Her sohbet oturumunda **yalnızca 1 adet GitHub Issue** çözülür.
- Seçilen issue PR ile kapatılıp `docs/HANDOFF.md` güncellendikten sonra ajan **durur** ve kullanıcıdan yeni komut beklemeden sıradaki issue'ya kesinlikle geçmez.
- Yeni oturumlarda tüm kod tabanını gereksiz yere tarama; yalnızca ilgili GitHub Issue'yu, `docs/ARCHITECTURE.md` içindeki ilgili bölümü, `docs/HANDOFF.md` dosyasının en üstteki son girdilerini ve doğrudan bağımlı kontrat dosyalarını oku.

## 2. Sıfır Placeholder & Sıfır Yarım İş
- `TODO`, `FIXME`, `HACK`, `XXX` yorumları bırakmak **yasaktır**.
- Çalışmayan/sahte butonlar, boş `onClick` handler'ları, stub döndüren komutlar veya sahte doğrulamalar **yasaktır**.
- `.skip`, `.todo` veya sahte `expect(true).toBe(true)` testleri **yasaktır**. Her görev, gerçek durum ve uç durumları doğrulayan anlamlı Vitest testleriyle teslim edilir.

## 3. Kapsam Koruması (Scope Guard)
- Her issue'nun **Kapsam & Alt Görevler**, **Dokunulacak Dosyalar** ve **Kapsam Dışı (Scope Guard)** bölümlerine kesin biçimde uyulur.
- Gelecek issue'lara ait özellikleri "hazır el değmişken" önceden yazmak yasaktır.
- Uygulama %100 istemci taraflıdır (zero-backend). API route, sunucu veritabanı veya dış servis bağımlılığı eklenmez.
- `src/engine/`, `src/distros/` ve `src/curriculum/` katmanları React/DOM API'lerinden tamamen bağımsız saf TypeScript olarak korunur.

## 4. Zorunlu Kalite Kapısı (Pre-Close Gate)
Issue için PR açmadan ve kapatmadan önce tüm yerel kontroller sıfır hata ile geçmek zorundadır:
1. `npx tsc --noEmit` (Windows PowerShell script policy engeli varsa `npx.cmd tsc --noEmit`)
2. `npm run test` (`npm.cmd run test`)
3. UI, Next.js App Router, stil, tema, i18n veya konfigürasyon dosyalarına dokunulduysa **zorunlu olarak** `npm run build` (`npm.cmd run build`) — emin değilsen her zaman çalıştır.

> **Next.js 16 Notu:** Next.js'e özgü API, routing veya konfigürasyon yazmadan önce `node_modules/next/dist/docs/` altındaki güncel belgeleri kontrol et.

## 5. Git Branch, Conventional Commits, PR ve Handoff Zorunluluğu
- Her issue `main` dalından temiz bir feature branch ile başlatılır:
  - Özellik: `feat/issue-<no>-<kisa-ad>`
  - Düzeltme: `fix/issue-<no>-<kisa-ad>`
  - Altyapı/Test: `chore/issue-<no>-<kisa-ad>`
- Commit mesajları **Conventional Commits** standardında olmalıdır (`feat(vfs): ...`, `feat(shell): ...`, `feat(ui): ...`, `test(curriculum): ...`).
- PR açmadan önce `docs/HANDOFF.md` dosyasının en üstüne (şablonun hemen altına) sonraki oturum için **en fazla 5 maddelik** yoğun teknik devir notu eklenir ve aynı branch içinde commit edilir.
- PR, `main` dalını hedefler ve açıklamasında mutlaka `Closes #<no>` satırını içerir.
- Yerel kontroller ve GitHub Actions CI (`Typecheck, Test & Build`) yeşil geçtikten sonra PR **squash merge** ile kapatılır (`gh pr merge <pr> --squash --delete-branch`), yerelde `main` dalı `git pull --ff-only origin main` ile senkronize edilir.

## 6. Koşullu Figma Kuralı
- **Çekirdek Motor Fazlarında YASAK:** VFS, Shell Parser/Executor, Komutlar, Süreç/Ağ simülasyonu, Kalıcılık (Dexie), Distro mantığı, Objective Validator ve müfredat veri issue'larında Figma MCP araçlarını **hiç çağırma**.
- **UI / Tema / Yetenek Ağacı / Rozet Fazlarında KOŞULLU:**
  - Issue açıklamasında, yorumlarında veya kullanıcı mesajında açık bir Figma dosya/frame linki **varsa**, renk token'larını, tipografiyi, spacing değerlerini ve SVG varlıklarını doğrudan Figma'dan çekip uygula.
  - Figma linki **yoksa**, Figma'ya takılma ve sıfırdan Figma tasarımı üretmeye çalışma; Tailwind CSS + shadcn/ui + dağıtım tema token'larıyla doğrudan temiz, tutarlı, erişilebilir ve özgün arayüz üret.
