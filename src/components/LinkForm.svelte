<script lang="ts">
  import { onDestroy, onMount } from 'svelte'

  import Button from '@/components/Button.svelte'
  import LinkFormField from '@/components/LinkFormField.svelte'
  import { linksStore } from '@/stores/links.svelte'
  import { validateUrl } from '@/utils/validate-url'

  const ERROR_DURATION_MS = 2000

  let title = $state('')
  let link = $state('')
  let titleElement = $state<HTMLInputElement>()
  let isErrorVisible = $state(false)
  let errorTimeout: ReturnType<typeof setTimeout> | undefined

  onMount(() => titleElement?.focus())
  onDestroy(() => clearTimeout(errorTimeout))

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()

    const text = title.trim()
    const url = link.trim()

    if (text !== '' && validateUrl(url)) {
      linksStore.add({ text, link: url })
      title = ''
      link = ''
      return
    }

    // Show the error for a limited time
    isErrorVisible = true
    clearTimeout(errorTimeout)
    errorTimeout = setTimeout(() => (isErrorVisible = false), ERROR_DURATION_MS)
  }
</script>

<form novalidate onsubmit={handleSubmit}>
  <LinkFormField
    id="string-to-save"
    name="title"
    label="Título"
    placeholder="ej. Texto de ejemplo"
    bind:value={title}
    bind:element={titleElement}
  />
  <LinkFormField
    id="link-to-save"
    name="link"
    label="Enlace"
    placeholder="ej. https://www.youtube.com/watch?v=video"
    bind:value={link}
    isDisabled={isErrorVisible}
  />
  <div class="actions">
    <Button type="submit" variant="primary">Guardar</Button>
  </div>
</form>

<p class="error" class:visible={isErrorVisible} role="alert">Ingresa un título y un enlace válido</p>

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);

    width: 100%;
    max-width: var(--container-width);
    margin-right: auto; /* Center */
    margin-left: auto;
    padding: var(--space-5);

    background-color: var(--bg-surface);

    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
  }

  .actions {
    display: flex;
    justify-content: flex-end;
  }

  .error {
    display: none;

    width: 100%;
    max-width: var(--container-width);
    margin-right: auto; /* Center */
    margin-left: auto;
    padding: var(--space-3) var(--space-4);

    font-size: 0.875rem;
    font-weight: 500;
    text-align: center;
    color: var(--danger);
    background-color: var(--danger-soft);

    border: 1px solid var(--danger);
    border-radius: var(--radius-sm);

    &.visible {
      display: block;
    }
  }
</style>
