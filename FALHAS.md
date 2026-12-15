# FALHAS

| data | o que quebrou | menor correção | tipo |
|---|---|---|---|
| 2026-12-15 | Guia EN/ES apontava para o medidor e o checklist só em português, sem aviso (conferência EN/ES reprovou) | medidor com dicionário PT/EN/ES por `?lang=`; checklist `.en.md`/`.es.md`; playbook marcado "(in Portuguese)" | prompt |
| 2026-12-15 | Medidor mostrava o tocador de vídeo vazio ao carregar foto: `video{display:block}` vencia o atributo `hidden` | `[hidden]{display:none!important}` no CSS | prompt |
