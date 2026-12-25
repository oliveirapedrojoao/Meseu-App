import { createApp } from "./app.ts";
import { seedDemo } from "./seed.ts";
import { aiEnabled } from "./tutor.ts";

const port = Number(process.env.PORT ?? 3001);
seedDemo();
createApp().listen(port, () => {
  console.log(`HumanCode API a correr em http://localhost:${port}`);
  console.log(aiEnabled() ? "Tutor de IA: ativo" : "Tutor de IA: modo offline (defina ANTHROPIC_API_KEY para ativar)");
});
