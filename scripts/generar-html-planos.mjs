import { copyFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

async function copiarHtmlPlanos(directorio) {
  const entradas = await readdir(directorio, { withFileTypes: true });
  for (const entrada of entradas) {
    if (!entrada.isDirectory() || entrada.name === "_next") continue;
    const ruta = join(directorio, entrada.name);
    const indice = join(ruta, "index.html");
    if (existsSync(indice)) {
      await copyFile(indice, join(directorio, `${entrada.name}.html`));
    }
    await copiarHtmlPlanos(ruta);
  }
}

await copiarHtmlPlanos("out");
