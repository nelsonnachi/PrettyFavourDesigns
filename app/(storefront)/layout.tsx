import { StorefrontHeader } from "@/components/(storefront)/header";
import { StorefrontFooter } from "@/components/(storefront)/footer";
import { getOptionalUser } from "@/lib/APIs/auth";

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getOptionalUser();

  return (
    <div className="min-h-screen bg-background">
      <StorefrontHeader user={user} />

      <main>{children}</main>

      <StorefrontFooter />
    </div>
  );
}