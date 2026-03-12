<template>
    <IonPage>
        <AppHeader />
        <IonContent class="contenidorGeneral">
            <ion-toast message="Hello World!" :duration="3000"></ion-toast>

            <div class="contenidorBenvinguda">
                <h1>Benvingut, {{ usuari?.nombre || 'usuari' }}!</h1>
                <h2>Organitza les teves tasques</h2>
            </div>

            <div class="conteniorStats">
                <div class="stat">
                    <h3>{{ tasquesPendents }}</h3>
                    <p>Tasques Pendents</p>
                </div>

                <div class="stat">
                    <h3>{{ tasquesCompletades }}</h3>
                    <p>Tasques Completades</p>
                </div>

                <div class="stat">
                    <h3>{{ tasquesUrgents }}</h3>
                    <p>Tasques Urgents</p>
                </div>
            </div>

            <div class="contenidorTasques">
                <h3>Les meves tasques</h3>
                <div class="conteniorAfegir">
                    <IonInput v-model="descTasca" type="text" placeholder="Afegeix nova tasca" class="inputForm"
                        fill="outline">
                        Entra una nova tasca...
                    </IonInput>

                    <IonSelect v-model="prioritatTasca" type="select" placeholder="Afegeix nova tasca" class="inputForm"
                        fill="outline">

                        <IonSelectOption value="Urgent">Urgent</IonSelectOption>
                        <IonSelectOption value="Alta">Alta</IonSelectOption>
                        <IonSelectOption value="Mitja">Mitja</IonSelectOption>
                        <IonSelectOption value="Baixa">Baixa</IonSelectOption>

                    </IonSelect>
                    <IonButton expand="block" type="submit" @click="afegirTasca" class="submitButton secondary">
                        &#43;
                    </IonButton>
                </div>

                <div class="contenidorTasquesPendents">
                    <h4>Tasques Pendents</h4>
                    <div class="tasques">
                        <Tasca v-for="t in tasquesFiltradesOrdenades" :key="t.id" :tasca="t" @eliminar="eliminarTasca"
                            @completada="completarTasca" />
                    </div>
                </div>
            </div>
        </IonContent>
    </IonPage>
</template>

<script setup lang="ts">
import Tasca from '../../components/tasca/Tasca.vue';

import {
    IonPage,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonToast,
    toastController
} from '@ionic/vue';

import AppHeader from '../../components/header/AppHeader.vue';
import { ref, onMounted, computed } from 'vue';
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore'
import type { TascaItem } from '../../components/tasca/Tasca.vue';

const db = getFirestore()

//Variables
const descTasca = ref('');
const prioritatTasca = ref('');
const tasques = ref<TascaItem[]>([]);
const usuari = ref<any>(null);

//ens servira per poder ordenar de més a menys urgents
const ordrePrioritats = {
    urgent: 4,
    alta: 3,
    mitja: 2,
    baixa: 1
};

const tasquesFiltradesOrdenades = computed(() => {
    return [...tasques.value].sort((a, b) => {
        // Primer ordenem de manera de que les tasques pendents apareguin abans que les completades
        if (a.estat !== b.estat) {
            return a.estat === 'pendent' ? 1 : -1; //si a es pendent, va abans que b, sino va despues que b
        }

        //llavors, filtrem per prioritat
        const prioritatA = ordrePrioritats[(a.prioritat || '').toLowerCase() as keyof typeof ordrePrioritats] || 0; //prioritat de la tasca a
        const prioritatB = ordrePrioritats[(b.prioritat || '').toLowerCase() as keyof typeof ordrePrioritats] || 0; //prioritat de la tasca b

        return prioritatB - prioritatA; // si b es més urgent que a, b va abans que a, sino a va abans que b
    });
});

const mostrarToast = async (mensaje: string, duracion = 1500) => {
  const toast = await toastController.create({
    message: mensaje,
    duration: duracion,
    position: 'top', // es pot posat top middlo o bottom
    cssClass: 'toast-blanc'
  });
  await toast.present();
};

// Càlcul de tasques pendents
const tasquesPendents = computed(() =>
    tasques.value.filter(t => t.estat === 'pendent').length
);

// Càlcul de tasques completades
const tasquesCompletades = computed(() =>
    tasques.value.filter(t => t.estat === 'completada').length
);

// Càlcul de tasques urgents
const tasquesUrgents = computed(() =>
    tasques.value.filter(t => t.prioritat.toLowerCase() === 'urgent').length
);

//Carreguem les tasques de Firestore
const carregarTasques = async () => {
    const querySnapshot = await getDocs(collection(db, 'tasques')) //aqui obtenim totes les tasques de la col·lecció 'tasques' de Firestore
    tasques.value = querySnapshot.docs.map(doc => { //aqui convertim cada document obtingut de Firestore a un objecte TascaItem que podem utilitzar a la nostra aplicació
    const data = doc.data(); //aqui obtenim les dades del document com un objecte
    return { //ara, retornarem un objecte que compleixi la interfície TascaItem, porporcionant valors per a cada camp, fins i tot si alguna dada està faltant a Firestore
        id: doc.id,
        descripcio: data.descripcio || '',
        prioritat: data.prioritat || 'Baixa',
        estat: data.estat || 'pendent'
    } as TascaItem;
});
}

//Funcio per afegir tasca nova (aquesta funcio encara no afegeix res a Firestore, nomes neteja els camps)
const afegirTasca = async () => {
    if (!descTasca.value || !prioritatTasca.value) {
        console.log("Omple tots els camps de la tasca!");
        return;
    }

    try {
        //Crear un nou document a la col·lecció 'tasques' amb les dades de la nova tasca
        const docRef = await addDoc(collection(db, 'tasques'), {
            descripcio: descTasca.value,
            prioritat: prioritatTasca.value,
            estat: 'pendent'
        });

        //Actualitzar la llista de tasques després d'afegir la nova
        tasques.value.push({
            id: docRef.id,
            descripcio: descTasca.value,
            prioritat: prioritatTasca.value,
            estat: 'pendent'
        });

        mostrarToast('Tasca afegida correctament!');

    } catch (error) {
        console.error("Error afegint tasca:", error);
    }

    descTasca.value = '';
    prioritatTasca.value = '';

    console.log("Tasca afegida correctament!");
};

//Funcio per eliminar tasca de la llista local (array tasques)
const eliminarTasca = (id: string) => {
    tasques.value = tasques.value.filter(t => t.id !== id);
    mostrarToast('Tasca eliminada correctament!');
};

//Funcio per marcar la tasca com a completada
const completarTasca = (id: string) => {
    // Aqui busquem la tasca per id i actualitzem el seu estat a 'completada'
    const tasca = tasques.value.find(t => t.id === id);
    if (tasca) {
        tasca.estat = 'completada';
    }

    mostrarToast('Tasca completada!');
};

//Funcio per llegir les dades de l'usuari guardades al localStorage i carregar les tasques
onMounted(() => {
    // Llegim les dades del localStorage
    const dadesGuardades = localStorage.getItem("usuariActual");

    if (dadesGuardades) {
        // Convertim el string JSON a objecte
        usuari.value = JSON.parse(dadesGuardades);
    } else {
        console.log("No hi ha dades d'usuari al localStorage.");
    }

    carregarTasques();
});
</script>

<style scoped>
.contenidorBenvinguda {
    text-align: center;
    width: 100%;
}

h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
}

h2 {
    font-size: 1.5rem;
    color: var(--background-card-color);
}

.conteniorStats {
    margin: 20px 0;
    display: flex;
    justify-content: space-around;
}

.stat {
    background: var(--background-color);
    padding: 20px;
    border-radius: 8px;
    text-align: center;
    width: 30%;
}

.stat h3 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.stat p {
    font-size: 1rem;
    color: var(--background-card-color);
}

.contenidorTasques {
    margin-top: 30px;
}

.conteniorAfegir {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
}

.inputForm {
    display: flex;
    width: 50%;
    text-align: start;
    align-items: center;
    padding: 10px;
    border-radius: 4px;
}

.submitButton {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    font-size: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.contenidorTasquesPendents {
    background: var(--background-color);
    padding: 20px;
    border-radius: 8px;
}

.tasques {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 25px;
}
</style>