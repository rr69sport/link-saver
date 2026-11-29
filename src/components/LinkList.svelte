<script lang="ts">
  import LinkListEmpty from '@/components/LinkListEmpty.svelte'
  import LinkListItem from '@/components/LinkListItem.svelte'
  import { linksStore } from '@/stores/links.svelte'

  const isGrid = $derived(linksStore.view === 'grid')
</script>

<ul class:grid={isGrid}>
  {#each linksStore.visibleItems as item (item.id)}
    <LinkListItem {item} {isGrid} />
  {:else}
    <!-- Wait for the saved links before showing the empty state -->
    {#if linksStore.isLoaded}
      <LinkListEmpty message={linksStore.emptyMessage} />
    {/if}
  {/each}
</ul>

<style>
  ul {
    margin: 0;
    padding: 0;
    overflow: hidden;

    list-style: none;
    background-color: var(--bg-surface);

    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);

    &.grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: var(--space-3);

      overflow: visible;

      background-color: transparent;

      border: 0;
      box-shadow: none;
    }
  }
</style>
