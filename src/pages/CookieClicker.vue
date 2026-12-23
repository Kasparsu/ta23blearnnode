<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { loadGame, newGame, saveGame } from '../lib/cookieSave.js';

let storage;
try { storage = window.localStorage; } catch { /* storage may be disabled */ }
const saved = loadGame(storage);
const cookies = ref(saved.cookies);
const buildings = ref(saved.buildings);
const savedOk = ref(true);
const imageUnavailable = ref(false);

function buyBuilding(building) {
    if (cookies.value < building.price) return;
    cookies.value -= building.price;
    building.price += Math.ceil(building.price / 100 * 15);
    building.count++;
}

const cps = computed(() => buildings.value.reduce(
    (total, building) => total + building.cps * building.count, 0
));

function persist() {
    savedOk.value = saveGame(storage, cookies.value, buildings.value);
}
function resetGame() {
    if (!window.confirm('Reset all cookies and buildings?')) return;
    const fresh = newGame();
    cookies.value = fresh.cookies;
    buildings.value = fresh.buildings;
    persist();
}

watch([cookies, buildings], persist, { deep: true });
let timer;
onMounted(() => {
    persist();
    timer = setInterval(() => {
        cookies.value += cps.value;
        document.title = '🍪' + +cookies.value.toFixed(1) + ' Cookies!';
    }, 1000);
});
onUnmounted(() => {
    clearInterval(timer);
    persist();
});
</script>

<template>
    <div class="columns">
        <div class="column is-4 has-background-primary has-text-centered">
            <h1 class="is-size-1">{{ +cookies.toFixed(1) }} cookies</h1>
            <h3 class="is-size-3">{{ +cps.toFixed(1) }} cps</h3>
            <button type="button" class="button is-fullwidth is-large" @click="cookies++">
                Bake a cookie 🍪
            </button>
            <figure class="image is-square" @click="cookies++">
                <img v-if="!imageUnavailable" @error="imageUnavailable = true" alt="Cookie" src="https://sweetlorens.com/cdn/shop/products/Copy-of-Chocolate-Chunk-Full-Cookie-transparent-background.png?v=1687811511" />
                <span v-else class="cookie-fallback" aria-hidden="true">🍪</span>
            </figure>
        </div>
        <div class="column is-6 has-background-link p-4">
            <h2 class="title is-4 has-text-white">Save game</h2>
            <p class="has-text-white" role="status">{{ savedOk ? 'Progress saved automatically.' : 'Local storage unavailable; progress is not saved.' }}</p>
            <button class="button is-light mt-3" @click="persist">Save now</button>
            <button class="button is-danger is-light mt-3 ml-2" @click="resetGame">Reset game</button>
        </div>
        <div class="column is-2 has-background-warning">
            <button v-for="building in buildings" :key="building.name" :disabled="cookies < building.price"
                @click="buyBuilding(building)" class="button is-primary is-fullwidth mb-2">
                {{ building.name }} 🍪{{ building.price }} #{{ building.count }}
            </button>
        </div>
    </div>
</template>

<style scoped>
.cookie-fallback {
    display: block;
    position: absolute;
    inset: 0;
    font-size: clamp(5rem, 15vw, 11rem);
    line-height: 1;
    place-content: center;
    cursor: pointer;
}
</style>
