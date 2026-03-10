<template>
  <IonPage>
    <AppHeader />
    <IonContent>
      <LoginForm />
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import AppHeader from '../../components/header/AppHeader.vue';
import LoginForm from '../../components/login/LoginForm.vue';

</script>