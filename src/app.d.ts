// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	type SortOptions = 'price_asc' | 'price_desc' | 'created_at';

	type FeaturedProduct = {
		id: string;
		title: string;
		handle: string;
		thumbnail?: string;
	};

	type VariantPrice = {
		calculated_price_number: number;
		calculated_price: string;
		original_price_number: number;
		original_price: string;
		currency_code: string;
		price_type: string;
		percentage_diff: string;
	};
}

export {};
