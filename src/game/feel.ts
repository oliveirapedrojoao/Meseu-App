// Som e vibração das sessões. Os sons são gerados no momento (sem ficheiros).
import { NATIVE_APP } from "../lib/mode";

type Cue = "certo" | "errado" | "fim" | "toque";
const NOTES: Record<Cue, [freq: number, at: number, len: number][]> = {
  certo: [[660, 0, 0.09], [880, 0.09, 0.16]],
  errado: [[220, 0, 0.12], [175, 0.12, 0.2]],
  fim: [[523, 0, 0.12], [659, 0.12, 0.12], [784, 0.24, 0.12], [1047, 0.36, 0.32]],
  toque: [[520, 0, 0.03]],
};
let ctx: AudioContext | null = null;

function play(cue: Cue) {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    for (const [f, at, len] of NOTES[cue]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + at;
      osc.type = cue === "errado" ? "triangle" : "square";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(cue === "errado" ? 0.12 : 0.05, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + len + 0.02);
    }
  } catch {
    /* sem áudio disponível */
  }
}

async function buzz(cue: Cue) {
  try {
    if (NATIVE_APP) {
      const { Haptics, ImpactStyle, NotificationType } = await import("@capacitor/haptics");
      if (cue === "toque") await Haptics.impact({ style: ImpactStyle.Light });
      else await Haptics.notification({ type: cue === "errado" ? NotificationType.Error : NotificationType.Success });
    } else navigator.vibrate?.(cue === "errado" ? [40, 40, 40] : cue === "toque" ? 8 : 25);
  } catch {
    /* sem vibração disponível */
  }
}

export function feel(cue: Cue, prefs: { sound: boolean; haptics: boolean }) {
  if (prefs.sound) play(cue);
  if (prefs.haptics) void buzz(cue);
}
