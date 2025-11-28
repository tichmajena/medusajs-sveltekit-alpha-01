'use server';

import type { Cookies } from '@sveltejs/kit';
import { sdk } from '../config';
import medusaError from '../util/medusa-error';
import { getAuthHeaders } from './cookies';

export const retrieveOrder = async function (id: string, cookies: Cookies) {
	return sdk.store.order
		.retrieve(
			id,
			{ fields: '*payment_collections.payments' },
			{ next: { tags: ['order'] }, ...getAuthHeaders(cookies) }
		)
		.then(({ order }) => order)
		.catch((err) => medusaError(err));
};

export const listOrders = async function (
	limit: number = 10,
	offset: number = 0,
	cookies: Cookies
) {
	return sdk.store.order
		.list({ limit, offset }, { next: { tags: ['order'] }, ...getAuthHeaders(cookies) })
		.then(({ orders }) => orders)
		.catch((err) => medusaError(err));
};
