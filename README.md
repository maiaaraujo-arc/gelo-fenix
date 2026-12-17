# Portal do Cliente — Gelo Fênix

## Como abrir no VS Code
1. Extraia a pasta `gelo_fenix_portal`.
2. Abra a pasta no VS Code.
3. Abra `index.html` no navegador (ou use a extensão Live Server).
4. O contrato em PDF fica somente no computador da responsável e não é publicado (veja `.gitignore`).

## Personalização
- `index.html`: textos, identificação e contato.
- `style.css`: cores e identidade visual.
- `app.js`: etapas, valores e pagamentos.

O contrato informa valor global de R$ 15.000,00, composto por:
- Consultoria e assessoria: R$ 5.000,00
- LMO: R$ 4.000,00
- Corpo de Bombeiros: R$ 3.000,00
- Alvará: R$ 1.000,00
- PGRS: R$ 2.000,00

A entrada contratual de 33,33% corresponde a R$ 4.999,50. O contrato prevê o fracionamento do saldo no início das duas fases finais, mas não fixa os valores individuais dessas parcelas. Por isso, o portal não inventa esse rateio.

## Importante — versão inicial
Este é um protótipo visual estático. Os dados de andamento e pagamentos são editados em `app.js` e ficam iguais para todos que acessarem a mesma versão publicada. Não há login, banco de dados ou sincronização de alterações feitas pelo cliente. Não publique dados pessoais sensíveis ou o contrato integral em uma página pública sem controle de acesso.

Para uso real com cliente, recomendamos hospedar com HTTPS, autenticação individual e banco de dados, além de uma área administrativa protegida para atualizar etapas e pagamentos. A senha ou controle de acesso não deve ficar apenas no JavaScript do navegador.

## Identidade visual
O PDF anexado contém o contrato, mas não apresenta uma arte/logo separada da Gelo Fênix. Foi criada uma identidade provisória tipográfica com símbolo decorativo. Substitua pelo arquivo oficial da marca quando disponível.
