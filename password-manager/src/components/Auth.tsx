import React, { useState } from 'react';
import { useAppStore } from '../store/app';
import { ShieldCheck, LockKeyhole } from 'lucide-react';

export default function Auth() {
  const { setAuthenticated } = useAppStore();
  const [isRegistering, setIsRegistering] = useState(false);
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length > 0) {
      setAuthenticated(true);
    }
  };

  return (
    <div className="flex min-h-full items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-card p-10 text-card-foreground shadow-xl border border-border/50">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <ShieldCheck className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {isRegistering ? 'Create Master Key' : 'Welcome Back'}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {isRegistering
                ? 'Choose a strong master password to encrypt your vault.'
                : 'Enter your master password to unlock your vault.'}
            </p>
          </div>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <LockKeyhole className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
              </div>
              <input
                id="master-password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full rounded-lg border-0 py-3 pl-10 text-foreground shadow-sm ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-background"
                placeholder="Master Password"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-lg bg-primary px-3 py-3 text-sm font-semibold leading-6 text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all active:scale-[0.98]"
            >
              {isRegistering ? 'Initialize Vault' : 'Unlock Vault'}
            </button>
          </div>
        </form>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            {isRegistering
              ? 'Already have a vault? Log in'
              : 'New here? Create a vault'}
          </button>
        </div>
      </div>
    </div>
  );
}
