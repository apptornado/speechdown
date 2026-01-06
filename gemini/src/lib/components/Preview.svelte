<script lang="ts">
  import { marked } from 'marked';
  let { value = '' } = $props();
</script>

<div class="prose max-w-none w-full h-full p-4 bg-base-200 rounded-box overflow-auto">
  {@html marked(value)}
</div>