<script lang="ts">
  import Button from '@/components/Button.svelte'
  import Modal from '@/components/Modal.svelte'
  import { linksStore } from '@/stores/links.svelte'

  const pending = $derived(linksStore.pendingDelete)
</script>

<Modal
  isOpen={pending !== null}
  size="small"
  titleId="confirm-modal-title"
  descriptionId="confirm-modal-description"
  onClose={linksStore.cancelDelete}
>
  {#snippet title()}
    {#if pending?.type === 'single'}
      <span class="prefix">Se eliminará</span> "{pending.text}"
    {:else}
      Confirmar eliminación
    {/if}
  {/snippet}

  <p id="confirm-modal-description">
    {#if pending?.type === 'all'}
      Se eliminarán todos los enlaces guardados.
      <span class="warning">Esta acción no es reversible.</span>
    {:else}
      Esta acción no es reversible.
    {/if}
  </p>

  <div class="actions">
    <Button variant="primary" data-autofocus onclick={linksStore.cancelDelete}>Cancelar</Button>
    <Button variant="danger-hover" onclick={linksStore.confirmDelete}>Continuar</Button>
  </div>
</Modal>

<style>
  p {
    margin-block: 0;

    font-size: 0.9375rem;
    line-height: 1.5;
    color: var(--text-secondary);
  }

  .prefix {
    color: var(--text-secondary);
  }

  .warning {
    display: block;

    margin-top: var(--space-3);

    color: var(--text-primary);
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
  }
</style>
