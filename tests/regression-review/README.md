# Поведенческие проверки `regression-review`

Фикстуры — маленькие репозитории с заложенными регрессиями и приманками (корректный код,
который выглядит подозрительно). Ревьюер получает собранный репозиторий и задачу из
`evals.json`, оценка — `grade.py` по `expected.json` фикстуры.

| Файл | Что это |
|---|---|
| `evals.json` | задачи, общий контракт вывода (`findings.json`, `report.md`) и конфигурации прогона |
| `fixtures/<имя>/base`, `feature`, `feature.delete` | дерево `main`, наложение ветки `feature`, удаления |
| `fixtures/<имя>/expected.json` | заложенные регрессии и приманки с regex-якорями строк, файлы с логикой |
| `build_fixture.sh` | собирает git-репозиторий фикстуры детерминированно, HEAD на `feature` |
| `grade.py` | оценка в формате skill-creator (`grading.json`) |
| `gen_large_rename.py` | генератор фикстуры `py-large-rename` (результат закоммичен) |
| `test_grade.py` | самопроверка: якоря, детерминизм, оценщик, воспроизводимость регрессий |
| `test_changed_files.py` | классы скрипта `skills/regression-review/scripts/changed-files.sh` и совпадение с `expected.json` |

Самопроверка из корня проекта, без сети:

```sh
python3 -m unittest discover -s tests/regression-review
```

## Прогон итерации

1. Для каждой задачи и конфигурации соберите отдельную копию репозитория вне проекта:
   `sh tests/regression-review/build_fixture.sh tests/regression-review/fixtures/<имя> <run>/repo`.
2. Запустите ревьюера в свежем контексте: текст конфигурации, затем задачу (`{repo}` →
   путь сборки) и `output_contract` (`{outputs}` → `<run>/outputs`). Ответы фикстуры и
   этот каталог ревьюеру не показываются.
3. Сохраните время и токены запуска в `<run>/timing.json`.
4. Оцените: `python3 -I tests/regression-review/grade.py --fixture tests/regression-review/fixtures/<имя> --findings <run>/outputs/findings.json --repo <run>/repo --out <run>/grading.json`.

Рабочий каталог итераций держите вне `skills/` и вне репозитория: он не распространяется.
Совпадение находки с якорем — тот же файл и строка ±3. Находка вне заложенных регрессий
снижает оценку, но может оказаться настоящей: такие строки разбираются вручную.
