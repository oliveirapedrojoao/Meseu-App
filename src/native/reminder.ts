// Lembrete diário opcional: uma notificação local, agendada no próprio telemóvel (sem servidor).
import { LocalNotifications } from "@capacitor/local-notifications";

const ID = 1;

/** Agenda (ou cancela, com null) o lembrete. Devolve false se a pessoa não autorizou notificações. */
export async function setReminder(hour: number | null): Promise<boolean> {
  await LocalNotifications.cancel({ notifications: [{ id: ID }] });
  if (hour === null) return true;
  const { display } = await LocalNotifications.requestPermissions();
  if (display !== "granted") return false;
  await LocalNotifications.schedule({
    notifications: [
      {
        id: ID,
        title: "Cinco minutos de código?",
        body: "Uma lição curta chega para manteres a tua série.",
        schedule: { on: { hour, minute: 0 } },
        // Hora aproximada: evita pedir a permissão de alarmes exatos do Android.
        isExactNotification: false,
      },
    ],
  });
  return true;
}
