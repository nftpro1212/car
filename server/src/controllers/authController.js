const prisma = require('../db/prismaClient');

/**
 * Expect body: { tgId: number, username: string, referralCode?: 'ref_<id>' }
 * If referralCode present, create Referral entry (referrer -> referred placeholder)
 */
async function handleTelegramLogin(req, res) {
  const { tgId, username, referralCode } = req.body;
  if (!tgId) return res.status(400).json({ error: 'tgId required' });

  // create or find user
  let user = await prisma.user.findUnique({ where: { tgId: BigInt(tgId) } });
  if (!user) {
    user = await prisma.user.create({
      data: { tgId: BigInt(tgId), username: username || null }
    });
  } else {
    // update username if provided
    if (username && user.username !== username) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { username }
      });
    }
  }

  // If referralCode like ref_123, parse id and create referral record
  if (referralCode && referralCode.startsWith('ref_')) {
    const refId = parseInt(referralCode.split('_')[1], 10);
    if (!isNaN(refId) && refId !== user.id) {
      // create referral record with referredId set to this user
      await prisma.referral.create({
        data: { referrerId: refId, referredId: user.id }
      });
    }
  }

  res.json({ ok: true, user });
}

module.exports = { handleTelegramLogin };
