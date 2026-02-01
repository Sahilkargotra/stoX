import { auth } from "@/lib/better-auth/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";

const layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) {
    redirect("/");
  }
  return (
    <main className="auth-layout">
      <section className="auth-left-section scrollbar-hide-default">
        <Link href="/">
          <h1 className="logo">Stox</h1>
        </Link>

        <div className="pb-6 lg:pb-8 flex-1">{children}</div>
      </section>
      <section className="auth-right-section">
        <div className="z-10 relative lg:mt-4 lg:mb-16">
          <blockquote className="auth-blockquote">
            "The stock market is filled with individuals who know the price of
            everything, but the value of nothing."
          </blockquote>
          <div className="flex items-center justify-between">
            <cite>
              <span className="auth-testimonial-author">- Sahil Kargotra</span>
            </cite>
          </div>
          <div>
            {[1, 2, 3, 4, 5].map((star) => {
              return (
                <span key={star} className="text-yellow-500">
                  ★
                </span>
              );
            })}
          </div>
        </div>
        <div className="flex-1 relative"></div>
      </section>
    </main>
  );
};

export default layout;
