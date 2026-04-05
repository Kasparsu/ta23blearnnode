<script setup>
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import { onMounted, useId, watch } from 'vue';

const props = defineProps({
 center: Array,
 zoom: Number,
 marker: {
  type: Array,
  default: null,
 },
 polygon: {
  type: Array,
  default: null,
 },
});

let id = 'map-' + useId();

let map;

onMounted(() => {

 map = L.map(id).setView(props.center, props.zoom);

 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {

  maxZoom: 19,

  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'

 }).addTo(map);

 if (props.marker) {
  L.marker(props.marker).addTo(map).bindPopup('Kodu');
 }

 if (props.polygon?.length) {
  L.polygon(props.polygon).addTo(map).bindPopup('Kodu ala');
 }

});

watch(() => props.center, newCenter => {

 if (map) {
  map.panTo(newCenter);
 }

 });
watch(() => props.zoom, newZoom => {

 if (map) {
  map.setZoom(Number(newZoom));
 }

 });
</script>
<template>
     <div :id="id"></div>
</template>

<style scoped>
div { 
    height: 40vh;
}
</style>