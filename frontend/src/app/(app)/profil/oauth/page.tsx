'use client'
import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function OAuthCallbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const token = searchParams.get('token');
        
        if (token) {
            localStorage.setItem('token', token);
            window.location.href = '/gameMode';
        } else {
            console.error('No token received from OAuth');
            router.push('/profil');
        }
    }, [searchParams, router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <p>Connexion en cours...</p>
        </div>
    );
}

export default function OAuthCallback() {
    return (
        <Suspense fallback={<p>Chargement...</p>}>
            <OAuthCallbackContent />
        </Suspense>
    );
}