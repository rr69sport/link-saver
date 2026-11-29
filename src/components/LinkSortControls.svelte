<script lang="ts">
  import { linksStore } from '@/stores/links.svelte'

  const ALPHA_LABELS = {
    none: 'Alfabético',
    asc: 'Alfabético: A → Z',
    desc: 'Alfabético: Z → A'
  }

  const isAlphaActive = $derived(linksStore.alphaOrder !== 'none')
  const isGrid = $derived(linksStore.view === 'grid')
</script>

<div role="group" aria-label="Ordenar enlaces">
  <button
    type="button"
    class:active={!isAlphaActive}
    aria-pressed={!isAlphaActive}
    onclick={linksStore.toggleDateOrder}
  >
    {linksStore.dateOrder === 'desc' ? 'Guardado: Más recientes' : 'Guardado: Más antiguos'}
  </button>
  <button type="button" class:active={isAlphaActive} aria-pressed={isAlphaActive} onclick={linksStore.cycleAlphaOrder}>
    {ALPHA_LABELS[linksStore.alphaOrder]}
  </button>
  <button
    type="button"
    class="view"
    aria-pressed={isGrid}
    aria-label="Cambiar entre vista en columna y cuadrícula"
    onclick={linksStore.toggleView}
  >
    {isGrid ? 'Columna' : 'Cuadrícula'}
  </button>
</div>

<style>
  div {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  button {
    padding: 0.375rem 0.75rem;

    transition:
      background-color var(--transition-fast),
      border-color var(--transition-fast),
      color var(--transition-fast);

    font-family: inherit;
    font-size: 0.8125rem;
    font-weight: 500;
    color: var(--text-secondary);
    background-color: var(--bg-surface);
    cursor: pointer;

    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);

    &:hover {
      color: var(--text-primary);
      border-color: var(--border-strong);
    }

    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    &.active {
      font-weight: 600;
      color: var(--accent);
      background-color: var(--accent-soft);
      border-color: var(--accent);
    }
  }

  .view {
    margin-left: auto;
  }
</style>
