<script lang="ts">
	import { renderMarkdown } from '../markdownUtils';

	let { content = '' }: { content?: string } = $props();
</script>

<div class="prose prose-sm max-w-none h-full overflow-auto p-4 prose-headings:mt-4 prose-headings:mb-2 prose-p:my-2 prose-ul:my-2 prose-ol:my-2">
	{@html renderMarkdown(content || '*No content yet. Start typing or use voice dictation.*')}
</div>
