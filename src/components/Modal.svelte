<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    isOpen: boolean
    titleId: string
    descriptionId?: string
    size?: 'default' | 'small'
    title: Snippet
    children: Snippet
    onClose: () => void
  }

  const { isOpen, titleId, descriptionId, size = 'default', title, children, onClose }: Props = $props()

  let dialogElement = $state<HTMLDialogElement>()

  // Keep the native dialog in sync with `isOpen`
  $effect(() => {
    if (!dialogElement) return

    if (isOpen && !dialogElement.open) {
      dialogElement.showModal()
      dialogElement.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    } else if (!isOpen && dialogElement.open) {
      dialogElement.close()
    }
  })

  // Close when clicking the backdrop
  const handleClick = (event: MouseEvent) => {
    if (event.target === dialogElement) onClose()
  }
</script>

<!-- Escape is handled natively by the dialog -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
  bind:this={dialogElement}
  class:small={size === 'small'}
  aria-labelledby={titleId}
  aria-describedby={descriptionId}
  onclick={handleClick}
  onclose={onClose}
>
  <div class="content">
    <h3 id={titleId}>{@render title()}</h3>
    {@render children()}
  </div>
</dialog>

<style>
  dialog {
    width: min(calc(100% - 2rem), 460px);
    padding: 0;

    color: var(--text-primary);
    background-color: var(--bg-surface);

    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-modal);

    &.small {
      width: min(calc(100% - 2rem), 400px);
    }

    &::backdrop {
      background-color: var(--backdrop);
      backdrop-filter: blur(2px);
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);

    padding: var(--space-5);
  }

  h3 {
    margin-block: 0;

    font-size: 1.125rem;
    font-weight: 700;
    color: var(--text-primary);
  }
</style>
