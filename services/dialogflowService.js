import { Dialogflow_V2 } from 'react-native-dialogflow';
import credentials from '../dialogflow-credentials.json'; // Asegúrate que la ruta sea correcta

export const initDialogflow = () => {
  Dialogflow_V2.setConfiguration(
    credentials.client_email,
    credentials.private_key,
    Dialogflow_V2.LANG_SPANISH,
    credentials.project_id
  );
};

export const enviarMensajeDialogflow = (mensaje) => {
  return new Promise((resolve) => {
    if (!mensaje?.trim()) {
      resolve("Mensaje vacío");
      return;
    }

    Dialogflow_V2.requestQuery(
      mensaje,
      (result) => {
        console.log("Respuesta completa de Dialogflow:", JSON.stringify(result, null, 2)); // 👈 Depuración
        const respuesta = result?.queryResult?.fulfillmentText || 'No entendí tu mensaje.';
        resolve(respuesta);
      },
      (error) => {
        console.error("Error en Dialogflow:", error);
        resolve("Lo siento, no puedo responder en este momento (offline)");
      }
    );
  });
};
