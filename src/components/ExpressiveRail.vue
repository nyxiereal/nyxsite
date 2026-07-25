<template>
  <span class="expressive-rail" aria-hidden="true">
    <svg viewBox="0 0 16 120" preserveAspectRatio="none">
      <path d="M8 0 C2 4 2 8 8 12 S14 20 8 24 S2 32 8 36 S14 44 8 48 S2 56 8 60 S14 68 8 72 S2 80 8 84 S14 92 8 96 S2 104 8 108 S14 116 8 120" />
    </svg>
  </span>
</template>

<style scoped>
.expressive-rail {
  position: absolute;
  inset-block: 0;
  left: 0;
  width: 1rem;
  color: var(--orange);
  pointer-events: none;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

path {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 4;
  vector-effect: non-scaling-stroke;
}

</style>
