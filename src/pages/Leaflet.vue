<script setup>
import { ref } from 'vue';

import LeafletMap from '../components/LeafletMap.vue';

const homeCoords = [59.42691, 24.74344];
const homePolygon = [
 [59.42712, 24.74295],
 [59.42712, 24.74395],
 [59.42665, 24.74395],
 [59.42665, 24.74295],
];

let coords = ref([...homeCoords]);

let zoom = ref(19);

</script>

<template>
 <div class="buttons">
  <button class="button is-primary" @click="coords=[...homeCoords]">Go to home</button>
  <button class="button is-link" @click="coords=[58.378003935892494, 26.727245723399832]">Go to Tartu</button>
 </div>

 <input type="range" min="1" max="19" step="1" v-model="zoom">

 <LeafletMap :center="coords" :zoom="zoom" :marker="homeCoords" :polygon="homePolygon"></LeafletMap>

 <LeafletMap :center="[59.4332429007378, 24.75129553356808]" :zoom="10"></LeafletMap>
</template>