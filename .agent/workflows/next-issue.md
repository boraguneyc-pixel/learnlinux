---
description: GitHub'dan bağımlılıkları tamamlanmış sıradaki tek issue'yu seç, izole branch'te çöz, test/build/CI geçir, PR ile kapat, HANDOFF.md güncelle ve dur.
---

# `/next-issue` — Tek Komutlu Issue Yürütücü

Kullanıcı `/next-issue` (veya `/next-issue #<no>`) yazdığında aşağıdaki adımları sırasıyla ve eksiksiz uygula:

## Adım 1 — Repo Senkronizasyonu ve Sıradaki Issue Seçimi
1. Çalışma dizininin temiz olduğunu kontrol et (`git status --short`). Beklenmeyen kirli değişiklik varsa kullanıcıya bildir ve dur.
2. `main` dalına geç ve son durumu çek:
   `git checkout main` ardından `git pull --ff-only origin main`
3. GitHub'dan açık ve kapalı issue listesini al:
   - `gh issue list --state closed --limit 200 --json number`
   - `gh issue list --state open --limit 200 --json number,title,body,milestone,labels`
4. Kullanıcı belirli bir issue numarası vermediyse: gövdesindeki tüm `Depends on #<n>` bağımlılıkları kapalı olan **en düşük numaralı açık issue'yu** seç. (Belirli bir numara verildiyse bağımlılıklarının kapalı olduğunu doğrula; kapalı değilse kullanıcıyı uyarıp dur.)
5. Seçilen issue'nun tam ayrıntılarını ve yorumlarını oku:
   `gh issue view <no> --comments`

## Adım 2 — Minimal ve Hedefli Bağlam Yükleme
- Tüm projeyi tarama. Yalnızca şu 3 kaynağı oku:
  1. Seçilen GitHub Issue içeriği ve yorumları.
  2. `docs/ARCHITECTURE.md` içinde yalnızca bu issue ile ilgili bölüm(ler).
  3. `docs/HANDOFF.md` dosyasının ilk 80 satırı (en güncel devir notları).
- Gerekirse yalnızca doğrudan import edilecek mevcut tip/kontrat dosyalarını oku.

## Adım 3 — İzole Branch Açma
- Kısa, URL-dostu bir branch adıyla `main`'den dallan:
  `git checkout -b feat/issue-<no>-<kisa-ad>`

## Adım 4 — Uygulama ve Testler
- Issue'nun **Kapsam & Alt Görevler**, **Dokunulacak Dosyalar** ve **Kapsam Dışı (Scope Guard)** kurallarına sıkı sıkıya sadık kal.
- **Figma Kontrolü:** Yalnızca UI/Tema/Yetenek Ağacı/Rozet issue'larında ve issue açıklamasında/yorumlarında açık Figma linki varsa Figma MCP kullan; yoksa Figma çağırma, Tailwind CSS + shadcn/ui + tema token'larıyla ilerle. Motor issue'larında Figma'yı asla çağırma.
- Gerekli npm paketleri bu issue'nun kapsamındaysa yalnızca o paketleri kur.
- Strict TypeScript kodu + kabul kriterlerinin tamamını ve uç durumları doğrulayan Vitest testleri yaz.
- Placeholder, sahte buton, `TODO` / `FIXME` yorumu bırakma.

## Adım 5 — Zorunlu Kalite Kapısı
Aşağıdaki komutların tamamını çalıştır ve sıfır hata aldığını doğrula (Windows PowerShell'de gerekirse `.cmd` uzantısı kullan):
1. `npx.cmd tsc --noEmit` (Linux/macOS: `npx tsc --noEmit`)
2. `npm.cmd run test` (`npm run test`)
3. UI, App Router, stil, tema, i18n veya konfigürasyon değiştiyse **zorunlu**: `npm.cmd run build` (`npm run build`)

## Adım 6 — `docs/HANDOFF.md` Güncellemesi
- `docs/HANDOFF.md` dosyasındaki `<!-- HANDOFF_ENTRIES_START -->` işaretçisinin hemen altına yeni issue girdisini ekle.
- Devir notu **en fazla 5 kısa teknik madde** içermelidir: oluşturulan temel API/kontratlar, şema/store kararları ve sonraki bağımlı issue'ların dikkat etmesi gereken noktalar.

## Adım 7 — Commit, PR, CI Doğrulaması ve Squash Merge
1. Değişiklikleri `git status` ve `git diff --stat` ile gözden geçir, kapsam dışı dosya olmadığını doğrula.
2. Conventional Commits formatında commit at:
   `git add -A` ve `git commit -m "feat(<scope>): <özet>"`
3. Branch'i gönder:
   `git push -u origin feat/issue-<no>-<kisa-ad>`
4. `Closes #<no>` içeren Pull Request aç:
   `gh pr create --base main --title "feat(<scope>): <özet> (#<no>)" --body "Closes #<no>\n\n## Özet\n...\n\n## Doğrulama\n- tsc --noEmit\n- npm run test\n- npm run build"`
5. CI kontrolünü izle:
   `gh pr checks --watch`
6. Tüm kontroller yeşil geçtiğinde PR'ı squash merge ile kapat ve branch'i sil:
   `gh pr merge --squash --delete-branch`
7. Yerel `main` dalını güncelle:
   `git checkout main` ve `git pull --ff-only origin main`

## Adım 8 — Özetle ve DUR
- Kullanıcıya şu kısa özeti sun:
  - Kapatılan Issue (`#<no>`) ve PR bağlantısı
  - Değişen/eklenen temel dosyalar
  - Doğrulama sonuçları (`tsc`, `test`, `build`, CI)
  - Bağımlılıkları açılan sıradaki önerilen issue numarası
- **Sıradaki issue'ya kesinlikle başlama ve oturumu sonlandır.**
