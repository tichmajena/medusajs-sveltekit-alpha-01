import { PUBLIC_BASE_URL } from '$env/static/public';

export const getBaseURL = () => {
	return PUBLIC_BASE_URL || 'https://localhost:8000';
};
