<template>
  <section class="not-found" aria-labelledby="not-found-title">
    <p>404 / LOST</p>
    <h1 id="not-found-title">This page<br>isn't here.</h1>
    <RouterLink to="/">Return home <span aria-hidden="true">↗</span></RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  min-height: calc(100vh - var(--header-height));
  padding: clamp(3rem, 9vw, 8rem) clamp(1rem, 8vw, 8rem);
  align-content: center;
}

.not-found p {
  margin: 0 0 1rem;
  color: var(--orange);
  font-size: 0.7rem;
  font-weight: 900;
  letter-spacing: 0.16em;
}

.not-found h1 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(3.5rem, 11vw, 9rem);
  font-weight: 400;
  letter-spacing: -0.08em;
  line-height: 0.82;
}

.not-found a {
  display: inline-flex;
  width: max-content;
  min-height: 2.75rem;
  margin-top: 2.5rem;
  align-items: center;
  gap: 0.5rem;
  border-bottom: 2px solid currentColor;
  font-size: 0.7rem;
  font-weight: 900;
  text-transform: uppercase;
}
</style>
