<script setup lang="ts">
import { AppToast } from '@/shared/ui'
import { AppHeader } from '@/widgets/header'
</script>

<template>
  <AppHeader />
  <RouterView />
  <AppToast />
</template>