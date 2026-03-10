<template>
    <IonPage>
        <AppHeader />
        <IonContent>
            <div class="contenidorBenvinguda">
                <h1>Benvingut, Joel Mias!</h1>
                <h2>Organitza les teves tasques</h2>
            </div>

            <div class="conteniorStats">

            </div>

            <div class="contenidorTasques">
                <h3>Les meves tasques</h3>
                <div class="conteniorAfegir">
                    <IonInput
                        v-model="descTasca"
                        type="text"
                        placeholder="Afegeix nova tasca"
                        class="inputForm">
                    </IonInput>

                    <IonSelect
                        v-model="descTasca"
                        type="select"
                        placeholder="Afegeix nova tasca"
                        class="inputForm">
                    </IonSelect>
                </div>
            </div>
        </IonContent>
    </IonPage>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/vue';;
import AppHeader from '../../components/header/AppHeader.vue';
import { ref } from 'vue';

const descTasca = ref('');
</script>