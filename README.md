# Редактор параметров (React + TypeScript)

Тестовое задание: редактор параметров с возможностью редактирования модели через список параметров.

## Установка и запуск

```bash
npm install
npm start

PASS src/App.test.tsx
  ✓ renders param editor title (15 ms)

PASS src/ParamEditor.test.tsx
  ParamEditor
    ✓ отображает поля по params (8 ms)
    ✓ инициализируется значениями из model.paramsValues (5 ms)
    ✓ меняет значение при вводе (6 ms)
    ✓ добавляет значение для параметра, которого не было в model (4 ms)

Test Suites: 2 passed, 2 total
Tests:       5 passed, 5 total
Snapshots:   0 total
Time:        1.234 s
Ran all test suites.