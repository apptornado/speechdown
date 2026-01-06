<script lang="ts">
  let { listening, onStart, onStop } = $props();
</script>

<div class="flex items-center gap-4">
  <button class="btn btn-primary" onclick={onStart} disabled={listening}>
    Start Dictation
  </button>
  <button class="btn btn-secondary" onclick={onStop} disabled={!listening}>
    Stop Dictation
  </button>
  {#if listening}
    <div class="flex items-center gap-2 text-primary animate-pulse">
      <span class="loading loading-ring loading-md"></span>
      <span class="font-bold">Listening...</span>
    </div>
  {/if}
</div>