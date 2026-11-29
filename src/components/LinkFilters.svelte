<script lang="ts">
  import { linksStore } from '@/stores/links.svelte'
</script>

<div>
  <input
    type="search"
    placeholder="Buscar por título o enlace..."
    aria-label="Buscar enlaces"
    bind:value={linksStore.query}
  />
  <select aria-label="Filtrar por tag" bind:value={linksStore.tag}>
    <option value="">Todos los tags</option>
    {#each linksStore.tags as tag (tag)}
      <option value={tag}>{tag}</option>
    {/each}
  </select>
</div>

<style>
  div {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-2);

    @media (width > 520px) {
      grid-template-columns: 1fr auto;
    }
  }

  input,
  select {
    padding: 0.5625rem 0.75rem;
    outline: none;

    transition: border-color var(--transition-fast);

    font-family: inherit;
    font-size: 0.875rem;
    color: var(--text-primary);
    background-color: var(--bg-surface);

    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);

    &:hover {
      border-color: var(--border-strong);
    }

    &:focus-visible {
      border-color: var(--accent);
    }
  }

  input::placeholder {
    color: var(--text-muted);
  }

  select {
    min-width: 150px;
    cursor: pointer;
  }
</style>
