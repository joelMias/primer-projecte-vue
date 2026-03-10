<template>
  <div class="contenidorGeneral">
    <div class="formContainer">
      <h1>Uneixte a TaskFlow</h1>
      <h2>Iniciar Sessió</h2>
      <form class="form">
        <ion-input type="email" placeholder="Correu electrònic" class="inputForm"></ion-input>
        <ion-input type="password" placeholder="Contrassenya" class="inputForm"></ion-input>
        <ion-button expand="block" type="submit">Enviar</ion-button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonInput, IonButton } from '@ionic/vue';
</script>

<style scoped>
.contenidorGeneral {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100%;
}

.formContainer {
    background-color: var(--background-color);
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    padding: 40px;
    max-width: 450px;
    width: 90%;
    margin: 50px auto;
    border: 1px solid #e1e8ed;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 20px;
}

.form{
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 20px;
}

h2 {
    text-align: center;
    margin-bottom: 20px;
}

.inputForm{
    border-radius: 10px;
    border: 1px solid var(--text-color);
    width: 100%;
    --padding-start: 10px;
    --height: 20px;
}

</style>