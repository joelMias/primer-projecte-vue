<template>
    <IonHeader>
        <IonToolbar class="header">
            <IonButtons slot="start">
                <img src="../../assets/logoTaskFlow.png" alt="Logo" class="logo" />
            </IonButtons>

            <IonButtons slot="end" class="containerButtonsRegister">
                <img src="../../assets/usuari.png" alt="Menu" class="userLogo" />
                <IonButton fill="clear" class="buttonRegister">
                    Login / Sign Up
                </IonButton>
            </IonButtons>
        </IonToolbar>
    </IonHeader>
</template>

<script setup lang="ts">
import { IonButton } from '@ionic/vue';
</script>

<style scoped>
    .header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0% 50px;
        background-color: var(--header-color);
    }

    .logo {
        height: 85px;
    }

    .userLogo {
        height: 40px;
    }

    .containerButtonsRegister{
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .buttonRegister {
        --background: transparent;
        --color: white;
        --border-radius: 5px;
        border: 1px solid white;
        border-radius: 10px;
    }
</style>