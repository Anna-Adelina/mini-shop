<script setup lang="ts">
import { AppToast } from '@/shared/ui'
</script>

<template>
  <nav class="container py-3 d-flex gap-3">
    <RouterLink to="/">Каталог</RouterLink>
    <RouterLink to="/favorites">Обране</RouterLink>
    <RouterLink to="/cart">Кошик</RouterLink>
  </nav>
  <RouterView />
  <AppToast />
</template>