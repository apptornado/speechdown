<script lang="ts">
	import { renderMarkdown } from '$lib/utils/markdownProcessor';

	let { markdown }: { markdown: string } = $props();

	const html = $derived(renderMarkdown(markdown));
</script>

<div class="h-full overflow-auto">
	<div class="markdown-preview p-4">
		{@html html}
	</div>
</div>

<style>
	.markdown-preview :global(h1) {
		font-size: 1.875rem;
		font-weight: 700;
		margin-bottom: 1rem;
		margin-top: 1.5rem;
	}

	.markdown-preview :global(h2) {
		font-size: 1.5rem;
		font-weight: 700;
		margin-bottom: 0.75rem;
		margin-top: 1.25rem;
	}

	.markdown-preview :global(h3) {
		font-size: 1.25rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
		margin-top: 1rem;
	}

	.markdown-preview :global(p) {
		margin-bottom: 1rem;
		line-height: 1.6;
	}

	.markdown-preview :global(strong) {
		font-weight: 700;
	}

	.markdown-preview :global(em) {
		font-style: italic;
	}

	.markdown-preview :global(ul) {
		list-style-type: disc;
		list-style-position: inside;
		margin-bottom: 1rem;
	}

	.markdown-preview :global(ol) {
		list-style-type: decimal;
		list-style-position: inside;
		margin-bottom: 1rem;
	}

	.markdown-preview :global(li) {
		margin-bottom: 0.25rem;
	}

	.markdown-preview :global(code) {
		background-color: rgba(0, 0, 0, 0.1);
		padding: 0.125rem 0.25rem;
		border-radius: 0.25rem;
		font-size: 0.875rem;
		font-family: monospace;
	}

	.markdown-preview :global(pre) {
		background-color: rgba(0, 0, 0, 0.1);
		padding: 1rem;
		border-radius: 0.5rem;
		overflow-x: auto;
		margin-bottom: 1rem;
	}

	.markdown-preview :global(pre code) {
		background-color: transparent;
		padding: 0;
	}

	.markdown-preview :global(blockquote) {
		border-left: 4px solid #666;
		padding-left: 1rem;
		font-style: italic;
		margin: 1rem 0;
	}

	.markdown-preview :global(a) {
		color: #0066cc;
		text-decoration: underline;
	}

	.markdown-preview :global(hr) {
		border: none;
		border-top: 1px solid #ccc;
		margin: 1.5rem 0;
	}
</style>
