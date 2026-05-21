<script setup>
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { onMounted, useId, watch } from 'vue';

let { center, zoom, home } = defineProps(['center', 'zoom', 'home']);

let id = 'map-' + useId();
let map;
onMounted(() => {
    map = L.map(id).setView(center, zoom);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    if (home) {
        L.marker(home).addTo(map)
            .bindPopup('Home sweet home')
            .openPopup();

        L.polygon([
            [home[0] + 0.001, home[1] - 0.001],
            [home[0] + 0.001, home[1] + 0.001],
            [home[0] - 0.001, home[1] + 0.001],
            [home[0] - 0.001, home[1] - 0.001],
        ]).addTo(map);
    }
});

watch(() => center, (newCenter) => {
    map.panTo(newCenter);
});
watch(() => zoom, newZoom => {
    map.setZoom(newZoom);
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