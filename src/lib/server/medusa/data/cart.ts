'use server';

import { sdk } from '../config';
import medusaError from '../util/medusa-error';
import { HttpTypes } from '@medusajs/types';
// @ts-ignore
import { omit } from 'lodash';
import { getAuthHeaders, getCartId, removeCartId, setCartId } from './cookies';
import { getProductsById } from './products';
import { getRegion } from './regions';
import { redirect, type Cookies } from '@sveltejs/kit';

export async function retrieveCart(cookies: Cookies) {
	const cartId = getCartId(cookies);

	if (!cartId) {
		return null;
	}

	return await sdk.store.cart
		.retrieve(cartId, {}, { next: { tags: ['cart'] }, ...getAuthHeaders(cookies) })
		.then(({ cart }) => cart)
		.catch(() => {
			return null;
		});
}

export async function getOrSetCart(countryCode: string, cookies: Cookies) {
	let cart = await retrieveCart(cookies);
	const region = await getRegion(countryCode);

	if (!region) {
		throw new Error(`Region not found for country code: ${countryCode}`);
	}

	if (!cart) {
		const cartResp = await sdk.store.cart.create({ region_id: region.id });
		cart = cartResp.cart;
		setCartId(cart.id, cookies);
	}

	if (cart && cart?.region_id !== region.id) {
		await sdk.store.cart.update(cart.id, { region_id: region.id }, {}, getAuthHeaders(cookies));
	}

	return cart;
}

export async function updateCart(data: HttpTypes.StoreUpdateCart, cookies: Cookies) {
	const cartId = getCartId(cookies);
	if (!cartId) {
		throw new Error('No existing cart found, please create one before updating');
	}

	return sdk.store.cart
		.update(cartId, data, {}, getAuthHeaders(cookies))
		.then(({ cart }) => {
			return cart;
		})
		.catch(medusaError);
}

export async function addToCart(
	{
		variantId,
		quantity,
		countryCode
	}: {
		variantId: string;
		quantity: number;
		countryCode: string;
	},
	cookies: Cookies
) {
	if (!variantId) {
		throw new Error('Missing variant ID when adding to cart');
	}

	const cart = await getOrSetCart(countryCode, cookies);
	if (!cart) {
		throw new Error('Error retrieving or creating cart');
	}

	await sdk.store.cart
		.createLineItem(
			cart.id,
			{
				variant_id: variantId,
				quantity
			},
			{},
			getAuthHeaders(cookies)
		)
		.then(() => {})
		.catch(medusaError);
}

export async function updateLineItem(
	{ lineId, quantity }: { lineId: string; quantity: number },
	cookies: Cookies
) {
	if (!lineId) {
		throw new Error('Missing lineItem ID when updating line item');
	}

	const cartId = getCartId(cookies);
	if (!cartId) {
		throw new Error('Missing cart ID when updating line item');
	}

	await sdk.store.cart
		.updateLineItem(cartId, lineId, { quantity }, {}, getAuthHeaders(cookies))
		.then(() => {})
		.catch(medusaError);
}

export async function deleteLineItem(lineId: string, cookies: Cookies) {
	if (!lineId) {
		throw new Error('Missing lineItem ID when deleting line item');
	}

	const cartId = getCartId(cookies);
	if (!cartId) {
		throw new Error('Missing cart ID when deleting line item');
	}

	await sdk.store.cart
		.deleteLineItem(cartId, lineId, getAuthHeaders(cookies))
		.then(() => {})
		.catch(medusaError);
}

export async function enrichLineItems(
	lineItems: HttpTypes.StoreCartLineItem[] | HttpTypes.StoreOrderLineItem[] | null,
	regionId: string
) {
	if (!lineItems) return [];

	// Prepare query parameters
	const queryParams = {
		ids: lineItems.map((lineItem) => lineItem.product_id!),
		regionId: regionId
	};

	// Fetch products by their IDs
	const products = await getProductsById(queryParams);
	// If there are no line items or products, return an empty array
	if (!lineItems?.length || !products) {
		return [];
	}

	// Enrich line items with product and variant information
	const enrichedItems = lineItems.map((item) => {
		const product = products.find((p: any) => p.id === item.product_id);
		const variant = product?.variants?.find((v: any) => v.id === item.variant_id);

		// If product or variant is not found, return the original item
		if (!product || !variant) {
			return item;
		}

		// If product and variant are found, enrich the item
		return {
			...item,
			variant: {
				...variant,
				product: omit(product, 'variants')
			}
		};
	}) as HttpTypes.StoreCartLineItem[];

	return enrichedItems;
}

export async function setShippingMethod(
	{
		cartId,
		shippingMethodId
	}: {
		cartId: string;
		shippingMethodId: string;
	},
	cookies: Cookies
) {
	return sdk.store.cart
		.addShippingMethod(cartId, { option_id: shippingMethodId }, {}, getAuthHeaders(cookies))
		.then(() => {})
		.catch(medusaError);
}

export async function initiatePaymentSession(
	cart: HttpTypes.StoreCart,
	data: {
		provider_id: string;
		context?: Record<string, unknown>;
	},
	cookies: Cookies
) {
	return sdk.store.payment
		.initiatePaymentSession(cart, data, {}, getAuthHeaders(cookies))
		.then((resp) => {
			return resp;
		})
		.catch(medusaError);
}

export async function applyPromotions(codes: string[], cookies: Cookies) {
	const cartId = getCartId(cookies);
	if (!cartId) {
		throw new Error('No existing cart found');
	}

	await updateCart({ promo_codes: codes }, cookies)
		.then(() => {})
		.catch(medusaError);
}

export async function applyGiftCard(code: string) {
	//   const cartId = getCartId()
	//   if (!cartId) return "No cartId cookie found"
	//   try {
	//     await updateCart(cartId, { gift_cards: [{ code }] }).then(() => {
	//       revalidateTag("cart")
	//     })
	//   } catch (error: any) {
	//     throw error
	//   }
}

export async function removeDiscount(code: string) {
	// const cartId = getCartId()
	// if (!cartId) return "No cartId cookie found"
	// try {
	//   await deleteDiscount(cartId, code)
	//   revalidateTag("cart")
	// } catch (error: any) {
	//   throw error
	// }
}

export async function removeGiftCard(
	codeToRemove: string,
	giftCards: any[]
	// giftCards: GiftCard[]
) {
	//   const cartId = getCartId()
	//   if (!cartId) return "No cartId cookie found"
	//   try {
	//     await updateCart(cartId, {
	//       gift_cards: [...giftCards]
	//         .filter((gc) => gc.code !== codeToRemove)
	//         .map((gc) => ({ code: gc.code })),
	//     }).then(() => {
	//       revalidateTag("cart")
	//     })
	//   } catch (error: any) {
	//     throw error
	//   }
}

export async function submitPromotionForm(
	currentState: unknown,
	formData: FormData,
	cookies: Cookies
) {
	const code = formData.get('code') as string;
	try {
		await applyPromotions([code], cookies);
	} catch (e: any) {
		return e.message;
	}
}

// TODO: Pass a POJO instead of a form entity here
export async function setAddresses(currentState: unknown, formData: FormData, cookies: Cookies) {
	try {
		if (!formData) {
			throw new Error('No form data found when setting addresses');
		}
		const cartId = getCartId(cookies);
		if (!cartId) {
			throw new Error('No existing cart found when setting addresses');
		}

		const data = {
			shipping_address: {
				first_name: formData.get('shipping_address.first_name'),
				last_name: formData.get('shipping_address.last_name'),
				address_1: formData.get('shipping_address.address_1'),
				address_2: '',
				company: formData.get('shipping_address.company'),
				postal_code: formData.get('shipping_address.postal_code'),
				city: formData.get('shipping_address.city'),
				country_code: formData.get('shipping_address.country_code'),
				province: formData.get('shipping_address.province'),
				phone: formData.get('shipping_address.phone')
			},
			email: formData.get('email')
		} as any;

		const sameAsBilling = formData.get('same_as_billing');
		if (sameAsBilling === 'on') data.billing_address = data.shipping_address;

		if (sameAsBilling !== 'on')
			data.billing_address = {
				first_name: formData.get('billing_address.first_name'),
				last_name: formData.get('billing_address.last_name'),
				address_1: formData.get('billing_address.address_1'),
				address_2: '',
				company: formData.get('billing_address.company'),
				postal_code: formData.get('billing_address.postal_code'),
				city: formData.get('billing_address.city'),
				country_code: formData.get('billing_address.country_code'),
				province: formData.get('billing_address.province'),
				phone: formData.get('billing_address.phone')
			};
		await updateCart(data, cookies);
	} catch (e: any) {
		return e.message;
	}

	redirect(301, `/${formData.get('shipping_address.country_code')}/checkout?step=delivery`);
}

export async function placeOrder(cookies: Cookies) {
	const cartId = getCartId(cookies);
	if (!cartId) {
		throw new Error('No existing cart found when placing an order');
	}

	const cartRes = await sdk.store.cart
		.complete(cartId, {}, getAuthHeaders(cookies))
		.then((cartRes) => {
			return cartRes;
		})
		.catch(medusaError);

	if (cartRes?.type === 'order') {
		const countryCode = cartRes.order.shipping_address?.country_code?.toLowerCase();
		removeCartId(cookies);
		redirect(301, `/${countryCode}/order/confirmed/${cartRes?.order.id}`);
	}

	return cartRes.cart;
}

/**
 * Updates the countrycode param and revalidates the regions cache
 * @param regionId
 * @param countryCode
 */
export async function updateRegion(countryCode: string, currentPath: string, cookies: Cookies) {
	const cartId = getCartId(cookies);
	const region = await getRegion(countryCode);

	if (!region) {
		throw new Error(`Region not found for country code: ${countryCode}`);
	}

	if (cartId) {
		await updateCart({ region_id: region.id }, cookies);
	}

	redirect(301, `/${countryCode}${currentPath}`);
}
