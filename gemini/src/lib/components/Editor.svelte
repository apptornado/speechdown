<script lang="ts">
  let { value = $bindable() } = $props();
</script>

<textarea
  class="textarea textarea-bordered w-full h-full font-mono"
  bind:value
  placeholder="Start dictating..."
></textarea>