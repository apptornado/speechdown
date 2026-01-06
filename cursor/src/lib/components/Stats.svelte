<script lang="ts">
	import { countWords, countCharacters, countLines } from '../markdownUtils';

	let { content = '' }: { content?: string } = $props();
</script>

<div class="stats stats-vertical shadow">
	<div class="stat">
		<div class="stat-title">Words</div>
		<div class="stat-value text-primary">{countWords(content)}</div>
	</div>
	<div class="stat">
		<div class="stat-title">Characters</div>
		<div class="stat-value text-secondary">{countCharacters(content)}</div>
	</div>
	<div class="stat">
		<div class="stat-title">Lines</div>
		<div class="stat-value text-accent">{countLines(content)}</div>
	</div>
</div>
