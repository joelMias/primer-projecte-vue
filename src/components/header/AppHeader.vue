<template>
    <IonHeader>
        <IonToolbar class="header">
            <IonButtons slot="start">
                <img src="@/assets/logoTaskFlow.png" alt="Logo" class="logo" />
            </IonButtons>

            <IonButtons slot="end" class="containerButtonsRegister">
                <img src="@/assets/usuari.png" alt="Menu" class="userLogo" />
                <IonButton class="buttonRegister">
                    Login / Sign Up
                </IonButton>
                <IonButton class="buttonRegister" @click="tancarSessio">
                    Logout
                 </IonButton>
            </IonButtons>
        </IonToolbar>
    </IonHeader>
</template>

<script setup lang="ts">

import { 
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton
} from '@ionic/vue';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter();

const usuari = ref(JSON.parse(localStorage.getItem('usuariActual') || 'null'));
const logeado = computed(() => !!usuari.value);


const tancarSessio = () => {
  localStorage.removeItem('usuariActual');
  usuari.value = null;
  router.push('/login');
};

</script>

<style scoped>
    ion-toolbar {
    --padding-start: 10px;
    --padding-end: 10px;
    --min-height: 60px;
}

    .header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 20px;
        --background: var(--header-color);
        height: 60px;
    }

    .logo {
        height: 50px;
    }

    .userLogo {
        height: 30px;
    }

    .containerButtonsRegister{
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .buttonRegister {
        --background: transparent;
        --color: white;
        border-radius: 5px;
        --padding: 0;
        font-size: 12px;
        height: 30px;
        border: 1px solid white;
    }
</style>