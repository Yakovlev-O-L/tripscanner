<template>
  <header style="position:fixed;top: 0px;height: 122px;width: 100%; transition: background-color 1s; background-color: #ffffff00;" :style="isScroll?'background-color: #ffffff;':''">
    <div style="max-width: 600px;">
      <NuxtImg :src="'img/logo.jpg'" width="80" style="border-radius: 50%;"/>
      <nav style="display: flex; gap:10px; justify-content: center;">
        <NuxtLink to="/">главная</NuxtLink>
        <NuxtLink to="/hiking">туры</NuxtLink>
        <NuxtLink to="/corporate">корпоративным клиентам</NuxtLink>
        <NuxtLink to="/news">новости</NuxtLink>
        <NuxtLink to="/partners">партнерам</NuxtLink>
        <NuxtLink to="/about">о нас</NuxtLink>
        <NuxtLink v-if="userStore.user" to="/lk/manage">личный кабинет</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const userStore  =useUser()
const isScroll = ref(false)
function scrollWatcher(){
  isScroll.value = window.scrollY > 0
}
onMounted(()=>{
  scrollWatcher()
  document.addEventListener('scroll', scrollWatcher)
})
onBeforeUnmount(()=>{
  document.removeEventListener('scroll', scrollWatcher)
})
</script>