import { prisma } from "@/prisma/prisma";
import bcrypt from "bcryptjs";

// Fetch and verify a user by email and plaintext password
// Returns a lean user object without sensitive fields on success, otherwise null.
export async function getUserFromDb(email: string, password: string) {
  if (!email || !password) return null;

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      passwordHash: true,
    },
  });

  if (!user || !user.passwordHash) return null;

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;

  // Omit passwordHash from returned object
  // Return only non-sensitive fields
  return {
    id: user.id,
    name: user.name ?? null,
    email: user.email ?? null,
    image: user.image ?? null,
  };
}

// Utility to create a new user with hashed password (optional helper for seeding/tests)
export async function createUserWithPassword(params: {
  name?: string | null;
  email: string;
  password: string;
  image?: string | null;
}) {
  const { email, password, name, image } = params;
  const passwordHash = await bcrypt.hash(password, 12);
  return prisma.user.create({
    data: {
      email,
      name: name ?? null,
      image: image ?? null,
      passwordHash,
    },
    select: { id: true, name: true, email: true, image: true },
  });
}
