// Dados demonstrativos do portal. Edite os serviços e pagamentos neste arquivo.
const contrato = {
  total: 15000,
  servicos: [
    { nome: "Consultoria e assessoria", detalhe: "Acompanhamento junto à Prefeitura", valor: 5000, status: "Em andamento" },
    { nome: "Licença Municipal de Operação (LMO)", detalhe: "Requerimento junto à SMDU/SUBCLA", valor: 4000, status: "Pendente" },
    { nome: "Corpo de Bombeiros (CBMERJ)", detalhe: "Regularização de segurança contra incêndio", valor: 3000, status: "Pendente" },
    { nome: "Alvará de Licença para Estabelecimento", detalhe: "Revisão, alteração ou nova consulta prévia", valor: 1000, status: "Pendente" },
    { nome: "Plano de Gerenciamento de Resíduos Sólidos (PGRS)", detalhe: "Elaboração e assinatura técnica", valor: 2000, status: "Pendente" }
  ],
  // Acrescente pagamentos confirmados. Não registre valores apenas previstos.
  pagamentos: [
    { descricao: "Pagamento recebido", valor: 7000, data: "16/12/2026" }
  ]
};
const moeda = v => new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v);
const $ = id => document.getElementById(id);
function render(){
  const pago = contrato.pagamentos.reduce((s,p)=>s+Number(p.valor||0),0);
  const saldo = Math.max(0,contrato.total-pago);
  const concluidas = contrato.servicos.filter(s=>s.status==="Concluído").length;
  const percentual = Math.round(concluidas/contrato.servicos.length*100);
  const percentualPago = Math.min(100,Math.round(pago/contrato.total*100));
  $("contractTotal").textContent=moeda(contrato.total);
  $("paidTotal").textContent=moeda(pago);
  $("balanceTotal").textContent=moeda(saldo);
  $("balanceLarge").textContent=moeda(saldo);
  $("paidCaption").textContent=contrato.pagamentos.length ? `${contrato.pagamentos.length} lançamento(s) registrado(s)` : "Nenhum pagamento registrado neste portal";
  $("progressFill").style.width=percentual+"%";
  $("progressText").textContent=`${concluidas} de ${contrato.servicos.length} etapas concluídas`;
  $("progressPercent").textContent=percentual+"%";
  $("overallStatus").textContent=concluidas===contrato.servicos.length?"Serviços concluídos":"Em acompanhamento";
  $("paymentFill").style.width=percentualPago+"%";
  $("paymentPercent").textContent=percentualPago+"% quitado";
  $("paymentCount").textContent=`${contrato.pagamentos.length} pagamento(s)`;
  $("serviceList").innerHTML=contrato.servicos.map((s,i)=>`<div class="service-item ${s.status==="Concluído"?"done":""}"><span class="service-number">${s.status==="Concluído"?"✓":String(i+1).padStart(2,"0")}</span><div><div class="service-name">${s.nome}</div><div class="service-value">${s.detalhe} · ${moeda(s.valor)}</div></div><span class="service-state">${s.status}</span></div>`).join("");
  $("paymentHistory").innerHTML=contrato.pagamentos.length ? [...contrato.pagamentos].reverse().map(p=>`<div class="history-row"><div>${p.descricao||"Pagamento recebido"}<small>${p.data||"Data não informada"}</small></div><strong>${moeda(Number(p.valor))}</strong></div>`).join("") : '<p class="empty-state">Nenhum pagamento foi lançado até o momento.</p>';
}
render();
