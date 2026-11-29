<script lang="ts">
  import { onMount } from 'svelte'

  import { applyTheme, getThemePreference, saveThemePreference } from '@/services/theme.service'
  import type { ThemeType } from '@/types'

  interface ThemeOptionType {
    value: ThemeType
    label: string
  }

  const THEME_OPTIONS: ThemeOptionType[] = [
    { value: 'system', label: 'Sistema' },
    { value: 'light', label: 'Claro' },
    { value: 'dark', label: 'Oscuro' }
  ]

  let currentTheme = $state<ThemeType>('system')

  onMount(() => {
    currentTheme = getThemePreference()
    applyTheme(currentTheme)
  })

  const handleSelect = (theme: ThemeType) => {
    if (theme === currentTheme) return

    currentTheme = theme
    saveThemePreference(theme)
    applyTheme(theme)
  }
</script>

<div role="group" aria-label="Selector de tema">
  {#each THEME_OPTIONS as option (option.value)}
    <button
      type="button"
      class:active={currentTheme === option.value}
      aria-pressed={currentTheme === option.value}
      onclick={() => handleSelect(option.value)}
    >
      {option.label}
    </button>
  {/each}
</div>

<style>
  div {
    display: inline-flex;
    gap: 2px;

    padding: 3px;

    background-color: var(--bg-subtle);

    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
  }

  button {
    padding: 0.3125rem 0.625rem;

    transition:
      background-color var(--transition-fast),
      color var(--transition-fast),
      box-shadow var(--transition-fast);

    font-family: inherit;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: transparent;
    cursor: pointer;

    border: none;
    border-radius: calc(var(--radius-sm) - 2px);

    &:hover {
      color: var(--text-primary);
    }

    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 1px;
    }

    &.active {
      color: var(--text-primary);
      background-color: var(--bg-surface);
      box-shadow: var(--shadow-sm);
    }
  }
</style>
