<script lang="ts">
  import { onMount } from 'svelte'

  import Button from '@/components/Button.svelte'
  import ConfirmModal from '@/components/ConfirmModal.svelte'
  import LinkEditModal from '@/components/LinkEditModal.svelte'
  import LinkFilters from '@/components/LinkFilters.svelte'
  import LinkForm from '@/components/LinkForm.svelte'
  import LinkList from '@/components/LinkList.svelte'
  import LinkSortControls from '@/components/LinkSortControls.svelte'
  import { linksStore } from '@/stores/links.svelte'

  // `localStorage` only exists in the browser
  onMount(() => linksStore.load())
</script>

<LinkForm />

<section aria-labelledby="saved-links-heading">
  <header>
    <h2 id="saved-links-heading">Enlaces guardados</h2>
    <Button
      variant="danger-subtle"
      size="small"
      disabled={linksStore.items.length === 0}
      onclick={() => linksStore.requestDelete({ type: 'all' })}
    >
      Borrar todo
    </Button>
  </header>
  <div class="toolbar">
    <LinkFilters />
    <LinkSortControls />
  </div>
  <LinkList />
</section>

<LinkEditModal />
<ConfirmModal />

<style>
  section {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);

    width: 100%;
    max-width: var(--container-width);
    margin-right: auto; /* Center */
    margin-left: auto;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
  }

  h2 {
    margin-block: 0;

    font-size: 1.0625rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .toolbar {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
</style>
