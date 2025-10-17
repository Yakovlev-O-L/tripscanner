<template>    
    <!-- <NuxtImg :src="'img/main.jpg'" width="100%">text</NuxtImg> -->
    <div :style="backgroundStyles" style="height: 500px; display: flex; justify-content: center; align-items: center;">
        <div>
            <p>ваш надёжный</p>
            <p>проводник в горы</p>
        </div>
    </div>
</template>

<script setup lang="ts">
const img = useImage()

const backgroundStyles = computed(() => {
  const imgUrl = img('img/main.jpg')
  return { background: `url('${imgUrl}') no-repeat center/cover` }
})
</script>