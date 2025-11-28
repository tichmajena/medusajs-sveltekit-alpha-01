import fs from 'fs';
import path from 'path';

const [, , inputFile] = process.argv;

if (!inputFile) {
	console.error('Usage: node convert-react-to-svelte5.js <input-file>');
	process.exit(1);
}

const src = fs.readFileSync(inputFile, 'utf8');
const baseName = path.basename(inputFile).replace(/\.(jsx|tsx)$/, '');
const outFile = path.join(path.dirname(inputFile), baseName + '.svelte');

// Extract prop names (basic)
const propsMatch =
	src.match(/(?:function|const)\s+\w+\s*\(\s*{([^}]*)}\s*\)/) ||
	src.match(/(?:function|const)\s+\w+\s*=\s*\(\s*{([^}]*)}\s*\)/);
let propList = [];
if (propsMatch) {
	propList = propsMatch[1]
		.split(',')
		.map((s) => s.trim().replace(/\/\*.*?\*\//g, ''))
		.filter(Boolean)
		.map((s) => s.split('=')[0].trim());
}

// Svelte 5 runes props
const svelteProps = propList.length
	? `let { ${propList.join(', ')} } = $props();`
	: 'let props = $props();';

// Try to extract the JSX returned
const jsxMatch = src.match(/return\s*\(([\s\S]+?)\);?\s*\}/m);
let markup = '';
if (jsxMatch) {
	markup = jsxMatch[1]
		.replace(/<React\.Fragment>|<\/React\.Fragment>/g, '')
		.replace(/^\s+|\s+$/g, '');
}

// Replace className with class
markup = markup.replace(/className=/g, 'class=');

// Replace onClick with onclick, onChange with onchange, etc.
markup = markup.replace(/on([A-Z][a-zA-Z]+)=/g, (m, p1) => `on${p1.toLowerCase()}=`);

// Remove {...props} (Svelte doesn't support this directly)
markup = markup.replace(/\{\.\.\.[^}]+\}/g, '');

// Replace {children} with {@render children()}
markup = markup.replace(/\{children\}/g, '{@render children()}');

// Replace props usage with Svelte variables
markup = markup.replace(/\bprops\.(\w+)/g, '$1');

// Replace ReactNode children with Svelte snippet
let snippet = '';
if (src.includes('children')) {
	snippet = `
{#snippet children()}
  <slot />
{/snippet}
`;
}

// Compose Svelte 5 file
const svelteComponent = `<script lang="ts">
${svelteProps}
</script>

${markup}
${snippet}
`;

fs.writeFileSync(outFile, svelteComponent.trim());
console.log(`Converted to ${outFile}`);
