# 🔗 @febin52/slugify-fast

> High-performance Unicode-aware URL slug generator with custom separator & transliteration rules.

[![npm version](https://img.shields.io/npm/v/@febin52/slugify-fast.svg)](https://www.npmjs.com/package/@febin52/slugify-fast)
[![license](https://img.shields.io/npm/l/@febin52/slugify-fast.svg)](https://github.com/febin52/slugify-fast/blob/main/LICENSE)

Convert strings into clean, SEO-friendly, URL-safe slugs with automated diacritic mark removal and symbol cleanup.

---

## 🚀 Features

- 🌐 **Unicode & Accent Normalization**: Automatically converts accented characters (`Café` $\rightarrow$ `cafe`).
- ⚡ **Zero Dependencies**: Lightweight string processing.
- ⚙️ **Configurable**: Customize delimiters and casing options.

---

## 📦 Installation

```bash
npm install @febin52/slugify-fast
```

---

## 💡 Usage

```typescript
import { slugify } from '@febin52/slugify-fast';

slugify('Hello World! 🚀'); // 'hello-world'
slugify('Café & Crème'); // 'cafe-creme'
slugify('TypeScript & Node.js', { separator: '_' }); // 'typescript_nodejs'
```

---

## 🔗 Links

- **NPM Package**: https://www.npmjs.com/package/@febin52/slugify-fast
- **GitHub Repository**: https://github.com/febin52/slugify-fast
- **Issue Tracker**: https://github.com/febin52/slugify-fast/issues

---

## 📄 License

MIT © [Febin Francis](https://github.com/febin52)
