<script lang="ts">
  interface Props {
    id: string
    name: string
    label: string
    placeholder: string
    type?: 'text' | 'url'
    value?: string
    element?: HTMLInputElement
    isDisabled?: boolean
    isInitialFocus?: boolean
  }

  let {
    id,
    name,
    label,
    placeholder,
    type = 'text',
    value = $bindable(''),
    element = $bindable(),
    isDisabled = false,
    isInitialFocus = false
  }: Props = $props()
</script>

<fieldset>
  <label for={id}>
    {label}
    <input
      bind:this={element}
      bind:value
      {id}
      {name}
      {type}
      {placeholder}
      disabled={isDisabled}
      data-autofocus={isInitialFocus ? '' : undefined}
    />
  </label>
</fieldset>

<style>
  fieldset {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);

    margin: 0;
    padding: 0;

    border: none;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);

    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--text-secondary);
  }

  input {
    width: 100%;
    padding: 0.625rem 0.75rem;
    outline: none;

    transition:
      border-color var(--transition-fast),
      background-color var(--transition-fast);

    font-family: inherit;
    font-size: 0.9375rem;
    color: var(--text-primary);
    background-color: var(--bg-subtle);

    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);

    &::placeholder {
      color: var(--text-muted);
    }

    &:hover {
      border-color: var(--border-strong);
    }

    &:focus-visible {
      background-color: var(--bg-surface);
      border-color: var(--accent);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
</style>
