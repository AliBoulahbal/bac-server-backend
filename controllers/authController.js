const User = require('../models/User');
const SoldToken = require('../models/SoldToken');
const Contract = require('../models/Contract');

/**
 * POST /registerNewUser
 * Registers a new user using a pre-sold activation token.
 * Creates: User → Contract → marks token as consumed.
 */
exports.registerNewUser = async (req, res) => {
  const { deviceId, soldToken } = req.body;

  // Validation des entrées (obligatoires)
  if (!deviceId || !soldToken) {
    return res.status(400).json({ status: 'INVALID SOLD TOKEN' });
  }

  try {
    // 1. Rechercher le token (case-insensitive)
    const tokenDoc = await SoldToken.findOne({ code: soldToken.toUpperCase() });
    if (!tokenDoc) {
      return res.status(400).json({ status: 'INVALID SOLD TOKEN' });
    }

    // 2. Vérifier expiration (doc: "contract associated has expired")
    if (new Date() > tokenDoc.expiresAt) {
      return res.status(400).json({ status: 'EXPIRED CONTRACT' });
    }

    // 3. Vérifier utilisation
    if (tokenDoc.used) {
      // → "ALREADY HAVE AN ACCOUNT" si même deviceId
      if (tokenDoc.usedByDeviceId === deviceId) {
        return res.status(400).json({ status: 'ALREADY HAVE AN ACCOUNT' });
      }
      // → "INVALID SOLD TOKEN" si autre deviceId
      return res.status(400).json({ status: 'INVALID SOLD TOKEN' });
    }

    // 4. Créer l'utilisateur
    const user = new User({ deviceId });
    await user.save();

    // 5. Créer le contrat (doc exige `branch` → depuis le token)
    const contract = new Contract({
      userId: user._id,
      branch: tokenDoc.branch,       // ✅ impératif pour éviter 500
      startsAt: new Date(),
      endsAt: tokenDoc.expiresAt      // ✅ cohérent avec le token
    });
    await contract.save();

    // 6. 🔒 Marquer le token comme consommé (atomiquement)
    const updatedToken = await SoldToken.findOneAndUpdate(
      { _id: tokenDoc._id, used: false }, // condition de sécurité
      {
        $set: {
          used: true,
          usedByDeviceId: deviceId,
          contractId: contract._id
        }
      },
      { new: true }
    );

    // ⚠️ Race condition : un autre appel a consommé le token entre-temps
    if (!updatedToken) {
      // Rollback : supprimer user & contract
      await User.findByIdAndDelete(user._id);
      await Contract.findByIdAndDelete(contract._id);
      return res.status(400).json({ status: 'INVALID SOLD TOKEN' });
    }

    // 7. ✅ Générer userInfo exactement comme spécifié :
    // "first name#last name#branch#1"
    const userInfo = `${user.firstName}#${user.lastName}#${user.branch}#1`;

    // 8. ✅ Réponse 200 OK conforme à la doc
    res.status(200).json({
      status: 'CREATED',
      userInfo
    });

  } catch (err) {
    console.error('❌ registerNewUser error:', err.message);
    res.status(500).json({ error: err.message });
  }
};

/**
 * POST /registerUserInfo
 * Updates the authenticated user's profile.
 */
exports.updateUserInfo = async (req, res) => {
  const { firstName, lastName, branch } = req.body;

  // Validation
  if (!firstName || !lastName || !branch) {
    return res.status(400).json({ msg: 'Missing required fields' });
  }

  try {
    // Trouver l'utilisateur par deviceId (middleware fournit req.deviceId)
    const user = await User.findOne({ deviceId: req.deviceId });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Mettre à jour
    user.firstName = firstName;
    user.lastName = lastName;
    user.branch = branch;
    await user.save();

    // ✅ Retourne EXACTEMENT la structure de la doc
    res.status(200).json({
      deviceId: user.deviceId,
      userId: user.userId,          // null par défaut
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,            // null
      otp: user.otp,                // null
      branch: user.branch,
      createdAt: user.createdAt
    });

  } catch (err) {
    console.error('❌ updateUserInfo error:', err.message);
    res.status(500).json({ error: err.message });
  }
};