import Link from "next/link";
import { redirect } from "next/navigation";
import { createUserWithPassword } from "@/lib/auth";

async function registerAction(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const name = String(formData.get("name") || "").trim() || null;

  if (!email || !password) {
    redirect(`/register?error=${encodeURIComponent("邮箱和密码为必填项")}`);
  }

  try {
    await createUserWithPassword({ email, password, name });
  } catch (e) {
    // Handle unique email constraint
    const err = e as { code?: string } | unknown;
    const msg =
      typeof err === "object" &&
      err &&
      (err as { code?: string }).code === "P2002"
        ? "该邮箱已被注册"
        : "注册失败，请稍后重试";
    redirect(`/register?error=${encodeURIComponent(msg)}`);
  }

  redirect(`/login?msg=${encodeURIComponent("注册成功，请登录")}`);
}

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; msg?: string }>;
}) {
  const { error, msg } = await searchParams;
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-semibold mb-4">注册</h1>
      <form action={registerAction} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="name" className="block text-sm">
            昵称（可选）
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="w-full rounded border px-3 py-2"
          />
        </div>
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
          注册
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {msg && <p className="mt-3 text-sm text-green-600">{msg}</p>}
      <p className="mt-4 text-sm">
        已有账号？
        <Link className="underline" href="/login">
          去登录
        </Link>
      </p>
    </main>
  );
}
