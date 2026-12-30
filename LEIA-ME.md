# Site Adailton Campos Advocacia

Site de uma página só: `index.html`, `css/estilo.css` e `js/main.js`.

## Onde mudar cada coisa

| O quê | Onde |
|---|---|
| Número do WhatsApp (55 98 98448-7307) | `js/main.js`, constante `WHATSAPP_NUMERO` |
| Mensagem inicial do WhatsApp | `js/main.js`, constante `WHATSAPP_MENSAGEM` |
| Trajetória do advogado e OAB | `index.html`, seção Sobre |
| Foto do advogado na abertura | substituir `img/adailton-bracos-cruzados.webp` (fundo transparente) |
| Fotos do advogado na seção Sobre | substituir `img/adailton-escritorio.jpg` e `img/adailton-campos.jpg` |

## Publicação

O site está no ar em https://www.adailtoncamposadvocacia.com.br/
(Vercel, a partir da branch `main` do repositório
https://github.com/marcosrph20-cloud/adailton-campos-advocacia).

Para atualizar: altere os arquivos, faça commit e `git push`. O site muda em um ou dois minutos.

Se ligar um domínio próprio, troque o endereço em `index.html` nas tags `canonical`, `og:url` e no bloco `ld+json`.

## Ver no computador

```
python -m http.server 8080
```

Depois abra http://localhost:8080 no navegador.
