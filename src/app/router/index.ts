import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'catalog',
      component: () => import('@/pages/catalog').then((m) => m.CatalogPage),
    },
    {
      path: '/products/new',
      name: 'add-product',
      component: () => import('@/pages/add-product').then((m) => m.AddProductPage),
    },
    {
      path: '/products/:id',
      name: 'product-details',
      component: () =>
        import('@/pages/product-details').then((m) => m.ProductDetailsPage),
      props: true,
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: () => import('@/pages/favorites').then((m) => m.FavoritesPage),
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('@/pages/cart').then((m) => m.CartPage),
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('@/pages/checkout').then((m) => m.CheckoutPage),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/not-found').then((m) => m.NotFoundPage),
    },
  ],
})
