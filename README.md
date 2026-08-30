# @febin52/slugify-fast

> High-performance Unicode-aware URL slug generator with custom transliteration rules.

## Installation

```bash
npm install @febin52/slugify-fast
```

## Usage

```typescript
import { slugify } from '@febin52/slugify-fast';

slugify('Hello World! 🚀'); // 'hello-world'
slugify('Café & Crème', { separator: '_' }); // 'cafe_creme'
```

## License

MIT © Febin Francis
