// src/app/(auth)/auth/layout.tsx

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /*
   * Authentication redirects are handled in src/proxy.ts using the single
   * canonical cookie name: auth_token.
   *
   * Do not redirect from this layout. The previous version checked a different
   * cookie name ("auth-token"), which could disagree with the proxy and create
   * an endless / <-> /auth/login redirect loop.
   */
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-[#0a0a0a] dark:text-white">
      {children}
    </div>
  );
}
