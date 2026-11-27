# Referencia — Plugin claude-seo-ai

- **Repo:** https://github.com/Hainrixz/claude-seo-ai (v0.2.0, MIT)
- **Instalado a nivel proyecto** en `.claude/settings.json` (`extraKnownMarketplaces` + `enabledPlugins`), así cualquier sesión de Claude Code en este repo lo tiene declarado.
- **Fuente:** Claude Code docs — *plugins/org*: para cubrir a quienes trabajan en un repositorio se definen `extraKnownMarketplaces` y `enabledPlugins` en `.claude/settings.json`; cada persona debe correr `claude plugin install <name>@<marketplace> --scope project` si ve el aviso "enabled in project settings but isn't installed".

## Cómo instalarlo en tu computadora (una vez)

En Claude Code, dentro de la carpeta del repo:

```text
/plugin marketplace add Hainrixz/claude-seo-ai
/plugin install claude-seo-ai@claude-seo-ai
/reload-plugins
```

O desde la terminal:

```bash
claude plugin marketplace add Hainrixz/claude-seo-ai
claude plugin install claude-seo-ai@claude-seo-ai --scope project
```

## Comandos principales

- `/claude-seo-ai:audit https://algolocal.mx/` — auditoría (solo lectura).
- `/claude-seo-ai:score` · `:geo` · `:compare` — puntajes y comparaciones (solo lectura).
- `/claude-seo-ai:fix` — propone cambios y escribe solo tras confirmar uno por uno.

## Notas

- Al instalar avisa de 17 opciones de configuración (`userConfig`) sin definir; son opcionales (claves de APIs como PageSpeed o Search Console). Sin ellas funciona en "Tier 0".
- Usar `audit` cuando el sitio ya esté publicado en algolocal.mx.
