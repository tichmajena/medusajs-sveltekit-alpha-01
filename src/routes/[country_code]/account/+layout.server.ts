import { getCustomer } from '$lib/server/medusa/data/customer';
import type { LayoutServerLoad } from './$types';

export const load = (async ({ cookies }) => {
	const customer = await getCustomer(cookies);
	console.log('Customer data loaded in layout:', customer);

	return {
		customer
	};
}) satisfies LayoutServerLoad;
