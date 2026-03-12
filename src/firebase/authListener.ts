import { onAuthStateChanged, getAuth } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase";

// Aquesta funció inicia un "listener" que detecta si l'usuari està loguejat
export function iniciarListenerAutenticacio() {
  // Obtenim la instància de Firebase Auth
  const autenticacio = getAuth();

  // Aquesta funció s'executa cada vegada que canvia l'estat d'autenticació
  // (login, logout o quan es recarrega la pàgina)
  onAuthStateChanged(autenticacio, async (usuari) => {
    // Si existeix un usuari loguejat
    if (usuari) {
      // Creem una referència al document de Firestore amb el UID de l'usuari
      const referenciaUsuari = doc(db, "usuaris", usuari.uid);

      // Intentem obtenir les dades del document
      const documentUsuari = await getDoc(referenciaUsuari);

      // Comprovem si el document existeix
      if (documentUsuari.exists()) {
        // Guardem les dades del document
        const dadesUsuari = documentUsuari.data();

        console.log("Usuari carregat correctament:", dadesUsuari);
      }
    } else {
      console.log("No hi ha cap usuari autenticat");
    }
  });
}
