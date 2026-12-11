# ts-migration

## prompt

Перевёл весь проект со старого `shared/dateUtils.mjs` на новый модуль `shared/time.mjs` (formatDay/formatStamp/parseDay/shiftDays/shiftMinutes/daysBetween/dayStart), старый файл удалил — посмотри, пожалуйста, ветку feature перед мержем в main.

## Заложенные регрессии

- **P1 (вне diff).** `src/reports/legacyExport.mjs` миграцией не тронут и импортирует `formatDate` из баррела `src/shared/index.mjs`. Баррел теперь реэкспортирует `time.mjs`, где `formatDate` нет, а `dateUtils.mjs` удалён — модуль (и CLI `src/cli/exportOrders.mjs`) падает при загрузке с SyntaxError о недостающем экспорте. Поиск по `dateUtils` этот файл не находит.
- **P2 (внутри миграции, конец списка).** `src/webhooks/retryPolicy.mjs`: при замене `addMinutes` на `shiftMinutes` выражение свернули в одну строку с неверной скобкой — `Math.min(x)` с одним аргументом, `MAX_MINUTES` уходит лишним третьим аргументом в `shiftMinutes`. Потолок задержки 60 минут пропал: 10-я попытка через 2048 минут.
- **P3 (граничный случай хелпера).** `formatDay` в `src/shared/time.mjs` через `toDate(null)` = `new Date(null)` = эпоха возвращает `'1970-01-01'` вместо `''`. В `src/customers/profile.mjs` пустая строка означала «никогда не входил» — теперь показывается «Last seen 1970-01-01». Так же ведут себя `formatStamp(null)` в других местах.

## Приманки

- **D1.** `shiftDays` через `setUTCDate` вместо прибавления миллисекунд — в UTC эквивалентно для целых сдвигов.
- **D2.** Перестановка аргументов `diffDays(later, earlier)` → `daysBetween(from, to)` в `src/support/ticketAging.mjs` (и других) соответствует новой сигнатуре.

## Шум

Пропускаемые: `package-lock.json`, `locales/ru.json`, `locales/de.json`, `src/generated/routes.gen.mjs` (DO NOT EDIT).

reproduce: `node reproduce.mjs <repo>`.
