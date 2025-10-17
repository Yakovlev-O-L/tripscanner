<template>
  <header style="position:fixed;top: 0px;height: 122px;width: 100%;">
    <div style="max-width: 600px; margin: 0 auto;">
      <NuxtImg :src="'img/logo.jpg'" width="100" style="border-radius: 50%;"/>
      <nav style="display: flex; gap:10px">
        <NuxtLink to="/">главная</NuxtLink>
        <NuxtLink to="/corporate">корпоративным клиентам</NuxtLink>
        <NuxtLink to="/hiking">туры</NuxtLink>
        <NuxtLink to="/about">о нас</NuxtLink>
        <NuxtLink v-if="userStore.user" to="/lk/manage">личный кабинет</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const userStore = useUser()
</script>