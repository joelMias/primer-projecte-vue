<template>
    <div class="tasca">
        <div class="contingut">
            <div class="infoTasca">
                <div class="prioritat">
                    {{ iconosPrioridad[tasca.prioritat.toLowerCase()] || '⚪' }}
                </div>

                <div>
                    <p class="descripcio">{{ tasca.descripcio }}</p>
                    <p class="estat" :class="tasca.estat">
                        {{ tasca.estat }}
                    </p>
                </div>
            </div>

            <div>
                <IonButton fill="clear" class="deleteButton" @click="eliminarTasca">
                    🗑️
                </IonButton>
                <IonButton fill="clear" @click="tascaCompletada">
                    &#10004;
                </IonButton>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IonButton } from '@ionic/vue';
import { deleteDoc, doc, getFirestore, updateDoc } from 'firebase/firestore';

const db = getFirestore();

export interface TascaItem {
  id: string;
  descripcio: string;
  prioritat: string;
  estat: 'pendent' | 'completada';
}

const props = defineProps<{ tasca: TascaItem }>();

const iconosPrioridad: Record<string, string> = {
  baixa: "🟢",
  mitja: "🟡",
  alta: "🟠",
  urgent: "🔴"
};

//Serveis per emetre l'event d'eliminar tasca al component pare (Dashboard)
const emit = defineEmits<{
  (e: 'eliminar', id: string): void
  (e: 'completada', id: string): void
}>();

// Función para borrar tarea
const eliminarTasca = async () => {
  if (!props.tasca.id) {
    console.warn('No se puede borrar la tasca: id indefinido.');
    return;
  }

  try {
    await deleteDoc(doc(db, 'tasques', props.tasca.id));
    emit('eliminar', props.tasca.id);
  } catch (error) {
    console.error('Error borrando la tasca:', error);
  }
};

// Función per marcar tasca como completada
const tascaCompletada = async () => {
  if (!props.tasca.id) return;
  try {
    const tascaRef = doc(db, 'tasques', props.tasca.id);
    await updateDoc(tascaRef, { estat: 'completada' });
    emit('completada', props.tasca.id);
  } catch (error) {
    console.error('Error marcando la tasca como completada:', error);
  }
};
</script>

<style scoped>
.tasca {
    background: var(--background-card-tasc);
    padding: 15px;
    border-radius: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.infoTasca{
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 15px;
}

.tasca p {
    margin: 0;
    font-size: 1rem;
}

.contingut {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.pendent {
    color: #d97706;
}

.completada {
    color: #16a34a;
}
</style>