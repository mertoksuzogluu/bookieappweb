# Bookie App — Marketing Website

Premium mekân rezervasyonu için Bookie App tanıtım sitesi.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4

## Geliştirme

```bash
npm install
npm run dev:clean
```

Önbellek hatası (`Cannot find module './964.js'`) veya **stilsiz sayfa** (sadece siyah metin, mavi linkler) görürseniz:

```bash
npm run dev:fresh
```

veya:

```bash
npm run clean && npm run dev
```

**Stilsiz sayfa neden olur?**

1. `.next` önbelleği bozulmuş — sunucu CSS dosyasını üretemez veya 500 hatası verir.
2. HTML dosyası doğrudan açılmış (`file://` veya `.next/server/app/index.html`) — `/_next/static/css/...` yolları çalışmaz.

Her zaman **http://localhost:3000** adresini kullanın.

## Sayfalar

| Route | Açıklama |
|-------|----------|
| `/` | Ana sayfa |
| `/nasil-calisir` | Nasıl çalışır |
| `/uygulama` | Uygulama önizleme |
| `/partner-ol` | Partner başvuru formu |

## Build

```bash
npm run build
npm start
```
