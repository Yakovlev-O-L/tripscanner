<template>
  <header>
    <NuxtImg :src="'img/logo.jpg'" width="100"></NuxtImg>
    <nav style="display: flex; gap:10px">
      <NuxtLink to="/">главная</NuxtLink>
      <NuxtLink to="/corporate">корпоративным клиентам</NuxtLink>
      <NuxtLink to="/hiking">туры</NuxtLink>
      <NuxtLink to="/about">о нас</NuxtLink>
      <NuxtLink v-if="userStore.user" to="/lk/manage">личный кабинет</NuxtLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
const userStore = useUser()
</script>