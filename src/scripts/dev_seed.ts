import { UserRole } from "../api/user";
import { sequelize } from "../server/sequelize";
import { UserDao } from "../server/user/dao";

const developmentUsers = [
  "user1",
  "user2",
  "user3",
  "user4",
  "user5",
  "user6",
  "user7",
  "user8",
];
const developmentPassword = "password";

async function seedDevelopmentUsers(): Promise<void> {
  if (process.env.NODE_ENV !== "development") {
    throw new Error("Refusing to seed users unless NODE_ENV=development");
  }

  const password = await UserDao.hashPassword(developmentPassword);
  for (const username of developmentUsers) {
    const [user, created] = await UserDao.findOrCreate({
      where: { username },
      defaults: {
        username,
        email: `${username}@example.com`,
        password,
        role: UserRole.enum.ADMIN,
        notificationPreferences: { turnNotifications: [], marketing: false },
        preferredColors: [],
        abandons: 0,
        karma: 75,
      },
    });
    process.stdout.write(
      `${created ? "Created" : "Found"} development user ${user.username}\n`,
    );
  }
}

seedDevelopmentUsers()
  .catch((error: unknown) => {
    process.stderr.write(
      `Failed to seed development users: ${String(error)}\n`,
    );
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
