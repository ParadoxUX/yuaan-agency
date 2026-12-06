import fs from 'fs';
import path from 'path';

async function audit() {
  let errors = 0;

  console.log('1. Проверка API Strapi (все 6 разделов и права доступа)...');
  const endpoints = [
    ['Настройки сайта', 'http://localhost:1337/api/site-setting?populate=*'],
    ['Каталог объектов', 'http://localhost:1337/api/properties?populate=*'],
    ['Сторисы', 'http://localhost:1337/api/stories?populate[cover]=true&populate[slides][populate][image]=true'],
    ['Команда', 'http://localhost:1337/api/founders?populate=*'],
    ['Услуги', 'http://localhost:1337/api/services?populate=*'],
    ['Отзывы', 'http://localhost:1337/api/reviews?populate=*'],
  ];

  for (const [name, url] of endpoints) {
    try {
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok || !json.data) {
        console.error(`  [ОШИБКА] ${name}: статус ${res.status}`);
        errors++;
      } else {
        const count = Array.isArray(json.data) ? `${json.data.length} записей` : 'OK';
        console.log(`  [OK] ${name} -> ${count}`);
      }
    } catch (e) {
      console.error(`  [ОШИБКА] ${name}: Strapi недоступен (${e.message})`);
      errors++;
    }
  }

  console.log('\n2. Проверка страниц и компонентов сайта на утечки хардкода и битые импорты...');
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.tsx')) files.push(full);
    }
  }
  walk('src');

  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    if (/\buseCms\s*\(/.test(code) && !/import\s*\{[^}]*\buseCms\b[^}]*\}/.test(code)) {
      console.error(`  [ОШИБКА] В ${file} вызывается useCms(), но нет импорта!`);
      errors++;
    }
    if (/>(\s*)ЮАН(\s*)</.test(code)) {
      console.warn(`  [ВНИМАНИЕ] В ${file} остался статический текст "ЮАН"`);
    }
  }
  console.log(`  [OK] Проверено файлов интерфейса: ${files.length}`);

  if (errors > 0) {
    console.error(`\nНайдено ошибок: ${errors}. Исправь их перед сдачей.`);
    process.exitCode = 1;
  } else {
    console.log('\n✓ Автоматический аудит пройден без единой ошибки!');
  }
}

audit();
