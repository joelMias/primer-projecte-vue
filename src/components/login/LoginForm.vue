<template>
  <div class="contenidorGeneral">
    <div class="formContainer">
      <h1>Uneixte a TaskFlow</h1>

      <div class="seccioForm">
        <h2>Iniciar Sessió</h2>
        <form @submit.prevent="handleLogin">
          <ion-input v-model="email" type="email" placeholder="Correu Electrónic" class="inputForm"></ion-input>

          <ion-input v-model="password" type="password" placeholder="Contrassenya" class="inputForm"></ion-input>

          <a href="#" class="linkAuxiliar">Has ovlidat la contrassenya?</a>

          <ion-button expand="block" type="submit" :disabled="loading">
            <span v-if="!loading">Entrar</span>
            <ion-spinner v-else name="crescent" /> <!-- loader per fer la carga -->
          </ion-button>
        </form>
      </div>

      <div class="separador">
        <div class="linia"></div>
        <span class="cercle">O</span>
        <div class="linia"></div>
      </div>

      <div class="seccioForm">
        <h2>Registrar-se</h2>
        <form @submit.prevent="handleRegister">
          <ion-input v-model="fullName" type="text" placeholder="Nom Complert" class="inputForm"></ion-input>

          <ion-input v-model="registerEmail" type="email" placeholder="Correu Electrónic" class="inputForm"></ion-input>

          <ion-input v-model="registerPassword" type="password" placeholder="Contrassenya"
            class="inputForm"></ion-input>

          <ion-button expand="block" type="submit" class="submitButton secondary">
            Crear Compte
          </ion-button>
        </form>
      </div>

      <p class="peuPagina">
        Ja tens compte? <a href="#">Inicia Sessió</a>
      </p>
    </div>
  </div>
</template>


<script setup lang="ts">
import { IonInput, IonButton, IonSpinner } from '@ionic/vue';
import { ref } from 'vue';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, collection, setDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { useRouter } from 'vue-router';

const router = useRouter();

const email = ref('');
const password = ref('');
const fullName = ref('');
const registerEmail = ref('');
const registerPassword = ref('');
const loading = ref(false);

const handleRegister = async () => {
  if (!fullName.value || !registerEmail.value || !registerPassword.value) {
    console.log("Omple tots els camps!");
    return;
  }

  try {
    const auth = getAuth();
    // Crear un usuari
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      registerEmail.value,
      registerPassword.value
    );

    const user = userCredential.user;
    console.log("Usuari creat en Auth:", user.uid);

    //Guardar dades extra a Firestore
    await setDoc(doc(db, "usuaris", user.uid), {
      uid: user.uid,
      nombre: fullName.value,
      email: registerEmail.value
    });

    alert("Usuari registrat correctament!");
  } catch (error: any) {
    console.error("Error registrant usuari:", error.message);
    alert(error.message);
  }
};

const handleLogin = async () => {
  //si hi han camps incomplerts:
  if (!email.value || !password.value) {
    console.log("Omple tots els camps!");
    return;
  }

  loading.value = true; //activem que esta carregant la petició

  try {
    const auth = getAuth();

    //intentem fer login amb firebase auth
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    );

    const user = userCredential.user;
    console.log("Login correcte! UID:", user.uid);

    //aqui intentem de llegir les dades adicionals (nom d'usuari...)
    try {
      const docRef = doc(db, "usuaris", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        // Dades adicionals trobades
        const dadesUsuari = docSnap.data();
        console.log("Benvingut/da", dadesUsuari.nombre);

        // Guardem dades al localStorage per usar-les al Dashboard
        localStorage.setItem("usuariActual", JSON.stringify(dadesUsuari));
      } else {
        // No hi han documents adicionals Firestore per aquest UID
        console.log("No s'han trobat dades addicionals de l'usuari.");
      }
    } catch (firestoreError: any) {
      // Si Firestore falla (offline, regles de seguretat, permisos...)
      console.warn("No s'han pogut carregar dades addicionals:", firestoreError.message);
      // Aqui no mostrare cap alerta, ja que el auth a funcionat
    }

  } catch (authError: any) {
    //Si Auth falla (usuari no existeix o contrassenya incorrecte)
    console.error("Error login:", authError.message);
    alert("Email o contrassenya incorrectes");
  } finally {
    //Al final de tot sempre desactivem el loader
    loading.value = false;
  }

  //redirigim al usuari a la ruta especificada al index.ts
  router.push('/dashboard');
};
</script>


<style scoped>
.contenidorGeneral {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  background-color: #f8f9fa;
  padding: 20px;
}

.formContainer {
  max-width: 400px;
  width: 100%;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e1e8ed;
  text-align: center;
}

h1 {
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 25px;
  color: #1a1a1b;
}

h2 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 15px;
  color: #1a1a1b;
}

.seccioForm {
  width: 100%;
}

.inputForm {
  display: flex;
  text-align: start;
  --background: transparent;
  border: 1px solid black;
  border-radius: 10px;
  --padding-start: 10px;
  --color: var(--color-text, #1a1a1b);
  font-size: 13px;
  margin-bottom: 13px;
}

.linkAuxiliar {
  display: block;
  text-align: right;
  font-size: 12px;
  color: #5d87d6;
  text-decoration: none;
  margin-top: 10px;
  margin-bottom: 15px;
}

.submitButton {
  --background: #5d87d6;
  --border-radius: 6px;
  --box-shadow: none;
  height: 40px;
  font-weight: 600;
  text-transform: none;
  margin-top: 5px;
}

.separador {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 25px 0;
}

.linia {
  flex: 1;
  height: 1px;
  background-color: #e1e8ed;
}

.cercle {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 800;
  margin: 0 10px;
  color: var(--color-text);
}

.peuPagina {
  font-size: 13px;
  margin-top: 20px;
  color: #444;
}

.peuPagina a {
  color: #5d87d6;
  text-decoration: none;
  font-weight: 600;
}
</style>