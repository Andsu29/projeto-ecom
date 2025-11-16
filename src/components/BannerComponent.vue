<template>
  <q-carousel
    v-model="slide"
    height="400px"
    animated
    swipeable
    control-color="white"
    arrows
    infinite
    autoplay
    transition-prev="slide-right"
    transition-next="slide-left"
  >
    <q-carousel-slide
      v-for="banner in banners"
      :key="banner.id"
      :name="banner.id"
      :img-src="banner.imagem"
      class="text-white column flex-center"
    >
      <div class="text-h4 text-center">{{ banner.titulo }}</div>
      <div class="text-subtitle1 text-center q-mt-sm">
        {{ banner.descricao }}
      </div>
    </q-carousel-slide>
  </q-carousel>
</template>

<script setup>
import { ref } from "vue";

defineProps({
  banners: {
    type: Array,
    required: true,
  },
});

const slide = ref(null);
</script>
