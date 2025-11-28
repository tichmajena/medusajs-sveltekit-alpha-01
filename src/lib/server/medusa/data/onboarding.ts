'use server';
import { redirect, type Cookies } from '@sveltejs/kit';

export async function resetOnboardingState(orderId: string, cookies: Cookies) {
	cookies.set('_medusa_onboarding', 'false', { maxAge: -1, path: '/' });
	redirect(301, `http://localhost:7001/a/orders/${orderId}`);
}
