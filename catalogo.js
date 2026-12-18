// Catálogo de tipos de item com as situações padrão das fichas de vistoria SEINFRA
// (Estação, Terminal, TERGIP) e do Formulário de Inspeção de Terminais.
// Cada situação tem uma conformidade: S = Conforme, N = Não conforme, A = Não se aplica.
// A classificação segue o Formulário de Inspeção (opções em vermelho = não conforme).
// multi: true = o vistoriador pode marcar mais de uma situação (ex.: equipe, portas).
'use strict';
const NA=['Não se aplica','A'];
const PICH=[['Limpas, sem pichações','S'],['Limpas, com pichações','N'],['Suja, sem pichação','N'],['Suja, com pichação','N'],['Mal conservado e apresentando manchas, infiltrações','N'],['Apresentando trincas ou rachaduras','N']];
const BANHO=[['Limpos e com os equipamentos em funcionamento','S'],['Limpos mas alguns ou todos os equipamentos não funcionam','N'],['Sujo e com mau cheiro e os equipamentos em funcionamento','N'],['Sujo e com mau cheiro e alguns ou todos os equipamentos não funcionam','N'],['Vazamentos','N'],NA];
const SUPR=s=>[[`Limpos, em perfeito estado de conservação e com suprimentos${s}`,'S'],[`Limpos, em perfeito estado de conservação mas sem suprimentos${s}`,'S'],['Sujo mas com todos os suprimentos disponíveis','N'],['Sujo e sem suprimentos disponíveis','N'],['Dispositivos sem condições de uso / indisponíveis','N'],NA];
const MAQ=[['Todas as máquinas em plenas condições de uso','S'],['Parte das máquinas desligadas ou fora do ar','N'],['Todas as máquinas desligadas ou fora do ar / indisponíveis','N'],NA];
const GUICHE=[['Em funcionamento normal sem filas','S'],['Em funcionamento normal mas com filas','N'],['Não há venda de bilhetes, ou sem atendente (guichê fechado)','N']];
const EQUIPE=[['Funcionário presente','S'],['Devidamente uniformizado / identificado','S'],['Funcionário possui educação e presteza','S'],["Portando os EPI's devidos",'S'],['Sem uniforme / identificação','N'],["Sem os EPI's devidos",'N'],['Funcionário ausente','N'],['Comportamento inadequado','N'],NA];

const CATALOGO=[
 ['Passeios e rampas de acesso','Infraestrutura',[['Locais estão varridos e higienizados','S'],['Locais estão sujos, mas sem deficiências que prejudiquem a usabilidade','N'],['Sem condições de uso','N']]],
 ['Fachada','Infraestrutura',PICH],
 ['Guichês','Operação',GUICHE],
 ['Guichê de pagamento do estacionamento','Operação',GUICHE],
 ['Máquina de venda de bilhetes','Operação',MAQ],
 ['Sinalização horizontal e tátil direcional','Acessibilidade',[['Piso tátil em perfeito estado, perfeitamente visível e utilizável','S'],['Piso tátil com falhas ou ligeiramente desgastado','S'],['Piso tátil ausente ou com falhas graves que comprometem o uso','N'],['Pintura da sinalização horizontal em perfeito estado','S'],['Pintura da sinalização horizontal com falhas ou ausente','N'],NA],true],
 ['Monitores','Sinalização e comunicação',[['Todos os monitores em funcionamento','S'],['Parte dos monitores em funcionamento','N'],['Monitores com deficiências que prejudicam a visualização','N'],['Monitores inoperantes ou desatualizados','N'],NA]],
 ['Totem de informação e reclamações','Sinalização e comunicação',MAQ],
 ['Bicicletário ou paraciclo','Infraestrutura',[['Suportes presentes, em condições de uso, com vagas','S'],['Suportes presentes, em condições de uso, mas sem vagas','S'],['Suportes quebrados, mal conservado','N'],['Sem condições mínimas de uso / indisponível','N'],NA]],
 ['Escadaria, passeios ou rampas de acesso à plataforma','Infraestrutura',[['Limpos e em perfeito estado de conservação e manutenção','S'],['Sujo, mas sem deficiências que prejudiquem a usabilidade','N'],['Mal conservado e apresentando deficiências que prejudicam a sua usabilidade','N'],['Sem condições de uso / indisponível','N'],NA]],
 ['Jardinagem','Limpeza',[['Grama aparada e limpa','S'],['Grama aparada mas com sujidades','N'],['Grama necessita manutenção / coleta de materiais','N'],NA]],
 ['Elevador','Acessibilidade',[['Elevador funcionando e revisão técnica em dia','S'],['Elevador funcionando e revisão técnica em atraso','N'],['Elevador inoperante','N'],NA]],
 ['Escada rolante','Acessibilidade',[['Escadas rolantes funcionando','S'],['Escadas rolantes inoperantes','N'],NA]],
 ['Vigas / pilastras / teto','Infraestrutura',PICH],
 ['Lixeiras','Limpeza',[['Cestos de lixo vazios','S'],['Cestos de lixo cheios','N'],['Mal conservadas','N'],['Sem condições mínimas de uso / indisponível','N'],NA]],
 ['Extintor','Segurança',[['Extintor visível, lacrado e com data da validade de carga em dia','S'],['Extintor visível, mas sem lacre','N'],['Extintor com acesso prejudicado pela presença de obstáculos','N'],['Extintor vencido / ausente','N']]],
 ['Piso','Limpeza',[['Piso limpo','S'],['Piso sujo','N'],['Mal conservado','N'],['Sem condições de uso seguro','N'],NA]],
 ['Paredes','Infraestrutura',[['Paredes limpas e sem pichações','S'],['Paredes limpas e com pichações','N'],['Paredes sujas e sem pichação','N'],['Paredes sujas e com pichação','N'],['Paredes apresentando infiltrações, trincas ou rachaduras','N']]],
 ['Iluminação','Infraestrutura',[['Todas as lâmpadas em pleno funcionamento','S'],['Lâmpadas desligadas','N'],['Lâmpadas queimadas / quebradas','N']]],
 ['Bancos e assentos','Infraestrutura',[['Assentos limpos e em perfeito estado de conservação','S'],['Assentos sujos','N'],['Assentos quebrados','N'],NA]],
 ['Catracas e acesso de cadeirante','Operação',[['Todas em pleno funcionamento','S'],['Parte das catracas em funcionamento','N'],['Nenhuma catraca em funcionamento','N']]],
 ['Portas da plataforma','Infraestrutura',[['Limpas','S'],['Sujas','N'],['Com faixa de sinalização','S'],['Sem faixa de sinalização','N'],['Apresenta avarias','N'],['Com defeito','N'],NA],true],
 ['Mobiliário','Infraestrutura',[['Limpo, higienizado e sem deficiências','S'],['Sujo mas sem deficiências que comprometam o seu uso','N'],['Apresenta deficiências que comprometam o seu uso','N'],['Com defeito','N'],['Sem condições mínimas de uso / indisponível','N'],NA]],
 ['Banheiro de uso geral','Limpeza',BANHO],
 ['Banheiro acessível','Acessibilidade',BANHO],
 ['Lavatórios (pias)','Limpeza',SUPR(' (papel toalha, sabão)')],
 ['Mictórios','Limpeza',SUPR(' (papel higiênico)')],
 ['Fraldário','Limpeza',SUPR('')],
 ['Espelhos / janelas','Limpeza',[['Vidros limpos','S'],['Vidros sujos','N'],['Sem avaria','S'],['Apresenta avaria','N'],NA],true],
 ['Portas dos sanitários','Infraestrutura',[['Com fechaduras funcionando','S'],['Com fechaduras quebradas / ausentes','N'],['Porta com avarias','N'],['Sem porta','N'],NA]],
 ['Bebedouros','Infraestrutura',[['Limpos e em perfeito estado de conservação','S'],['Sujo mas sem deficiência no funcionamento','N'],['Dispositivo parcialmente fora de uso ou com mau funcionamento','N'],['Sem condições de uso / indisponível','N'],NA]],
 ['Chuveiros','Limpeza',[['Área limpa com chuveiros em perfeito estado de conservação','S'],['Área limpa mas os chuveiros não funcionam','N'],['Área suja com chuveiros em funcionamento','N'],['Área suja e os chuveiros não funcionam','N'],['Local sem condições de uso / indisponível','N'],NA]],
 ['Condições do ambiente','Limpeza',[['Organizado','S'],['Sujo e desorganizado, mau cheiro','N'],['Sem condições mínimas de uso','N'],NA]],
 ['Refrigeradores, micro-ondas e pias','Infraestrutura',[['Todos disponíveis e em plenas condições de uso','S'],['Alguns dispositivos indisponíveis ou com mau funcionamento, mas não inviabiliza o uso','N'],['Sem condições de uso, alguns dispositivos com mau funcionamento','N'],NA]],
 // Itens que só aparecem no Formulário de Inspeção de Terminais (área de serviços)
 ['Condições gerais do ambiente de trabalho','Operação',[['Organizado e confortável','S'],['Desorganizado ou denotando falta de espaço para o trabalho','N'],['Sem condições mínimas de uso, conforto (térmico e acústico) e segurança para os funcionários','N']]],
 ['Banheiros dos funcionários','Limpeza',[['Limpos e com todos os dispositivos em plenas condições de uso','S'],['Sujo e/ou com mau cheiro, mas com todos os dispositivos em condições normais de uso','N'],['Em uso mas com dispositivos apresentando mau funcionamento ou deficiências','N'],['Sem condições mínimas de uso, conforto e segurança para os funcionários','N']]],
 // Equipe (marque tudo o que se aplica)
 ...['Vigilante (segurança)','Vigilante (portões de acesso)','Equipe de comercialização (bilheteria)','Controle de acesso de usuários (catracas)','Controle de acesso de usuários (banheiro)','Conservação e limpeza','Funcionário do CCO','Gerente','Apoio de plataforma (fiscal)'].map(t=>[t,'Equipe',EQUIPE,true])
].map(([tipo,cat,ops,multi])=>({tipo,cat,multi:!!multi,ops:ops.map(([t,c])=>({t,c:c==='S'?'Sim':c==='N'?'Não':'N/A'}))}));

const normTipo=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const CATALOGO_MAP=Object.fromEntries(CATALOGO.map(c=>[normTipo(c.tipo),c]));

// Fichas padrão: ponto de referência → itens, na ordem das fichas SEINFRA
const EXT=['Área externa',['Passeios e rampas de acesso','Fachada']];
const EQ=r=>['Equipe',r];
const EQ_TERM=['Vigilante (segurança)','Vigilante (portões de acesso)','Equipe de comercialização (bilheteria)','Controle de acesso de usuários (catracas)','Controle de acesso de usuários (banheiro)','Conservação e limpeza','Funcionário do CCO','Gerente','Apoio de plataforma (fiscal)'];
const TERM=g=>[EXT,
 ['Área de embarque / bilheteria',[g,'Máquina de venda de bilhetes','Sinalização horizontal e tátil direcional','Monitores','Totem de informação e reclamações']],
 ['Área interna / externa',['Bicicletário ou paraciclo','Escadaria, passeios ou rampas de acesso à plataforma','Jardinagem','Elevador','Escada rolante','Vigas / pilastras / teto']],
 ['Área de embarque / refeitório / sanitários',['Lixeiras','Extintor','Piso','Paredes','Iluminação']],
 ['Área de embarque / refeitório / bilheteria',['Bancos e assentos','Catracas e acesso de cadeirante']],
 ['Sanitários',['Banheiro de uso geral','Banheiro acessível','Lavatórios (pias)','Mictórios','Espelhos / janelas','Portas dos sanitários','Fraldário','Bebedouros']],
 ['Refeitório / sanitários',['Condições do ambiente']],
 ['Refeitório',['Mobiliário','Refrigeradores, micro-ondas e pias']],
 EQ(EQ_TERM)];
const FICHAS={
 'Terminal':TERM('Guichês'),
 'TERGIP':(()=>{const f=TERM('Guichê de pagamento do estacionamento');f[5]=['Sanitários',[...f[5][1],'Chuveiros']];return f})(),
 'Estação':[EXT,
  ['Área de embarque / bilheteria',['Guichês','Máquina de venda de bilhetes','Sinalização horizontal e tátil direcional','Monitores','Lixeiras','Extintor','Piso','Iluminação','Portas da plataforma','Catracas e acesso de cadeirante','Mobiliário']],
  EQ(['Vigilante (segurança)','Equipe de comercialização (bilheteria)','Controle de acesso de usuários (catracas)','Conservação e limpeza'])]
};
// Pontos de vistoria do contrato, na ordem da rota
const LOCAIS_SUGERIDOS=['Terminal Morro Alto','Estação Trevo Morro Alto','Estação Cidade Administrativa','Estação Serra Verde','Estação Bosque da Esperança','Estação Canaã','Estação Parque São Pedro','Estação Risoleta Neves','Estação Oiapoque','Estação Aarão Reis','Estação Bernardo Monteiro','Terminal Justinópolis','Estação UPA Justinópolis','Estação N. Sra. de Copacabana','Terminal São Benedito','Estação Alvorada','Estação Atalaia','Estação Ubajara','Estação Portal Santa Luzia','Estação Trevo Santa Luzia','Terminal Ibirité','Terminal Sarzedo','TERGIP (Rodoviária de BH)'];
const fichaSugerida=n=>/tergip/i.test(n)?'TERGIP':/^esta/i.test(normTipo(n))?'Estação':/^terminal/i.test(n)?'Terminal':'';
