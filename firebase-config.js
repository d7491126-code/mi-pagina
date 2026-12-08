/* Configuración de Firebase.
   La apiKey web identifica el proyecto; la seguridad real depende de Firestore Rules.
*/
(function () {
  'use strict';
  const firebaseConfig = {
    apiKey: "AIzaSyCdJvPkBH9WXJB3g8T5HNwzBEKbzHXxeoM",
    authDomain: "produccionpruebafinal.firebaseapp.com",
    projectId: "produccionpruebafinal",
    storageBucket: "produccionpruebafinal.firebasestorage.app",
    messagingSenderId: "149368122064",
    appId: "1:149368122064:web:816e271ddeb7583cbb0cd5"
  };

  window.firebaseReady = function () {
    return !!(window.firebaseDb && typeof window.firebaseDb.collection === 'function');
  };
  window.firebaseDb = null;
  window.firebaseConfigProjectId = firebaseConfig.projectId;

  try {
    if (!window.firebase || typeof window.firebase.initializeApp !== 'function') {
      throw new Error('No se cargó Firebase App SDK. Revisa la conexión a internet y el SDK compat.');
    }
    let app = window.firebase.apps && window.firebase.apps.length
      ? window.firebase.apps[0]
      : window.firebase.initializeApp(firebaseConfig);

    if (app.options && app.options.projectId !== firebaseConfig.projectId) {
      throw new Error('Ya existe una app Firebase conectada a otro proyecto (' + app.options.projectId + ').');
    }

    window.firebaseDb = window.firebase.firestore(app);
    if (!window.firebaseReady()) throw new Error('Firestore no pudo inicializarse.');
    window.firebaseInitError = null;
  } catch (error) {
    window.firebaseInitError = error;
    console.error('[Firebase] No se pudo inicializar:', error);
    window.firebaseDb = null;
  }
})();