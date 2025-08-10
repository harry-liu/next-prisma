import { signIn } from "@/auth";
import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

async function loginAction(formData: FormData) {
  "use server";
  await signIn("credentials", formData);
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error: initialError } = await searchParams;
  const session = await auth();

  if (session) {
    redirect("/");
  }
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-semibold mb-4">登录</h1>
      <form action={loginAction} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="email" className="block text-sm">
            邮箱
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="password" className="block text-sm">
            密码
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded bg-black text-white py-2"
        >
          登录
        </button>
      </form>
      {initialError && (
        <p className="mt-3 text-sm text-red-600">{initialError}</p>
      )}
      <p className="mt-4 text-sm">
        还没有账号？
        <Link className="underline" href="/register">
          去注册
        </Link>
      </p>
    </main>
  );
}
