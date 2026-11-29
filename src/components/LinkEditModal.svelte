<script lang="ts">
  import Button from '@/components/Button.svelte'
  import LinkFormField from '@/components/LinkFormField.svelte'
  import Modal from '@/components/Modal.svelte'
  import { linksStore } from '@/stores/links.svelte'
  import { validateUrl } from '@/utils/validate-url'

  let editedText = $state('')
  let editedLink = $state('')
  let isErrorVisible = $state(false)

  // Fill the form when a link is opened, clear it when closed
  $effect(() => {
    const item = linksStore.editingItem
    editedText = item?.text ?? ''
    editedLink = item?.link ?? ''
    isErrorVisible = false
  })

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()

    const text = editedText.trim()
    const link = editedLink.trim()

    if (text !== '' && validateUrl(link)) {
      linksStore.saveEdit({ text, link })
    } else {
      isErrorVisible = true
    }
  }
</script>

<Modal isOpen={linksStore.editingItem !== null} titleId="edit-modal-title" onClose={linksStore.closeEdit}>
  {#snippet title()}
    Editar enlace
  {/snippet}

  <form novalidate onsubmit={handleSubmit}>
    <LinkFormField
      id="edit-title"
      name="title"
      label="Título"
      placeholder="Título del enlace"
      bind:value={editedText}
      isInitialFocus
    />
    <LinkFormField
      id="edit-link"
      name="link"
      type="url"
      label="Enlace"
      placeholder="https://..."
      bind:value={editedLink}
    />
    <p class="error" class:visible={isErrorVisible} role="alert">Ingresa un título y un enlace válido</p>
    <div class="actions">
      <Button onclick={linksStore.closeEdit}>Cancelar</Button>
      <Button type="submit" variant="primary">Guardar</Button>
    </div>
  </form>
</Modal>

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .error {
    display: none;

    margin: 0;
    padding: var(--space-2) var(--space-3);

    font-size: 0.8125rem;
    font-weight: 500;
    color: var(--danger);
    background-color: var(--danger-soft);

    border: 1px solid var(--danger);
    border-radius: var(--radius-sm);

    &.visible {
      display: block;
    }
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
  }
</style>
