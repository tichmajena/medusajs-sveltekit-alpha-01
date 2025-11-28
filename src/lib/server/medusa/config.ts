import { dev } from '$app/environment';
import { PUBLIC_MEDUSA_BACKEND_URL, PUBLIC_MEDUSA_PUBLISHABLE_KEY } from '$env/static/public';
import Medusa from '@medusajs/js-sdk';

// Defaults to standard port for Medusa server
let MEDUSA_BACKEND_URL = 'http://localhost:9000';

if (PUBLIC_MEDUSA_BACKEND_URL) {
	MEDUSA_BACKEND_URL = PUBLIC_MEDUSA_BACKEND_URL;
}

export const sdk = new Medusa({
	baseUrl: MEDUSA_BACKEND_URL,
	debug: dev,
	publishableKey: PUBLIC_MEDUSA_PUBLISHABLE_KEY
});
