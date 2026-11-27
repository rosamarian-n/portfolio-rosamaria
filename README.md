# Portfólio — Rosamaria Nascimento

Portfólio pessoal de Rosamaria Nascimento de Oliveira, Cloud Engineer Júnior, com apresentação de experiência, competências, projetos, certificações e contato.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo, com identidade visual Dark Synthwave
- JavaScript puro (Vanilla), sem frameworks ou dependências de build

## Identidade visual

O tema combina fundo escuro e superfícies em tons de preto com Roxo Neon (`#B026FF`) como destaque e Ciano (`#00FFFF`) em estados de interação. Um vídeo local de galáxia aparece como banner de capa abaixo do cabeçalho, com um gradiente escuro para integrá-lo ao fundo. Textos em roxo usam uma tonalidade mais clara para manter contraste legível sobre as superfícies escuras.

## Executar localmente

Como o projeto é estático e não possui etapa de build, abra `index.html` no navegador ou sirva a pasta do projeto com qualquer servidor HTTP estático local.

## Deploy no Netlify

### Deploy contínuo com Git

1. Envie o repositório para GitHub, GitLab ou outro provedor compatível.
2. No Netlify, escolha **Add new site** → **Import an existing project** e conecte o repositório.
3. Configure a raiz do projeto como diretório de publicação. Não é necessário comando de build.
4. Inicie o deploy. O Netlify publicará os arquivos HTML, CSS, JS e os demais recursos estáticos.

### Deploy manual

No painel do Netlify, crie um site por deploy manual e arraste a pasta do projeto para a área de deploy.

O formulário de contato usa o processamento de formulários do Netlify (`data-netlify="true"`), redireciona para `/obrigado` após o envio e inclui o honeypot (`netlify-honeypot="bot-field"`) contra spam. Mantenha esses atributos no HTML; o processamento é ativado após publicar o site no Netlify.

## Estrutura de pastas

```text
.
├── assets/
│   ├── docs/
│   │   └── cv-rosamaria.pdf
│   ├── img/
│   │   ├── favicon.png
│   │   └── header.png
│   └── video/
│       └── galaxy-banner.mp4
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
├── obrigado.html
├── netlify.toml
└── README.md
```

## Personalização rápida

- Alterar cores, fontes, pesos, raios, sombras e espaçamentos nos tokens CSS declarados no início de `css/style.css`.
- Atualizar textos, links e projetos diretamente em `index.html`.
- Para adicionar um projeto, copie um `<article class="card project reveal">` na seção Projetos, atualize seus dados e mantenha a classe `card` para herdar padding, borda e superfície padrão.
- Alterar o conteúdo das tecnologias pelos atributos `data-chips` no HTML.
- Usar utilitários opcionais como `.mt-2`, `.mb-4` e `.text-center` para ajustes rápidos de espaçamento e alinhamento.
- Ajustar menu móvel, animações e destaque da seção ativa em `js/script.js`.
- Os arquivos-fonte incluem comentários que identificam o propósito de cada bloco e facilitam futuras alterações.
- O layout usa um container centralizado de até 1100px, com espaçamento lateral consistente e grids responsivos; no mobile, o banner e os títulos ficam centralizados e os parágrafos longos mantêm alinhamento à esquerda para facilitar a leitura.
- O banner usa vídeo em `cover`, com reprodução automática em loop, mesclagem `screen`, overlay escuro e card de texto translúcido com efeito de vidro.
- A escala tipográfica reforça parágrafos, chips e descrições com alto contraste. O vídeo decorativo é pausado quando o sistema solicita movimento reduzido.
- Botões, links do menu e chips têm áreas de toque mínimas de 44×44px.
