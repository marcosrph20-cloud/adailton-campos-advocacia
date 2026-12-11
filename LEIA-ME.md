# Site Adailton Campos Advocacia

Site de uma página só: `index.html`, `css/estilo.css` e `js/main.js`.

## Onde mudar cada coisa

| O quê | Onde |
|---|---|
| Número do WhatsApp (55 98 98448-7307) | `js/main.js`, constante `WHATSAPP_NUMERO` |
| Mensagem inicial do WhatsApp | `js/main.js`, constante `WHATSAPP_MENSAGEM` |
| Trajetória do advogado e OAB | `index.html`, seção Sobre |
| Foto do advogado | substituir `img/adailton-campos.jpg` (uma versão maior deixa a foto mais nítida) |

## O que ainda falta

| O quê | Onde |
|---|---|
| Endereço do site (domínio) | `index.html`, tags `canonical`, `og:url` e o bloco `ld+json` |

## Ver no computador

```
python -m http.server 8080
```

Depois abra http://localhost:8080 no navegador.
