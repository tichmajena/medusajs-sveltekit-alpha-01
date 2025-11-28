import { dev } from '$app/environment';
import type { Cookies } from '@sveltejs/kit';

export const getAuthHeaders = (cookies: Cookies): { authorization: string } | {} => {
	const token = cookies.get('_medusa_jwt');
	console.log({ token });

	if (token) {
		return { authorization: `Bearer ${token}` };
	}

	return {};
};

export const setAuthToken = (token: string, cookies: Cookies) => {
	cookies.set('_medusa_jwt', token, {
		maxAge: 60 * 60 * 24 * 7,
		httpOnly: true,
		sameSite: 'strict',
		secure: dev,
		path: '/'
	});
};

export const removeAuthToken = (cookies: Cookies) => {
	cookies.set('_medusa_jwt', '', {
		maxAge: -1,
		path: '/'
	});
};

export const getCartId = (cookies: Cookies) => {
	return cookies.get('_medusa_cart_id');
};

export const setCartId = (cartId: string, cookies: Cookies) => {
	cookies.set('_medusa_cart_id', cartId, {
		maxAge: 60 * 60 * 24 * 7,
		httpOnly: true,
		sameSite: 'strict',
		secure: dev,
		path: '/'
	});
};

export const removeCartId = (cookies: Cookies) => {
	cookies.set('_medusa_cart_id', '', { maxAge: -1, path: '/' });
};
