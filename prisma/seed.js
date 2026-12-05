const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || "snapsee@snapsee.snapseeh.site")
    .trim()
    .toLowerCase();
  const password =
    process.env.ADMIN_INITIAL_PASSWORD || process.env.ADMIN_PASSWORD;

  if (!email || !password || password.length < 12) {
    throw new Error(
      "Set ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD (minimum 12 characters) before provisioning."
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const now = new Date();

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      name: "Snapsee Superadmin",
      passwordHash,
      role: "SUPERADMIN",
      failedLoginAttempts: 0,
      lockedUntil: null,
      passwordChangedAt: now,
    },
    create: {
      name: "Snapsee Superadmin",
      email,
      passwordHash,
      role: "SUPERADMIN",
      passwordChangedAt: now,
    },
  });

  // Prevent duplicate SUPERADMIN accounts while preserving all records
  await prisma.user.updateMany({
    where: {
      role: "SUPERADMIN",
      NOT: { id: admin.id },
    },
    data: { role: "ADMIN" },
  });

  // Invalidate any prior sessions for the provisioned SUPERADMIN
  await prisma.adminSession.updateMany({
    where: { userId: admin.id, revokedAt: null },
    data: { revokedAt: now },
  });

  console.log("SUPERADMIN account provisioned:", admin.email, "role:", admin.role);
}

main()
  .catch((error) => {
    console.error("Admin provisioning failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
