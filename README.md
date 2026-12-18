# Mini Shop

SPA-магазин на Vue 3: каталог товарів із пошуком, фільтром за категорією, сортуванням і пагінацією, сторінка товару з відгуками, обране, кошик, оформлення замовлення та додавання товару.

**Deployed:** https://mini-shop-rouge.vercel.app

## Команда (Team-1)

| Учасник | Нікнейм | Зона відповідальності |
|---|---|---|
| Бурковська Анна-Аделіна Дмитрівна | @Anna-Adelina (тімлід) | app, shared (ui, api, lib), entities/product, entities/category, widgets/header, widgets/product-list, pages/catalog, features: search-products, sort-products, filter-by-category; CI, deploy, README |
| Бурла Себастіан Костянтинович | @sebsnake2 | features/toggle-favorite, features/toggle-theme, widgets/product-details, pages/product-details, pages/favorites |
| Бельмега Мирослав Ігорович | @muroslavb | entities/cart, features/add-to-cart, features/checkout, features/add-product, pages/cart, pages/checkout, pages/add-product, pages/not-found |

## Предметна область та API

Тема: **Mini Shop**. Дані: [DummyJSON Products](https://dummyjson.com/docs/products). Пов'язані server-сутності: **товари** і **категорії** (відгуки приходять у складі товару). Створення товару й замовлення (`POST`) повертають результат, але на сервері не зберігаються. Це особливість DummyJSON.

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
git clone https://github.com/Anna-Adelina/mini-shop.git
cd mini-shop
npm install
npm run dev
```

Змінні оточення не обов'язкові. За бажанням `VITE_API_BASE_URL` змінює адресу API (за замовчуванням `https://dummyjson.com`).

| Команда | Що робить |
|---|---|
| `npm run dev` | dev-сервер |
| `npm run lint` | ESLint |
| `npm run type-check` | `vue-tsc` |
| `npm run build` | production-збірка |

## Архітектура: Feature-Sliced Design

Шари (залежності лише згори вниз): `app → pages → widgets → features → entities → shared`.

```
src/
├── app/        ініціалізація, router, провайдери (Pinia), глобальні стилі
├── pages/      catalog, product-details, favorites, cart, checkout, add-product, not-found
├── widgets/    header, product-list, product-details
├── features/   search-products, sort-products, filter-by-category,
│               toggle-favorite, toggle-theme, add-to-cart, checkout, add-product
├── entities/   product, category, cart
└── shared/     api (HTTP-клієнт), ui (UI-kit), lib (composables), config
```

Правила: слайс імпортує лише з нижчих шарів; слайси одного шару не імпортують один одного; зовні слайс доступний тільки через `index.ts`; `shared` нічого не знає про предметну область.

## Server state і client state

- **Server state** (товари, категорії) отримується через Repository (`entities/*/api`). HTTP-клієнт налаштований один раз у `shared/api`. Відповідь API проходить `DTO → mapper → модель`, типи DTO не виходять за межі `api/`. Стан запиту (`loading`, `error`, `data`) інкапсульований у composables: `useProducts`, `useProductDetails`, `useCategories`.
- **Client state** живе в Pinia (setup stores) із persistence в `localStorage`: обране (лише `id`), кошик, тема та локально створені товари.
- **Стан каталогу** (пошук, категорія, сортування, сторінка) зберігається в `route.query`: посиланням можна поділитися, «Назад/Вперед» працюють.

## Реалізовані розширення

- Lazy routes (`() => import(...)`)
- Валідація форм: VeeValidate + Zod (оформлення замовлення та додавання товару)
- Темна тема з persistence
- Анімації `<TransitionGroup>`: видалення з обраного (`src/pages/favorites/ui/FavoritesPage.vue`) та toast-повідомлення (`src/shared/ui/AppToast.vue`)
- Navigation guard: підтвердження виходу з незбереженою формою додавання товару (`src/pages/add-product/ui/AddProductPage.vue`)
