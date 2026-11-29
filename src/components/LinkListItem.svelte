<script lang="ts">
  import { linksStore } from '@/stores/links.svelte'
  import { getCanonicalTag } from '@/utils/canonical-tag'
  import type { LinkItemType } from '@/types'

  interface Props {
    item: LinkItemType
    isGrid: boolean
  }

  const { item, isGrid }: Props = $props()

  const tag = $derived(getCanonicalTag(item.link))
</script>

<li class:grid={isGrid}>
  <div class="content">
    <a href={item.link} target="_blank" rel="noreferrer">{item.text}</a>
    <div class="meta">
      <span class="tag">{tag}</span>
      <span class="url">{item.link}</span>
    </div>
  </div>
  <div class="actions">
    <button type="button" class="button button--secondary" onclick={() => linksStore.openEdit(item.id)}>Editar</button>
    <button
      type="button"
      class="button button--danger-subtle"
      onclick={() => linksStore.requestDelete({ type: 'single', id: item.id, text: item.text })}
    >
      Borrar
    </button>
  </div>
</li>

<style>
  li {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    gap: var(--space-3);

    padding: var(--space-3) var(--space-4);

    &:not(:last-child) {
      border-bottom: 1px solid var(--border-color);
    }

    @media (width > 520px) {
      &:not(.grid) {
        flex-direction: row;
        align-items: center;
      }
    }

    /* Card in grid view */
    &.grid {
      background-color: var(--bg-surface);

      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-sm);
    }
  }

  .content {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--space-1);

    min-width: 0;
  }

  .grid .content {
    flex: 0 1 auto;
  }

  a {
    font-weight: 500;
    color: var(--text-primary);
    text-decoration: none;
    word-break: break-word;

    &:hover {
      color: var(--accent);
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
      border-radius: 2px;
    }
  }

  .meta {
    display: flex;
    align-items: center;
    gap: var(--space-2);

    min-width: 0;
  }

  .tag {
    flex-shrink: 0;

    padding: .125rem .4375rem;

    font-size: .75rem;
    font-weight: 600;
    color: var(--accent);
    background-color: var(--accent-soft);

    border-radius: var(--radius-sm);
  }

  .url {
    overflow: hidden;

    font-size: .75rem;
    color: var(--text-muted);
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .actions {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-2);

    & .button {
      padding: .375rem .6875rem;

      font-size: .8125rem;
    }
  }

  @media (width > 520px) {
    li:not(.grid) .actions {
      justify-content: flex-start;
    }
  }
</style>
