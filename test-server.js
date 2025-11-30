// test-server.js (amélioré)
const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function test() {
  console.log('🔍 Démarrage des tests...');

  try {
    // Test de santé
    console.log('\n🧪 Test du endpoint /health...');
    const health = await axios.get('http://localhost:5000/health');
    console.log('✅ Serveur OK:', health.data.status);

    // Test d'inscription
    console.log('\n🧪 Test /registerNewUser...');
    const deviceId = 'auto-test-' + Date.now();
    const soldToken = 'TEST1234'; // ← à adapter selon votre token

    const regRes = await axios.post(`${API_BASE}/registerNewUser`, {
      deviceId,
      soldToken
    }, { timeout: 10000 });

    console.log('✅ /registerNewUser →', regRes.status, regRes.data.status);
    const { accessToken } = regRes.data;

    if (!accessToken) {
      throw new Error('Aucun accessToken dans la réponse');
    }

    // Test de mise à jour
    console.log('\n🧪 Test /registerUserInfo...');
    const updateRes = await axios.post(
      `${API_BASE}/registerUserInfo`,
      {
        firstName: 'Test',
        lastName: 'User',
        branch: 'Science'
      },
      {
        headers: { Authorization: `Bearer ${accessToken}` }
      }
    );

    console.log('✅ /registerUserInfo →', updateRes.status);
    console.log('📄 User:', updateRes.data.firstName, updateRes.data.branch);

    console.log('\n🎉 Tous les tests réussis !');

  } catch (err) {
    console.error('\n❌ ÉCHEC DU TEST');
    
    if (err.code === 'ECONNREFUSED') {
      console.error('→ Le serveur ne répond pas. Vérifiez qu’il tourne sur le bon port.');
    } else if (err.response) {
      console.error(`→ Code HTTP: ${err.response.status}`);
      console.error(`→ Réponse:`, err.response.data);
      console.error(`→ Headers:`, err.response.headers);
    } else if (err.request) {
      console.error('→ Aucune réponse du serveur (timeout ? firewall ?)');
    } else {
      console.error('→ Erreur:', err.message);
    }
    
    process.exit(1);
  }
}

test();