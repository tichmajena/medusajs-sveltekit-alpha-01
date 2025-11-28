'use server';

import { sdk } from '../config';
import medusaError from '../util/medusa-error';
import { HttpTypes } from '@medusajs/types';
import { redirect, type Cookies } from '@sveltejs/kit';
import { getAuthHeaders, removeAuthToken, setAuthToken } from './cookies';

export const getCustomer = async function (cookies: Cookies) {
	return await sdk.store.customer
		.retrieve({}, { next: { tags: ['customer'] }, ...getAuthHeaders(cookies) })
		.then(({ customer }) => customer)
		.catch(() => null);
};

export const updateCustomer = async function (
	body: HttpTypes.StoreUpdateCustomer,
	cookies: Cookies
) {
	const updateRes = await sdk.store.customer
		.update(body, {}, getAuthHeaders(cookies))
		.then(({ customer }) => customer)
		.catch(medusaError);

	return updateRes;
};

export async function signup(_currentState: unknown, formData: FormData, cookies: Cookies) {
	const password = formData.get('password') as string;
	const customerForm = {
		email: formData.get('email') as string,
		first_name: formData.get('first_name') as string,
		last_name: formData.get('last_name') as string,
		phone: formData.get('phone') as string
	};

	try {
		const token = await sdk.auth.register('customer', 'emailpass', {
			email: customerForm.email,
			password: password
		});

		const customHeaders = { authorization: `Bearer ${token}` };

		const { customer: createdCustomer } = await sdk.store.customer.create(
			customerForm,
			{},
			customHeaders
		);

		const loginToken = await sdk.auth.login('customer', 'emailpass', {
			email: customerForm.email,
			password
		});

		setAuthToken(typeof loginToken === 'string' ? loginToken : loginToken.location, cookies);

		return createdCustomer;
	} catch (error: any) {
		return error.toString();
	}
}

export async function login(_currentState: unknown, formData: FormData, cookies: Cookies) {
	const email = formData.get('email') as string;
	const password = formData.get('password') as string;

	try {
		await sdk.auth.login('customer', 'emailpass', { email, password }).then((token) => {
			setAuthToken(typeof token === 'string' ? token : token.location, cookies);
		});
	} catch (error: any) {
		return error.toString();
	}
}

export async function signout(countryCode: string, cookies: Cookies): Promise<void> {
	await sdk.auth.logout();
	removeAuthToken(cookies);

	redirect(301, `/${countryCode}/account`);
}

export const addCustomerAddress = async (
	_currentState: unknown,
	formData: FormData,
	cookies: Cookies
): Promise<any> => {
	const address = {
		first_name: formData.get('first_name') as string,
		last_name: formData.get('last_name') as string,
		company: formData.get('company') as string,
		address_1: formData.get('address_1') as string,
		address_2: formData.get('address_2') as string,
		city: formData.get('city') as string,
		postal_code: formData.get('postal_code') as string,
		province: formData.get('province') as string,
		country_code: formData.get('country_code') as string,
		phone: formData.get('phone') as string
	};

	return sdk.store.customer
		.createAddress(address, {}, getAuthHeaders(cookies))
		.then(({ customer }) => {
			return { success: true, error: null };
		})
		.catch((err) => {
			return { success: false, error: err.toString() };
		});
};

export const deleteCustomerAddress = async (addressId: string, cookies: Cookies): Promise<void> => {
	await sdk.store.customer
		.deleteAddress(addressId, getAuthHeaders(cookies))
		.then(() => {
			return { success: true, error: null };
		})
		.catch((err) => {
			return { success: false, error: err.toString() };
		});
};

export const updateCustomerAddress = async (
	currentState: Record<string, unknown>,
	formData: FormData,
	cookies: Cookies
): Promise<any> => {
	const addressId = currentState.addressId as string;

	const address = {
		first_name: formData.get('first_name') as string,
		last_name: formData.get('last_name') as string,
		company: formData.get('company') as string,
		address_1: formData.get('address_1') as string,
		address_2: formData.get('address_2') as string,
		city: formData.get('city') as string,
		postal_code: formData.get('postal_code') as string,
		province: formData.get('province') as string,
		country_code: formData.get('country_code') as string,
		phone: formData.get('phone') as string
	};

	return sdk.store.customer
		.updateAddress(addressId, address, {}, getAuthHeaders(cookies))
		.then(() => {
			return { success: true, error: null };
		})
		.catch((err) => {
			return { success: false, error: err.toString() };
		});
};
