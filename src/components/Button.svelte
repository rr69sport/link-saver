<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLButtonAttributes } from 'svelte/elements'

  interface Props extends HTMLButtonAttributes {
    variant?: 'primary' | 'secondary' | 'danger-subtle' | 'danger-hover'
    size?: 'default' | 'small' | 'tiny'
    children: Snippet
  }

  const { variant = 'secondary', size = 'default', type = 'button', children, ...rest }: Props = $props()
</script>

<button {type} class={[variant, size]} {...rest}>
  {@render children()}
</button>

<style>
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);

    padding: 0.5625rem 1rem;

    transition:
      background-color var(--transition-fast),
      border-color var(--transition-fast),
      color var(--transition-fast);

    font-family: inherit;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.2;
    color: var(--text-primary);
    background-color: var(--bg-subtle);
    cursor: pointer;

    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);

    &:hover {
      background-color: var(--bg-hover);
      border-color: var(--border-strong);
    }

    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  .primary {
    color: var(--accent-contrast);
    background-color: var(--accent);
    border-color: var(--accent);

    &:hover {
      background-color: var(--accent-hover);
      border-color: var(--accent-hover);
    }
  }

  .secondary {
    color: var(--text-secondary);
    background-color: transparent;
    border-color: var(--border-color);

    &:hover {
      color: var(--text-primary);
      background-color: var(--bg-subtle);
    }
  }

  .danger-subtle {
    color: var(--danger);
    background-color: transparent;
    border-color: var(--border-color);

    &:hover {
      color: var(--danger-contrast);
      background-color: var(--danger);
      border-color: var(--danger);
    }
  }

  /* Looks like secondary, turns red on hover */
  .danger-hover {
    color: var(--text-secondary);
    background-color: transparent;
    border-color: var(--border-color);

    &:hover {
      color: var(--danger-contrast);
      background-color: var(--danger);
      border-color: var(--danger);
    }
  }

  .small {
    padding: 0.4375rem 0.75rem;

    font-size: 0.8125rem;
  }

  .tiny {
    padding: 0.375rem 0.6875rem;

    font-size: 0.8125rem;
  }
</style>
