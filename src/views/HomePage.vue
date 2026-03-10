<template>
  <IonPage>
    <AppHeader />
    <LoginForm />
  </IonPage>
</template>

<script setup lang="ts">
import { IonPage } from '@ionic/vue';
import AppHeader from '../components/header/AppHeader.vue';
import LoginForm from '../components/login/LoginForm.vue';

</script>