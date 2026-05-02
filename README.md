# Ophthalmology C2 Reading Trainer — v1_core_1000

Готовая база карточек для загрузки в приложение **Ophthalmology C2 Reading Trainer**.

## Что внутри

- **1000 карточек**.
- Дубли по нормализованной английской фразе удалены.
- Перевод сделан как нативный русский смысл, а не дословная калька.
- Сохранены поля из предыдущего seed-deck, чтобы приложение не сломалось.
- Добавлены поля для модулей, недель, экзаменов, cloze-тренировки и офтальмологической релевантности.

## Распределение по модулям

| Module | Cards |
|---|---:|
| 01_core_verbs_patterns | 220 |
| 02_phrasal_verbs_in_context | 145 |
| 03_adjectives_nuance | 150 |
| 04_adverbs_modifiers | 100 |
| 05_academic_argumentation | 145 |
| 06_everyday_spoken_english | 95 |
| 07_medical_ophthalmology_reading | 145 |

## Файлы

```text
src/data/ophthalmology_c2_cards_v1_core_1000.json
src/data/ophthalmologyC2Cards.v1.ts
data/ophthalmology_c2_cards_v1_core_1000.csv
data/ophthalmology_c2_cards_v1_core_1000_anki.tsv
data/ophthalmology_c2_cards_v1_core_1000.sqlite
docs/schema_v1_core_1000.json
docs/validation_report_v1_core_1000.json
```

## Быстрое подключение в React / Vite / Next

```ts
import cards from './src/data/ophthalmology_c2_cards_v1_core_1000.json';

const week1 = cards.filter(card => card.lesson_week === 'week_01');
const ophthalmologyCards = cards.filter(card => card.ophthalmology_relevance === 'high');
const ieltsCards = cards.filter(card => card.exam_tags.includes('IELTS'));
```

Или через готовый TypeScript-export:

```ts
import ophthalmologyC2Cards, {
  getCardsByWeek,
  getCardsByModule,
  getCardsByTag,
  ophthalmologyHighRelevanceCards
} from './src/data/ophthalmologyC2Cards.v1';

const week1 = getCardsByWeek('week_01');
const coreVerbs = getCardsByModule('01_core_verbs_patterns');
const examCards = getCardsByTag('IELTS');
```

## Основные поля карточки

```ts
type Card = {
  id: string;
  front_en: string;
  back_ru_native: string;
  example_en: string;
  example_ru: string;
  cloze_en: string;
  module: string;
  category: string;
  lesson_week: string;
  tags: string[];
  priority_tags: string[];
  exam_tags: string[];
  ophthalmology_relevance: 'low' | 'medium' | 'high';
};
```

## Проверка качества

Validation status: **PASS**

Валидация включала:

- проверку количества карточек;
- удаление дублей по нормализованному `front_en`;
- проверку обязательных полей;
- проверку наличия кириллицы в `back_ru_native`;
- проверку распределения по модулям.

Подробный отчет: `docs/validation_report_v1_core_1000.json`.

## Рекомендуемая стратегия использования

- `week_01`–`week_12`: постепенная загрузка по неделям.
- Начать с `01_core_verbs_patterns`, затем добавить `02_phrasal_verbs_in_context`.
- Медицинский блок `07_medical_ophthalmology_reading` подключать параллельно, но не вместо общего английского.
- Для экзаменов фильтровать по `exam_tags`: `IELTS`, `TOEFL`, `OET`, `USMLE`, `Prometric`.

## Anki

Файл для Anki:

```text
data/ophthalmology_c2_cards_v1_core_1000_anki.tsv
```

Поля:

1. Front
2. Back
3. Example_EN
4. Example_RU
5. Cloze_EN
6. Tags

Импортировать как tab-separated file.
