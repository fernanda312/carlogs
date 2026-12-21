# CarLogs — Gestão de frotas

Site de gestão de frotas e registo de viagens, pronto a vender na SITIDY. O site fica na raiz deste repositório.

- `index.html` — site: hero, 6 funções, 4 planos, benefícios, contacto, chat e newsletter
- `admin.html` — painel do comprador: logo, WhatsApp, hero e imagem por ficheiro, textos, funções, planos e preços, benefícios, pedidos, clientes e chat
- `assets/` — imagens reais do site (4)
- `api/checkout-stk.js` — pagamento dos planos por M-Pesa via Zumbo (função de servidor)
- `supabase/migrations/0001_carlogs.sql` — tabelas de conteúdo, pedidos, clientes, chat e pagamentos

## Pagamento

Definir no servidor (nunca neste repositório): `ZUMBO_API_KEY`, `ZUMBO_MERCHANT_ID`, `ZUMBO_WALLET_MPESA` e `ZUMBO_WEBHOOK_SECRET`. Sem estas variáveis, o pagamento dos planos mostra que ainda não está ligado.

## Notas

- Até o Supabase estar ligado, o painel guarda edições, pedidos, clientes e chat no aparelho.
- Preços dos planos, contactos e WhatsApp são editáveis no painel.
