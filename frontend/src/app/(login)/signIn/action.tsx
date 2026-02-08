import { mockUser } from "@/mockData/mockUser";
import { redirect } from "next/navigation";

export async function mockLogin(formData: FormData) {
	'use server'
	const login = formData.get('login');
	const password = formData.get('password');

	if (login === mockUser.login && password === mockUser.password)
		redirect('/gameMode')
}