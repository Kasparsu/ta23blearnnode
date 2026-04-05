<script setup>
import { computed, ref } from 'vue';

const cookies = ref(0);
const clickPower = ref(1);
const clickUpgradePrice = ref(50);

const buildings = ref([
  { name: 'Cursor', price: 15, cps: 0.1, count: 0 },
  { name: 'Grandma', price: 100, cps: 1, count: 0 },
  { name: 'Farm', price: 1000, cps: 10, count: 0 },
  { name: 'Factory', price: 10_000, cps: 100, count: 0 },
]);

function clickCookie() {
  cookies.value += clickPower.value;
}

function buyClickUpgrade() {
  if (cookies.value < clickUpgradePrice.value) return;

  cookies.value -= clickUpgradePrice.value;
  clickPower.value += 1;
  clickUpgradePrice.value = Math.ceil(clickUpgradePrice.value * 1.5);
}

function buyBuilding(building) {
  if (cookies.value < building.price) return;

  cookies.value -= building.price;
  building.price += Math.ceil((building.price / 100) * 15);
  building.count++;
}

const cps = computed(() => {
  let total = 0;

  buildings.value.forEach((building) => {
    total += building.cps * building.count;
  });

  return total;
});

const achievements = computed(() => {
  const unlocked = [];

  if (cookies.value >= 100) {
    unlocked.push('Bake 100 cookies');
  }

  if (buildings.value.some((building) => building.count > 0)) {
    unlocked.push('Buy first building');
  }

  if (clickPower.value > 1) {
    unlocked.push('Upgrade click power');
  }

  return unlocked;
});

setInterval(() => {
  cookies.value += cps.value;
  document.title = `🍪${+cookies.value.toFixed(1)} Cookies!`;
}, 1000);

</script>
<template>
  <div class="columns">
    <div class="column is-4 has-background-primary has-text-centered">
      <h1 class="is-size-1">{{ +cookies.toFixed(1) }} cookies</h1>
      <h3 class="is-size-3">{{ +cps.toFixed(1) }} cps</h3>
      <h4 class="is-size-5">Click power: {{ clickPower }}</h4>

      <figure class="image is-square" @click="clickCookie">
        <img src="https://sweetlorens.com/cdn/shop/products/Copy-of-Chocolate-Chunk-Full-Cookie-transparent-background.png?v=1687811511" />
      </figure>
    </div>

    <div class="column is-6 has-background-link p-4">
      <h2 class="title is-4 has-text-white">Upgrades</h2>

      <button
        class="button is-info is-fullwidth mb-5"
        :disabled="cookies < clickUpgradePrice"
        @click="buyClickUpgrade"
      >
        Better Click (+1) - {{ clickUpgradePrice }}
      </button>

      <h2 class="title is-4 has-text-white">Achievements</h2>

      <div v-if="achievements.length">
        <p
          v-for="achievement in achievements"
          :key="achievement"
          class="notification is-success mb-2"
        >
          {{ achievement }}
        </p>
      </div>
      <p v-else class="has-text-white">No achievements yet</p>
    </div>

    <div class="column is-2 has-background-warning">
      <button
        v-for="building in buildings"
        :key="building.name"
        :disabled="cookies < building.price"
        @click="buyBuilding(building)"
        class="button is-primary is-large is-fullwidth mb-2"
      >
        {{ building.name }} 🍪{{ building.price }} #{{ building.count }}
      </button>
    </div>
  </div>
</template>