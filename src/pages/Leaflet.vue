<script setup>
import { ref } from 'vue';
import LeafletMap from '../components/LeafletMap.vue';

let coords = ref([59.461014, 24.881075]);
let zoom = ref(19);

const HOME_LAT = 59.461014;
const HOME_LNG = 24.881075;
</script>
<template>
    <button class="button is-primary mr-2" @click="coords=[58.378003935892494, 26.727245723399832]">Go to Tartu</button>
    <button class="button is-warning" @click="coords=[HOME_LAT, HOME_LNG]">Go to home</button>
    <input type="range" min="1" max="19" step="1" v-model="zoom">
    <LeafletMap :center="coords" :zoom="zoom" :home="[HOME_LAT, HOME_LNG]"></LeafletMap>
    <LeafletMap :center="[59.4332429007378, 24.75129553356808]" :zoom="10"></LeafletMap>
</template>