/* Catálogo público PARADOXON Renew. Edite apenas data/equipamentos.json. */
(() => {
  const grid = document.querySelector("#renew-grid");
  const detail = document.querySelector("#renew-detail");
  const feedback = document.querySelector("#renew-feedback");
  const filter = document.querySelector("#renew-filter");
  if (!grid || !detail || !feedback || !filter) return;
  const el = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined && content !== null) node.textContent = String(content);
    return node;
  };
  const filled = (value) => value !== null && value !== undefined && value !== "" && (!Array.isArray(value) || value.length > 0);
  const readable = (value) => Array.isArray(value) ? value.filter(filled).join(", ") : typeof value === "boolean" ? (value ? "Sim" : "Não") : value;
  const statusText = (status) => status === "vendido" ? "Vendido" : "À venda";
  const money = (value, currency) => typeof value === "number" ? new Intl.NumberFormat("pt-BR",{style:"currency",currency:currency || "BRL"}).format(value) : "Valor sob consulta";
  const specs = [
    ["Identificação", [["Código","codigo"],["Fabricante","fabricante"],["Modelo","modelo"],["Ano de fabricação","anoFabricacao"]]],
    ["Tela", [["Tamanho (polegadas)","tela.tamanhoPolegadas"],["Resolução horizontal (px)","tela.resolucaoHorizontal"],["Resolução vertical (px)","tela.resolucaoVertical"],["Tecnologia","tela.tecnologia"],["Taxa de atualização (Hz)","tela.taxaAtualizacaoHz"],["Acabamento","tela.acabamento"],["Sensível ao toque","tela.touchscreen"]]],
    ["Processador", [["Marca","processador.marca"],["Modelo","processador.modelo"],["Núcleos","processador.nucleos"],["Threads","processador.threads"],["Frequência base (GHz)","processador.frequenciaBaseGHz"],["Turbo (GHz)","processador.frequenciaTurboGHz"],["Geração","processador.geracao"]]],
    ["Memória RAM", [["Total (GB)","memoria.totalGB"],["Tipo","memoria.tipo"],["Frequência (MHz)","memoria.frequenciaMHz"],["Slots totais","memoria.slotsTotais"],["Slots ocupados","memoria.slotsOcupados"],["Máximo suportado (GB)","memoria.maximoSuportadoGB"],["Expansível","memoria.expansivel"],["Upgrades possíveis","memoria.upgradesPossiveis"]]],
    ["Placa-mãe", [["Fabricante","placaMae.fabricante"],["Modelo","placaMae.modelo"],["Chipset","placaMae.chipset"],["Formato","placaMae.formato"],["BIOS/UEFI","placaMae.biosUEFI"]]],
    ["Gráficos", [["Integrada","graficos.integrada"],["Dedicada","graficos.dedicada"],["VRAM (GB)","graficos.vramGB"]]],
    ["Bateria", [["Saúde (%)","bateria.saudePercentual"],["Autonomia estimada (horas)","bateria.autonomiaEstimadaHoras"],["Observações","bateria.observacoes"]]],
    ["Conectividade", [["Wi-Fi","conectividade.wifi"],["Bluetooth","conectividade.bluetooth"],["Ethernet","conectividade.ethernet"],["Portas","portas"],["Webcam","webcam"],["Áudio","audio"]]],
    ["Teclado", [["Layout","teclado.layout"],["Retroiluminado","teclado.retroiluminado"]]],
    ["Sistema e aplicativos", [["Sistema operacional","sistemaOperacional.nome"],["Versão","sistemaOperacional.versao"],["Licença","sistemaOperacional.licenca"],["Aplicativos instalados","aplicativosInstalados"]]],
    ["Conservação e revisão", [["Estado estético","condicao.estadoEstetico"],["Estado funcional","condicao.estadoFuncional"],["Marcas de uso","condicao.marcasDeUso"],["Serviços realizados","condicao.procedimentosRealizados"],["Testes realizados","condicao.testesRealizados"],["Acessórios","condicao.acessoriosInclusos"],["Observações","condicao.observacoes"],["Data da revisão","dataRevisao"],["Garantia (dias)","garantia.prazoDias"],["Termos da garantia","garantia.descricao"]]],
    ["Upgrades", [["RAM","upgrades.ram"],["Armazenamento","upgrades.armazenamento"],["Outros","upgrades.outros"]]],
    ["Dimensões", [["Largura (mm)","dimensoes.larguraMm"],["Profundidade (mm)","dimensoes.profundidadeMm"],["Espessura (mm)","dimensoes.espessuraMm"],["Peso (kg)","dimensoes.pesoKg"]]]
  ];
  const lookup = (obj, path) => path.split(".").reduce((value,key) => value?.[key], obj);
  const validImage = (url) => typeof url === "string" && (/^\.\.?\/(?:assets\/images\/|data\/)/.test(url) || /^https:\/\//.test(url));
  let items = [], config = {};
  const photograph = (item) => {
    const path = item.imagens?.find(validImage);
    if (!path) return el("div","renew-placeholder","PXN / RENEW");
    const img = el("img","renew-photo");
    img.src = path; img.alt = "Imagem de " + item.nome; img.loading = "lazy";
    img.addEventListener("error", () => img.replaceWith(el("div","renew-placeholder","Imagem indisponível")));
    return img;
  };
  const contact = (item) => {
    const sold = item.status === "vendido";
    const phone = String(config.whatsapp || "").replace(/\D/g,"");
    const email = String(config.email || "").trim();
    const message = (config.mensagem || "Tenho interesse no equipamento {codigo} — {nome}.")
      .replaceAll("{codigo}",item.codigo).replaceAll("{nome}",item.nome);
    if (sold) {
      const button = el("button","button button-secondary renew-action","Vendido");
      button.disabled = true; button.title = "Equipamento vendido"; return button;
    }
    if (!phone && !email) {
      const button = el("button","button button-secondary renew-action","Contato a configurar");
      button.disabled = true; button.title = "Configure contato.whatsapp ou contato.email no JSON"; return button;
    }
    const link = el("a","button button-primary renew-action","Entrar em contato ↗");
    link.href = phone ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)
      : "mailto:" + email + "?subject=" + encodeURIComponent("Interesse — " + item.codigo) + "&body=" + encodeURIComponent(message);
    if (phone) {link.target="_blank"; link.rel="noopener noreferrer";}
    link.setAttribute("aria-label","Entrar em contato sobre "+item.codigo);
    return link;
  };
  const card = (item) => {
    const article = el("article","renew-card");
    const photoLink = el("a","renew-photo-link");
    photoLink.href="#equipamento="+encodeURIComponent(item.codigo);
    photoLink.append(photograph(item));
    const body = el("div","renew-card-body");
    const top=el("div","renew-meta");
    top.append(el("span","",item.codigo),el("span",item.status==="vendido"?"renew-status sold":"renew-status",statusText(item.status)));
    const heading = el("h3","","");
    const titleLink = el("a","",item.nome); titleLink.href=photoLink.href; heading.append(titleLink);
    body.append(top,heading,el("p","",item.descricaoCurta || ""),el("strong","renew-price",money(item.preco,item.moeda)));
    const buttons = el("div","renew-buttons");
    const view = el("a","button button-secondary renew-action","Ver especificações");
    view.href=photoLink.href;
    buttons.append(view,contact(item)); body.append(buttons);article.append(photoLink,body);
    return article;
  };
  const showList = () => {
    detail.hidden=true; grid.hidden=false;filter.hidden=false;
    const selected=filter.value;
    const shown=items.filter(item=>selected==="todos" || item.status===selected);
    grid.replaceChildren(...shown.map(card));
    feedback.textContent=shown.length ? shown.length+" equipamento(s) no catálogo." : "Nenhum equipamento nesta categoria.";
  };
  const showDetail = (item) => {
    grid.hidden=true;filter.hidden=true;detail.hidden=false; detail.replaceChildren();
    const back=el("a","renew-back","← Voltar ao catálogo");back.href="#catalogo";
    const head=el("div","renew-detail-head");
    head.append(el("p","eyebrow",item.codigo+" / "+statusText(item.status)),el("h2","section-title",item.nome),el("p","",item.descricaoCompleta || item.descricaoCurta || ""));
    const hero=el("div","renew-detail-hero");
    const photo=el("div","renew-detail-image");photo.append(photograph(item));
    const aside=el("aside","renew-detail-aside");
    aside.append(el("span","renew-status"+(item.status==="vendido"?" sold":""),statusText(item.status)),el("strong","renew-price",money(item.preco,item.moeda)),contact(item));
    hero.append(photo,aside);
    detail.append(back,head,hero);
    if(item.imagens?.filter(validImage).length>1){
      const gallery=el("div","renew-gallery");
      item.imagens.filter(validImage).slice(1).forEach(src=>{const img=el("img");img.src=src;img.alt="Foto adicional de "+item.nome;img.loading="lazy";gallery.append(img);});
      detail.append(gallery);
    }
    specs.forEach(([title,rows]) => {
      const list=rows.map(([label,path])=>[label,lookup(item,path)]).filter(([,value])=>filled(value));
      if (!list.length) return;
      const section=el("section","renew-spec-section");section.append(el("h3","",title));
      const dl=el("dl","renew-spec-list");
      list.forEach(([label,value])=>{const row=el("div","renew-spec-row");row.append(el("dt","",label),el("dd","",readable(value)));dl.append(row);});
      section.append(dl);detail.append(section);
    });
    if(item.armazenamento?.length){
      const section=el("section","renew-spec-section");section.append(el("h3","","Armazenamento"));
      item.armazenamento.forEach((drive,i)=>{
        const dl=el("dl","renew-spec-list");
        Object.entries({Tipo:drive.tipo,Marca:drive.marca,Modelo:drive.modelo,"Capacidade (GB)":drive.capacidadeGB,Interface:drive.interface,"Leitura (MB/s)":drive.leituraMBs,"Gravação (MB/s)":drive.gravacaoMBs}).filter(([,v])=>filled(v)).forEach(([k,v])=>{const row=el("div","renew-spec-row");row.append(el("dt","",k),el("dd","",v));dl.append(row);});
        if(dl.childElementCount) {section.append(el("h4","","Unidade "+(i+1)),dl);}
      });
      detail.append(section);
    }
    if(item.observacoes)detail.append(el("p","renew-notes",item.observacoes));
    feedback.textContent="Ficha técnica do equipamento "+item.codigo+".";
    document.getElementById("renew").scrollIntoView({behavior:"auto",block:"start"});
  };
  const route = () => {
    let hash;
    try { hash=decodeURIComponent(location.hash); } catch { hash=location.hash; }
    if(hash.startsWith("#equipamento=")){
      const item=items.find(x=>x.codigo===hash.slice("#equipamento=".length));
      if(item){showDetail(item);return;}
      feedback.textContent="Equipamento não encontrado.";location.hash="#catalogo";return;
    }
    showList();
  };
  filter.addEventListener("change",route);
  window.addEventListener("hashchange",route);
  fetch("./data/equipamentos.json",{cache:"no-store"}).then(res=>{if(!res.ok)throw new Error("HTTP "+res.status);return res.json();}).then(data=>{
    config=data.contato||{};
    items=(Array.isArray(data.equipamentos)?data.equipamentos:[]).filter(x=>x.publicado===true && ["a_venda","vendido"].includes(x.status) && x.codigo && x.nome);
    route();
  }).catch(()=>{feedback.textContent="Não foi possível carregar o catálogo. Confira data/equipamentos.json e execute em um servidor HTTP.";});
})();
