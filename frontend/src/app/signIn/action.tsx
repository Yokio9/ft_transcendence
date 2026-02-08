export async function mockLogin(formData: FormData) {
	'use server'
	const login = formData.get('login');
	const password = formData.get('password');

	console.log(login, password);
}