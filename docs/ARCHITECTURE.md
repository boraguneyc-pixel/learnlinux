# LearnLinux — Mimari ve Kontrat Belgesi

Bu belge, LearnLinux platformunun kalıcı teknik başvuru kaynağıdır. Her bölüm numaralandırılmıştır; `/next-issue` oturumlarında yalnızca ilgili issue'ya denk gelen bölümü okuyun.

---

## 1. Sistem Vizyonu ve Temel Mimari İlkeler

- **%100 İstemci Taraflı (Zero-Backend):** Hiçbir veritabanı sunucusu, kimlik doğrulama API'si veya uzaktan kod çalıştırma altyapısı yoktur. Tüm VFS, POSIX shell, süreç/servis/ağ simülasyonu, görev doğrulama ve kalıcılık kullanıcının tarayıcısında çalışır.
- **Katman İzolasyonu (Saf TypeScript Çekirdeği):** `src/engine/`, `src/distros/` ve `src/curriculum/` klasörleri React, Next.js veya tarayıcı DOM API'lerinden tamamen bağımsızdır. Bu sayede tüm çekirdek mantık Vitest altında deterministik ve milisaniyeler içinde test edilir.
- **Next.js 16 İstemci Sınırı:** Next.js 16 App Router (`cacheComponents: true`) kullanılır. `@xterm/xterm` ve `IndexedDB`/Dexie gibi yalnızca tarayıcıda çalışan modüller `"use client"` sınırının arkasında ve gerektiğinde `ssr: false` dinamik import ile yüklenir.
- **Durum Bazlı Doğrulama (Asla Metin Eşleme Yok):** Görevler kullanıcının girdiği komut metnini değil; VFS durumunu, izin bitlerini, dosya içeriğini, çıkış kodunu (`exitCode`), `stdout`/`stderr` gözlemini, servis/süreç/paket/güvenlik duvarı ve uzak SSH sunucu durumunu değerlendirir.
- **Veri-Öncelikli Genişletilebilirlik:** Yeni bir Linux dağıtımı eklemek `DistroRegistry` içine yeni bir `DistroProfile` kaydetmek; yeni bir dil eklemek ise `src/messages/<locale>.json` dosyası eklemek kadar yalındır.

---

## 2. Kanonik Klasör Yapısı

```text
src/
├── app/                          # Next.js 16 App Router (Faz 7'de [locale] yönlendirmesi)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── engine/                       # Saf TypeScript simülasyon çekirdeği (React/DOM yok)
│   ├── vfs/                      # Inode tabanlı VFS, POSIX izinler, diff olayları, snapshot
│   │   ├── types.ts
│   │   ├── path.ts
│   │   ├── permissions.ts
│   │   ├── diff.ts
│   │   └── vfs.ts
│   ├── shell/                    # POSIX Lexer, AST Parser, Expander, Executor, Autocomplete
│   │   ├── types.ts
│   │   ├── lexer.ts
│   │   ├── parser.ts
│   │   ├── expander.ts
│   │   ├── registry.ts
│   │   ├── executor.ts
│   │   └── completion.ts
│   ├── commands/                 # Modüler komut setleri
│   │   ├── core/                 # ls, cat, touch, mkdir, cp, mv, rm, ln, tree, find, stat, file
│   │   ├── text/                 # grep, head, tail, wc, sort, uniq, cut, tr, sed, awk, diff, tee, xargs
│   │   ├── system/               # chmod, chown, sudo, su, id, whoami, uname, df, du, free, man, fastfetch, ps, kill, systemctl, journalctl, crontab
│   │   ├── network/              # ping, ip, ss, dig, curl, ufw, ssh, scp
│   │   ├── pkg/                  # Ortak PackageManager + pacman, paru, apt, dpkg, dnf adaptörleri
│   │   └── interactive/          # Saf TS ANSI TUI durum makineleri: nano, vim, less, htop
│   ├── process/                  # Süreç tablosu, systemd servis motoru, journald, cron
│   │   ├── types.ts
│   │   ├── process-manager.ts
│   │   ├── service-manager.ts
│   │   ├── journal.ts
│   │   └── cron.ts
│   ├── network/                  # Çoklu sunuculu sanal ağ, mock HTTP, firewall, SSH/SCP köprüsü
│   │   ├── types.ts
│   │   └── virtual-network.ts
│   ├── persistence/              # Dexie.js IndexedDB şeması, depo, JSON export/import
│   │   ├── db.ts
│   │   ├── repository.ts
│   │   └── export-import.ts
│   └── session/                  # Tüm motorları birleştiren ShellSession cephesi
│       └── session.ts
├── distros/                      # Genişletilebilir Multi-OS kayıt defteri
│   ├── types.ts
│   ├── registry.ts
│   └── profiles/                 # cachyos.ts, arch.ts, debian.ts, mint.ts, fedora.ts
├── curriculum/                   # Oyunlaştırma, yetenek ağacı, doğrulayıcı ve görev paketleri
│   ├── types.ts
│   ├── validator.ts
│   ├── scoring.ts
│   ├── skill-tree.ts
│   ├── easter-eggs.ts
│   └── missions/
│       ├── tier0-basics.ts
│       ├── tier1-text-pipes.ts
│       ├── tier2-permissions-env.ts
│       ├── tier3-distros.ts
│       ├── tier4-processes-services.ts
│       ├── tier5-networking-ssh.ts
│       └── boss-scenarios.ts
├── store/                        # Zustand istemci durum dilimleri
│   ├── sessionStore.ts
│   ├── uiStore.ts
│   └── progressStore.ts
├── components/                   # React UI katmanı
│   ├── ui/                       # shadcn/ui temel bileşenleri
│   ├── terminal/                 # @xterm/xterm sarmalayıcı ve TUI köprüsü
│   ├── vfs-explorer/             # Canlı VFS ağacı, inode/izin denetçisi, diff akışı
│   ├── workspace/                # Bölünmüş çalışma alanı, üst bar, distro switcher, yedekleme
│   ├── curriculum/               # Görev paneli, kademeli ipucu çekmecesi, boss HUD
│   └── gamification/             # İnteraktif yetenek ağacı, rozetler, easter egg vitrini
├── i18n/                         # next-intl yapılandırması ve yardımcıları
├── messages/                     # tr.json, en.json (+ kolayca yeni dil JSON dosyaları)
└── lib/                          # Genel yardımcılar (cn, formatters)
```

---

## 3. Virtual Filesystem (VFS) ve Diff Kontratı (Faz 1)

VFS, gerçekçi hardlink/symlink, `stat`, `chmod`/`chown` ve komut sonrası canlı görsel diff desteği için **inode tabanlı** tasarlanır.

```ts
export type InodeId = number;
export type VfsNodeType = "file" | "directory" | "symlink";

export interface VfsNodeBase {
  id: InodeId;
  type: VfsNodeType;
  mode: number;          // POSIX bitmask (örn. 0o755, 0o644, 0o1777)
  uid: number;           // 0 = root, 1000 = learner
  gid: number;
  owner: string;
  group: string;
  linkCount: number;
  size: number;
  atime: number;         // epoch ms
  mtime: number;
  ctime: number;
}

export interface VfsFileNode extends VfsNodeBase {
  type: "file";
  content: string;
  encoding?: "utf8" | "binary-stub";
}

export interface VfsDirectoryNode extends VfsNodeBase {
  type: "directory";
  children: Record<string, InodeId>;
}

export interface VfsSymlinkNode extends VfsNodeBase {
  type: "symlink";
  target: string;
}

export type VfsNode = VfsFileNode | VfsDirectoryNode | VfsSymlinkNode;

export interface UserContext {
  uid: number;
  gid: number;
  username: string;
  groups: string[];
  home: string;
  umask: number;         // varsayılan 0o022
}

export type VfsChangeKind =
  | "created"
  | "modified"
  | "deleted"
  | "chmod"
  | "chown"
  | "moved";

export interface VfsChangeEvent {
  kind: VfsChangeKind;
  path: string;
  previousPath?: string; // moved için
  nodeType: VfsNodeType;
  modeBefore?: number;
  modeAfter?: number;
  timestamp: number;
}

export interface VfsSnapshotV1 {
  schemaVersion: 1;
  nextInodeId: InodeId;
  rootId: InodeId;
  nodes: Record<string, VfsNode>;
}
```

### Temel VFS Kuralları
- **Path çözümleme:** `.` ve `..` normalleştirilir, çoklu `/` tekilleştirilir, symlink döngüleri (max derinlik `40`) `ELOOP` hatası üretir.
- **İzin denetimi:** `uid === 0` (root/`sudo`) okuma/yazma/çalıştırma izinlerini aşar (çalıştırma için en az bir `x` biti kuralı korunur). Diğer kullanıcılar için owner -> group -> other sırasıyla `r (4)`, `w (2)`, `x (1)` kontrol edilir.
- **Transaction / Diff kaydı:** `ShellSession` her komut öncesi diff tamponunu temizler; komut bitiminde üretilen `VfsChangeEvent[]` listesi hem canlı VFS Diff Paneline hem de Objective Validator'a aktarılır.

---

## 4. POSIX Shell Parser, AST, Executor ve İnteraktif TUI Kontratı (Faz 2 & 3)

### 4.1 AST Şeması (`src/engine/shell/types.ts`)
```ts
export type WordPart =
  | { kind: "literal"; value: string }
  | { kind: "single_quoted"; value: string }
  | { kind: "double_quoted"; parts: WordPart[] }
  | { kind: "variable"; name: string; fallback?: string }
  | { kind: "command_sub"; raw: string };

export interface WordNode {
  parts: WordPart[];
  raw: string;
}

export interface RedirectNode {
  fd: number;            // 0 stdin, 1 stdout, 2 stderr
  op: ">" | ">>" | "<" | "2>" | "2>>" | "&>" | "2>&1" | "<<";
  target: WordNode;
  heredocBody?: string;
}

export interface AssignmentNode {
  name: string;
  value: WordNode;
}

export type AstNode =
  | {
      type: "command";
      name: WordNode | null;
      args: WordNode[];
      assignments: AssignmentNode[];
      redirects: RedirectNode[];
      background?: boolean;
    }
  | { type: "pipeline"; negated: boolean; commands: AstNode[] }
  | { type: "logical"; operator: "&&" | "||"; left: AstNode; right: AstNode }
  | { type: "sequence"; statements: AstNode[] }
  | { type: "subshell"; body: AstNode; redirects: RedirectNode[] };
```

### 4.2 Komut ve İnteraktif Program Kontratı
```ts
export interface TerminalSize {
  cols: number;
  rows: number;
}

export interface InteractiveProgram {
  readonly name: string;
  render(size: TerminalSize): string; // ANSI escape ekran çıktısı
  onInput(
    data: string,
    size: TerminalSize,
  ): { output: string; done?: boolean; exitCode?: number };
}

export interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  cwd?: string;
  envPatch?: Record<string, string | undefined>;
  interactiveSession?: InteractiveProgram;
}

export interface CommandDefinition {
  name: string;
  aliases?: string[];
  summaryKey: string;    // i18n anahtarı
  usage: string;
  manPageKey: string;
  execute(ctx: CommandContext): CommandResult;
}
```

- **İnteraktif TUI Tasarımı (`nano`, `vim`, `less`, `htop`):** Komut, doğrudan tarayıcıya dokunmak yerine `InteractiveProgram` döndürür. `@xterm/xterm` bileşeni aktif bir `InteractiveProgram` varken ham tuş verisini (`onData`) doğrudan `onInput` metoduna iletir ve dönen ANSI çıktısını terminale yazar; böylece tüm TUI editörleri Vitest altında tuş dizileriyle `%100` test edilebilir.

---

## 5. Süreç, Systemd Servisleri, Journald, Cron ve Sanal Ağ (Faz 3)

- **ProcessManager:** PID `1` (`systemd`) ile başlayan süreç tablosu, CPU/RAM kullanım profilleri (Boss senaryoları için yüksek CPU/disk kullanan runaway süreç enjekte edilebilir), `SIGTERM`/`SIGKILL` sinyal işleme ve iş kontrolü (`jobs`, `bg`, `fg`).
- **ServiceManager:** `nginx.service`, `sshd.service`, `cron.service`, `ufw.service`, `postgresql.service` gibi birimleri tutar.
  - Her birimin isteğe bağlı `validateConfig(vfs): { ok: boolean; errorLog?: string }` kancası vardır: örneğin `/etc/nginx/nginx.conf` bozuksa `systemctl start nginx` başarısız olur, durum `failed` olur ve `JournalStore` içine gerçekçi hata satırı yazılır!
- **VirtualNetwork:**
  - Yerel port tablosu (aktif servislerin dinlediği portlar, örn. `80`, `22`, `5432`) ve `ufw` kuralları (`allow`/`deny`, default policy).
  - `curl` komutu aktif servis + güvenlik duvarı + VFS dosya içeriğini kontrol ederek gerçekçi HTTP yanıt başlığı ve gövdesi üretir.
  - Uzak sunucular (`RemoteHost`): Kendi izole `VirtualFileSystem` ve `ServiceManager` örneğine sahip sanal sunucular (örn. `prod-web-01`, `backup-02`). `ssh` komutu `~/.ssh` (`0700`) ve özel anahtar (`0600`) izinlerini gerçek OpenSSH gibi denetler; başarılı olunca oturum yığınına uzak sunucu bağlamını ekler, `exit` ile yerel makineye döner. `scp` iki VFS arasında dosya kopyalar.

---

## 6. Genişletilebilir Multi-OS Distro Registry Kontratı (Faz 4)

```ts
export type DistroId = "cachyos" | "debian" | "mint" | "arch" | "fedora" | (string & {});
export type DistroFamily = "arch" | "debian" | "rhel";
export type PrimaryPackageManager = "pacman" | "paru" | "apt" | "dnf";

export interface DistroThemeTokens {
  accent: string;
  accentForeground: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  promptPrimary: string;
  promptSecondary: string;
  xterm: {
    background: string;
    foreground: string;
    cursor: string;
    selectionBackground: string;
    black: string;
    red: string;
    green: string;
    yellow: string;
    blue: string;
    magenta: string;
    cyan: string;
    white: string;
    brightBlack: string;
    brightRed: string;
    brightGreen: string;
    brightYellow: string;
    brightBlue: string;
    brightMagenta: string;
    brightCyan: string;
    brightWhite: string;
  };
}

export interface PackageDefinition {
  name: string;
  version: string;
  sizeKb: number;
  source: "official" | "aur" | "ppa" | "copr";
  descriptionKey: string;
  dependencies?: string[];
  files?: Record<string, { content: string; mode?: number }>;
  serviceUnit?: string;  // örn. "nginx.service"
}

export interface DistroProfile {
  id: DistroId;
  name: string;
  family: DistroFamily;
  taglineKey: string;
  defaultShell: "fish" | "bash";
  promptStyle: "starship-fish" | "debian-classic" | "mint-clean" | "arch-minimal" | "fedora-workstation";
  packageManagers: ("pacman" | "paru" | "apt" | "dpkg" | "dnf")[];
  osRelease: string;
  fastfetchAscii: string[];
  fastfetchAccentHex: string;
  kernelVersion: string;
  theme: DistroThemeTokens;
  preinstalledPackages: string[];
  packageCatalog: PackageDefinition[];
  seedOverlay(vfs: VirtualFileSystem): void;
}
```

### Başlangıç Dağıtımları (5 Profil)
| Dağıtım | Aile | Paket Yöneticisi | Estetik & Prompt |
| :--- | :--- | :--- | :--- |
| **CachyOS** | Arch | `pacman`, `paru` (AUR) | Koyu camgöbeği/teal Starship + Fish estetiği |
| **Arch Linux** | Arch | `pacman` | Minimal buz mavisi saf Bash/Arch estetiği |
| **Debian** | Debian | `apt`, `dpkg` | Klasik koyu kırmızı/arduvaz istikrar estetiği |
| **Linux Mint** | Debian | `apt`, `dpkg` | Ferah zümrüt yeşili masaüstü dostu estetik |
| **Fedora** | RHEL | `dnf` | Kraliyet mavisi modern Workstation estetiği |

---

## 7. Durum Bazlı Doğrulama, Oyunlaştırma ve Müfredat Şeması (Faz 6)

### 7.1 Objective Validator (`src/curriculum/validator.ts`)
Doğrulayıcı saf fonksiyondur: `evaluateObjective(rule, evalContext) -> boolean`.

```ts
export type ObjectiveRule =
  | { type: "file_exists"; path: string }
  | { type: "file_not_exists"; path: string }
  | { type: "dir_exists"; path: string }
  | { type: "symlink_target"; path: string; target: string }
  | { type: "file_content_matches"; path: string; pattern: string; flags?: string }
  | { type: "permissions_equal"; path: string; mode: number }
  | { type: "owner_equal"; path: string; owner: string; group?: string }
  | { type: "cwd_is"; path: string }
  | { type: "env_var_equals"; name: string; value: string }
  | { type: "last_exit_code"; code: number }
  | { type: "last_stdout_matches"; pattern: string; flags?: string }
  | { type: "last_stderr_matches"; pattern: string; flags?: string }
  | { type: "service_state"; unit: string; state: "active" | "inactive" | "failed"; enabled?: boolean }
  | { type: "process_running"; name: string }
  | { type: "process_not_running"; name: string }
  | { type: "package_installed"; name: string }
  | { type: "package_not_installed"; name: string }
  | { type: "port_listening"; port: number }
  | { type: "firewall_allows"; port: number }
  | { type: "remote_file_exists"; host: string; path: string }
  | { type: "remote_service_state"; host: string; unit: string; state: "active" | "inactive" | "failed" }
  | { type: "all"; rules: ObjectiveRule[] }
  | { type: "any"; rules: ObjectiveRule[] };
```

### 7.2 Müfredat ve Oyunlaştırma Kurgusu
- **Yetenek Ağacı (Tier 0 -> Tier 5 + Boss Senaryoları):**
  - `Tier 0`: Terminal ve Dosya Sistemi Temelleri
  - `Tier 1`: Metin İşleme, Boru Hatları (`|`) ve Yönlendirme (`>`, `2>&1`)
  - `Tier 2`: İzinler (`chmod`/`chown`), Kullanıcılar, Ortam ve Editörler (`nano`/`vim`)
  - `Tier 3`: Paket Yönetimi ve Dağıtıma Özel Görevler (CachyOS, Arch, Debian, Mint, Fedora)
  - `Tier 4`: Süreçler (`ps`/`htop`/`kill`), Systemd (`systemctl`/`journalctl`) ve Cron
  - `Tier 5`: Ağ Teşhisi (`ip`/`ss`/`curl`/`ufw`) ve Uzak Sunucu Yönetimi (`ssh`/`scp`)
  - `Boss`: 3 adet çok aşamalı **"Kırık Sistem Kurtarma"** (Incident Response) senaryosu
- **Görev Sandbox İzolasyonu:** Görev başlatıldığında, kullanıcının serbest çalışma VFS'ini bozmadan görev senaryosu ayrı bir geçici çalışma durumunda açılır; görev çıkışı/bitiminde kalıcı dağıtım çalışma alanına güvenle dönülür.
- **Kademeli İpuçları ve İpuçsuz Ustalık Bonusu:** Her görevde 3 kademeli ipucu vardır (Yönlendirme -> Kavram -> Örnek Yaklaşım). `hintsUsed === 0` ile tamamlanan görevler **+%50 XP** ve **Altın Yıldız (No-Hint Mastery)** rozeti kazanır.
- **Gizli Keşifler (Easter Eggs):** `sl`, `cowsay`, `fortune`, `sudo rm -rf /` koruma şakası, gizli sistem dosyaları gibi Linux kültürü keşifleri özel vitrinde kalıcı kaydedilir.

---

## 8. Kalıcılık Katmanı — Dexie.js IndexedDB ve JSON Yedekleme (Faz 1)

Veritabanı adı: `learnlinux_db` (`schemaVersion: 1`).

```ts
// Dexie tabloları
// workspaces: "&distroId, updatedAt"
export interface DistroWorkspaceRecord {
  distroId: DistroId;
  schemaVersion: 1;
  vfs: VfsSnapshotV1;
  cwd: string;
  env: Record<string, string>;
  aliases: Record<string, string>;
  history: string[];
  installedPackages: string[];
  serviceStates: Record<string, { state: "active" | "inactive" | "failed"; enabled: boolean }>;
  firewallRules: Array<{ port: number; protocol: "tcp" | "udp"; action: "allow" | "deny" }>;
  updatedAt: number;
}

// progress: "&id" (tekil "profile" kaydı)
export interface UserProgressRecord {
  id: "profile";
  schemaVersion: 1;
  activeDistroId: DistroId;
  locale: "tr" | "en";
  totalXp: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  completedMissions: Record<
    string,
    {
      completedAt: number;
      hintsUsed: number;
      noHintMastery: boolean;
      bestDurationMs: number;
      distroId: DistroId;
    }
  >;
  discoveredEasterEggs: string[];
  unlockedBadges: string[];
}
```

- **Otomatik Kayıt:** Komut yürütmeleri sonrası debounced (~300ms) otomatik IndexedDB kaydı yapılır; sayfa yenilendiğinde her dağıtım tam kaldığı yerden açılır.
- **JSON Export / Import:** Tüm dağıtım çalışma alanları + oyunlaştırma ilerlemesi tek bir `LearnLinuxBackupV1` JSON dosyasına aktarılır ve içe aktarımda sıkı şema doğrulamasından geçer.

---

## 9. İstemci Durum Yönetimi ve Arayüz Mimarisi (Faz 5 & 6)

- **Zustand Dilimleri (`src/store/`):**
  - `sessionStore`: Aktif `DistroId`, aktif `ShellSession`, son `VfsChangeEvent[]` listesi, aktif mod (`freeplay` | `mission`), kayıt durumu (`saved` | `saving`).
  - `uiStore`: Açık yan panel (`vfs` | `mission` | `skill-tree`), terminal font boyutu, aktif modal (`distro-switcher` | `snapshot` | `cheatsheet` | `badges` | `none`), seçili VFS inode yolu.
  - `progressStore`: Dexie `UserProgressRecord` senkronizasyonu, XP/seviye/rozet ve aktif görev hedeflerinin anlık durumu.
- **Terminal (`@xterm/xterm`):** `@xterm/addon-fit` ile `ResizeObserver` üzerinden dinamik boyutlandırma, `@xterm/addon-web-links` desteği, distro değişiminde anlık ANSI palet güncellemesi, Tab otomatik tamamlama ve `InteractiveProgram` (nano/vim/htop/less) köprüsü.
- **Canlı VFS Gezgini:** Komut çalıştırıldığında yalnızca değişen düğümleri vurgulayan animasyonlu ağaç görünümü, oktal + sembolik `rwx` izin çözümleyici ve salt-okunur içerik önizleme.

---

## 10. Çoklu Dil (`next-intl`) ve Test Stratejisi (Faz 7)

### 10.1 i18n Stratejisi
- **Desteklenen diller (başlangıç):** `tr` (Türkçe), `en` (İngilizce).
- **Yeni dil ekleme maliyeti:** `src/messages/<kod>.json` dosyası ekleyip `src/i18n/locales.ts` dizisine dil kodunu kaydetmek yeterlidir.
- **Erken Faz Disiplini:** Faz 5 ve 6'da tüm kullanıcıya dönük metinler, görev başlıkları, ipuçları ve dağıtım sloganları tutarlı semantik anahtarlar veya merkezi sözlük yapısıyla tutulur; Faz 7 (`#26`) `next-intl` yönlendirmesi ve tam `tr`/`en` çeviri paritesini otomatik Vitest anahtar-eşitliği testiyle güvence altına alır.

### 10.2 Test Piramidi
1. **Birim Testleri (Vitest):** VFS, izinler, diff, Lexer/Parser/Expander, her komut grubu, süreç/servis/ağ, paket yöneticileri, TUI durum makineleri, Dexie (`fake-indexeddb`) ve Objective Validator.
2. **Müfredat Replay Testleri (Vitest):** Her görev ve Boss senaryosu için gerçek shell komut dizisinin çalıştırılıp tüm hedeflerin geçtiğini kanıtlayan deterministik entegrasyon testleri.
3. **Bileşen Testleri (Vitest + React Testing Library):** VFS Gezgini, Görev Paneli, Yetenek Ağacı, Dağıtım Değiştirici, Yedekleme Modalı ve i18n paritesi.
4. **Uçtan Uca Doğrulama (Faz 7 — Playwright):** Gerçek tarayıcıda IndexedDB kalıcılığı, dağıtım değişimi, terminal -> VFS diff, görev tamamlama, export/import ve dil değişimi.
