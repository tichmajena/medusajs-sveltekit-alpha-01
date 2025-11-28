import { removeAuthToken } from '$lib/server/medusa/data/cookies';
import { login, signout, signup } from '$lib/server/medusa/data/customer';
import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { listOrders } from '$lib/server/medusa/data/orders';

export const load = (async ({ cookies }) => {
	const orders = (await listOrders(10, 0, cookies).catch(() => null)) || null;

	return { orders };
}) satisfies PageServerLoad;

export const actions: Actions = {
	signup: async ({ request, cookies }) => {
		const formData = await request.formData();
		const result = await signup(null, formData, cookies);
		console.log({ result });
		return result;
	},
	login: async ({ request, cookies }) => {
		const formData = await request.formData();
		const result = await login(null, formData, cookies);
		console.log({ result });

		redirect(303, '/zw/account');
	},
	logout: async ({ cookies }) => {
		removeAuthToken(cookies);
		throw redirect(303, '/');
	}
};
