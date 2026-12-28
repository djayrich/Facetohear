# Deploy e domínio

O serviço Render fica ligado ao branch `main`; cada merge que passe a verificação de build publica a nova versão. O `develop` serve para trabalho e não publica.

## Ligar o repositório ao Render

1. Criar uma Blueprint em Render e ligar `djayrich/Facetohear`.
2. Selecionar o `render.yaml` deste repositório e confirmar a criação do serviço `facetoear`.
3. O serviço compila com `npm ci && npm run build` e inicia com `npm start`. O mesmo serviço serve o site e mantém o WebSocket `/signal` usado para estabelecer as chamadas.
4. O `render.yaml` declara `facetohear.com` como domínio personalizado. Depois do registo, confirmar que aparece em **Settings → Custom Domains** e verificar o domínio.

## DNS na Namecheap

Em **Domain List → Manage → Advanced DNS**, configurar os registos indicados pelo Render. Para a configuração atual do Render:

- `A`, host `@`, valor `216.24.57.1`.
- `CNAME`, host `www`, valor igual ao subdomínio `*.onrender.com` que o serviço mostrar no painel.
- Remover registos `AAAA` antigos do domínio.

Render trata do certificado HTTPS depois da propagação e verificação do DNS. O domínio `www` redireciona para o domínio raiz. A app envia um heartbeat WebSocket durante a chamada para manter ativa a sinalização.

O serviço está no plano gratuito enquanto não houver uma decisão de custo; esse plano pode suspender o processo após inatividade. Para consultas sem espera de arranque, mudar o plano do serviço para um plano sempre ativo no Render.
