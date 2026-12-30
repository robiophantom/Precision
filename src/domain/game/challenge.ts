import { prisma } from "@/lib/db/prisma";

export async function getTodayPublishedChallenge() {
  // Use IST (UTC+5:30) to determine "today"
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + istOffset);
  istDate.setUTCHours(0, 0, 0, 0);

  let challenge = await prisma.dailyChallenge.findFirst({
    where: {
      challengeDate: istDate,
    },
    include: {
      rounds: {
        orderBy: { roundNumber: "asc" },
      },
    },
  });

  // JIT Generation: If no challenge exists for today, create one automatically
  if (!challenge) {
    try {
      const numRounds = Math.floor(Math.random() * 5) + 1; // 1 to 5 rounds
      challenge = await prisma.dailyChallenge.create({
        data: {
          challengeDate: istDate,
          status: "PUBLISHED",
          publishedAt: new Date(),
          rounds: {
            create: Array.from({ length: numRounds }, (_, i) => ({
              roundNumber: i + 1,
              targetMs: Math.floor(Math.random() * 5000) + 1, // 1ms to 5000ms
            })),
          },
        },
        include: {
          rounds: {
            orderBy: { roundNumber: "asc" },
          },
        },
      });
    } catch (e) {
      // Handle race conditions where two users hit this at the exact same time
      challenge = await prisma.dailyChallenge.findFirst({
        where: { challengeDate: istDate },
        include: { rounds: { orderBy: { roundNumber: "asc" } } },
      });
    }
  }

  return challenge;
}

export async function generateRandomPracticeRounds() {
  const rounds = [];
  for (let i = 1; i <= 5; i++) {
    // Generate targets between 0.5s and 5.0s
    const targetMs = Math.floor(Math.random() * 4500) + 500;
    rounds.push({ roundNumber: i, targetMs });
  }
  return rounds;
}
