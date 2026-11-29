<script lang="ts">
  interface Props {
    message: string
  }

  const { message }: Props = $props()
</script>

<li>{message}</li>

<style>
  li {
    grid-column: 1 / -1; /* Full row in grid view */

    padding: var(--space-5) var(--space-4);

    font-size: 0.875rem;
    text-align: center;
    color: var(--text-muted);
  }
</style>
