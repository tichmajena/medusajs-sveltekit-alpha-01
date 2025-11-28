import fs from 'fs';
import path from 'path';

const [, , inputDir] = process.argv;

if (!inputDir) {
	console.error('Usage: node convert-icons-to-svelte.js <input-directory>');
	process.exit(1);
}

const files = fs.readdirSync(inputDir).filter((f) => f.endsWith('.tsx'));

for (const file of files) {
	const inputFile = path.join(inputDir, file);
	const src = fs.readFileSync(inputFile, 'utf8');

	// Extract the component name
	const matchName = src.match(/const (\w+):/);
	const componentName = matchName ? matchName[1] : 'Icon';

	// Extract default prop values
	const sizeDefault = src.match(/size = "(\d+)"/)?.[1] || '20';
	const colorDefault = src.match(/color = "([^"]+)"/)?.[1] || 'currentColor';

	// Extract SVG content
	const svgMatch = src.match(/return \(\s*<svg([\s\S]+?)<\/svg>/m);
	if (!svgMatch) {
		console.warn(`Could not find SVG in file: ${file}`);
		continue;
	}
	const svgContent = `<svg${svgMatch[1]}</svg>`.replace(/\{([a-zA-Z0-9_]+)\}/g, '{\$1}');

	// Svelte 5 component with runes
	const svelteComponent = `<script lang="ts">
  let { size = "${sizeDefault}", color = "${colorDefault}", ...attributes } = $props();
</script>

${svgContent
	.replace(/width=\{size\}/g, 'width={size}')
	.replace(/height=\{size\}/g, 'height={size}')
	.replace(/stroke=\{color\}/g, 'stroke={color}')
	.replace(/fill=\{color\}/g, 'fill={color}')
	.replace(/<svg/, '<svg {...attributes}')}
`;

	// Write to .svelte file
	const outFile = inputFile.replace(/\.tsx$/, '.svelte');
	fs.writeFileSync(outFile, svelteComponent);
	console.log(`Converted ${file} -> ${path.basename(outFile)}`);
}
