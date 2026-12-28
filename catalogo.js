// Versão do catálogo: ao mudar nomes ou itens, aumente; o app reorganiza os itens no próximo uso
var CAT_VER='v15';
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

// Mapas dos terminais: ambientes clicáveis e itens de vistoria de cada ambiente
const MAPA_DO_LOCAL={'loc-01':'morro-alto','loc-12':'justinopolis','loc-15':'sao-benedito','loc-21':'ibirite','loc-22':'sarzedo','loc-23':'tergip'};
const AMBIENTES={"tergip":{"nome":"TERGIP – Rodoviária de BH","multi":true,"pisos":{"1":"Piso 1","2":"Piso 2","3":"Piso 3"},"ambientes":[["tergip-1-0",1,"plataforma","Plataforma A"],["tergip-1-1",1,"escada","Escada da plataforma A (para o Piso 2)"],["tergip-1-2",1,"plataforma","Plataforma B"],["tergip-1-3",1,"escada","Escada da plataforma B (para o Piso 2)"],["tergip-1-4",1,"plataforma","Plataforma C"],["tergip-1-5",1,"escada","Escada da plataforma C (para o Piso 2)"],["tergip-1-6",1,"plataforma","Plataforma D"],["tergip-1-7",1,"escada","Escada da plataforma D (para o Piso 2)"],["tergip-1-8",1,"plataforma","Plataforma E"],["tergip-1-9",1,"escada","Escada da plataforma E (para o Piso 2)"],["tergip-1-10",1,"plataforma","Plataforma F"],["tergip-1-11",1,"escada","Escada da plataforma F (para o Piso 2)"],["tergip-1-12",1,"plataforma","Plataforma G"],["tergip-1-13",1,"escada","Escada da plataforma G (para o Piso 2)"],["tergip-1-14",1,"plataforma","Plataforma H"],["tergip-1-15",1,"escada","Escada da plataforma H (para o Piso 2)"],["tergip-1-16",1,"acesso","Acesso A2"],["tergip-1-17",1,"acesso","Acesso A1"],["tergip-1-18",1,"acesso","Acesso B2"],["tergip-1-19",1,"acesso","Acesso B1"],["tergip-1-20",1,"acesso","Acesso C2"],["tergip-1-21",1,"acesso","Acesso C1"],["tergip-1-22",1,"acesso","Acesso D2"],["tergip-1-23",1,"acesso","Acesso D1"],["tergip-1-24",1,"acesso","Acesso E2"],["tergip-1-25",1,"acesso","Acesso E1"],["tergip-1-26",1,"acesso","Acesso F2"],["tergip-1-27",1,"acesso","Acesso F1"],["tergip-1-28",1,"acesso","Acesso G2"],["tergip-1-29",1,"acesso","Acesso G1"],["tergip-1-30",1,"acesso","Acesso H2"],["tergip-1-31",1,"acesso","Acesso H1"],["tergip-1-32",1,"elevador","Elevador 1 (plataforma B)"],["tergip-1-33",1,"elevador","Elevador 2 (plataforma D)"],["tergip-1-34",1,"elevador","Elevador 3 (plataforma E)"],["tergip-1-35",1,"elevador","Elevador 4 (plataforma G)"],["tergip-1-36",1,"acesso","Acesso ao hall"],["tergip-1-37",1,"circulacao","Circulação de veículos"],["tergip-1-38",1,"baia","Baia 1"],["tergip-1-39",1,"baia","Baia 2"],["tergip-1-40",1,"baia","Baia 3"],["tergip-1-41",1,"baia","Baia 4"],["tergip-1-42",1,"baia","Baia 5"],["tergip-1-43",1,"baia","Baia 6"],["tergip-1-44",1,"baia","Baia 7"],["tergip-1-45",1,"baia","Baia 8"],["tergip-1-46",1,"estacionamento","Acesso ao estacionamento (lado esquerdo)"],["tergip-1-47",1,"estacionamento","Acesso ao estacionamento (lado direito)"],["tergip-1-48",1,"terceiro","Serviços de táxi"],["tergip-1-49",1,"terceiro","Alimentação 1"],["tergip-1-50",1,"terceiro","Alimentação 2"],["tergip-1-51",1,"terceiro","Alimentação 3"],["tergip-1-52",1,"terceiro","Loja 1"],["tergip-1-53",1,"terceiro","Loja 2"],["tergip-1-54",1,"terceiro","Loja 3"],["tergip-1-55",1,"terceiro","Loja 4"],["tergip-1-56",1,"wc","WC feminino"],["tergip-1-57",1,"wc","WC masculino"],["tergip-1-58",1,"info","Informações"],["tergip-1-59",1,"faixa","Faixa de pedestres 1"],["tergip-2-0",2,"wc","Sanitários (feminino e masculino)"],["tergip-2-1",2,"terceiro","Alimentação 1"],["tergip-2-2",2,"terceiro","Alimentação 2"],["tergip-2-3",2,"terceiro","Alimentação 3"],["tergip-2-4",2,"terceiro","Alimentação 4"],["tergip-2-5",2,"terceiro","Alimentação 5"],["tergip-2-6",2,"terceiro","Alimentação 6"],["tergip-2-7",2,"terceiro","Alimentação 7"],["tergip-2-8",2,"terceiro","Alimentação 8"],["tergip-2-9",2,"terceiro","Alimentação 9"],["tergip-2-10",2,"terceiro","Alimentação 10"],["tergip-2-11",2,"terceiro","Alimentação 11"],["tergip-2-12",2,"terceiro","Alimentação 12"],["tergip-2-13",2,"terceiro","Alimentação 13"],["tergip-2-14",2,"terceiro","Alimentação 14"],["tergip-2-15",2,"terceiro","Alimentação 15"],["tergip-2-16",2,"terceiro","Alimentação 16"],["tergip-2-17",2,"terceiro","Loja 1"],["tergip-2-18",2,"terceiro","Loja 2"],["tergip-2-19",2,"terceiro","Loja 3"],["tergip-2-20",2,"terceiro","Loja 4"],["tergip-2-21",2,"terceiro","Loja 5"],["tergip-2-22",2,"terceiro","Loja 6"],["tergip-2-23",2,"terceiro","Loja 7"],["tergip-2-24",2,"terceiro","Loja 8"],["tergip-2-25",2,"terceiro","Loja 9"],["tergip-2-26",2,"bilheteria","Bilheteria 1"],["tergip-2-27",2,"bilheteria","Bilheteria 2"],["tergip-2-28",2,"bilheteria","Bilheteria 3"],["tergip-2-29",2,"bilheteria","Bilheteria 4"],["tergip-2-30",2,"bilheteria","Bilheteria 5"],["tergip-2-31",2,"bilheteria","Bilheteria 6"],["tergip-2-32",2,"bilheteria","Bilheteria 7"],["tergip-2-33",2,"bilheteria","Bilheteria 8"],["tergip-2-34",2,"bilheteria","Bilheteria 9"],["tergip-2-35",2,"bilheteria","Bilheteria 10"],["tergip-2-36",2,"bilheteria","Bilheteria 11"],["tergip-2-37",2,"bilheteria","Bilheteria 12"],["tergip-2-38",2,"bilheteria","Bilheteria 13"],["tergip-2-39",2,"bilheteria","Bilheteria 14"],["tergip-2-40",2,"elevador","Elevador 1"],["tergip-2-41",2,"elevador","Elevador 2"],["tergip-2-42",2,"elevador","Elevador 3"],["tergip-2-43",2,"elevador","Elevador 4"],["tergip-2-44",2,"escada","Escada para a plataforma A (Piso 1)"],["tergip-2-45",2,"escada","Escada para a plataforma B (Piso 1)"],["tergip-2-46",2,"escada","Escada para a plataforma C (Piso 1)"],["tergip-2-47",2,"escada","Escada para a plataforma D (Piso 1)"],["tergip-2-48",2,"escada","Escada para a plataforma E (Piso 1)"],["tergip-2-49",2,"escada","Escada para a plataforma F (Piso 1)"],["tergip-2-50",2,"escada","Escada para a plataforma G (Piso 1)"],["tergip-2-51",2,"escada","Escada para a plataforma H (Piso 1)"],["tergip-2-52",2,"escada","Escada para o Piso 3 (esquerda)"],["tergip-2-53",2,"escada","Escada para o Piso 3 (direita)"],["tergip-2-54",2,"rampa","Esteira rolante (esquerda)"],["tergip-2-55",2,"rampa","Esteira rolante (direita)"],["tergip-2-56",2,"acesso","Acesso ao embarque"],["tergip-2-57",2,"servico","Área de exposição / eventos"],["tergip-2-58",2,"estacionamento","Caixa do estacionamento"],["tergip-2-59",2,"acesso","Entrada principal"],["tergip-2-60",2,"servico","Mapas táteis (entorno, Piso 1 e Piso 3)"],["tergip-2-61",2,"faixa","Faixa de pedestres 1"],["tergip-2-62",2,"faixa","Faixa de pedestres 2"],["tergip-2-63",2,"faixa","Faixa de pedestres 3"],["tergip-2-64",2,"circulacao","Via de acesso (embarque/desembarque)"],["tergip-2-65",2,"estacionamento","Estacionamento"],["tergip-3-0",3,"terceiro","Polícia Civil (PC)"],["tergip-3-1",3,"terceiro","Juizado da Infância (JI)"],["tergip-3-2",3,"terceiro","Administração"],["tergip-3-3",3,"terceiro","Auditório"],["tergip-3-4",3,"terceiro","Bancos e serviços 1"],["tergip-3-5",3,"terceiro","Bancos e serviços 2"],["tergip-3-6",3,"terceiro","Bancos e serviços 3"],["tergip-3-7",3,"terceiro","Bancos e serviços 4"],["tergip-3-8",3,"terceiro","Bancos e serviços 5"],["tergip-3-9",3,"terceiro","Bancos e serviços 6"],["tergip-3-10",3,"elevador","Elevador 1"],["tergip-3-11",3,"elevador","Elevador 3"],["tergip-3-12",3,"elevador","Elevador 4"],["tergip-3-13",3,"escada","Escada para o Piso 2 (esquerda)"],["tergip-3-14",3,"escada","Escada para o Piso 2 (direita)"],["tergip-3-15",3,"rampa","Esteira rolante (esquerda)"],["tergip-3-16",3,"rampa","Esteira rolante (direita)"],["tergip-3-17",3,"rampa","Vão da rampa"],["tergip-3-18",3,"wc","Sanitário feminino"]]},"sao-benedito":{"nome":"Terminal São Benedito","multi":false,"pisos":{"1":"Planta"},"ambientes":[["sao-benedito-1-0",1,"plataforma","Plataforma Alimentadora 1"],["sao-benedito-1-1",1,"plataforma","Plataforma Alimentadora 2"],["sao-benedito-1-2",1,"plataforma","Plataforma Alimentadora 3"],["sao-benedito-1-3",1,"plataforma","Plataforma Alimentadora 4"],["sao-benedito-1-4",1,"plataforma","Plataforma Troncal 1"],["sao-benedito-1-5",1,"plataforma","Plataforma Troncal 2"],["sao-benedito-1-6",1,"plataforma","Plataforma Troncal 3"],["sao-benedito-1-7",1,"plataforma","Plataforma Troncal 4"],["sao-benedito-1-8",1,"plataforma","Plataforma Troncal 5"],["sao-benedito-1-9",1,"plataforma","Plataforma Troncal 6"],["sao-benedito-1-10",1,"acesso","Acesso às plataformas troncais 3 e 4"],["sao-benedito-1-11",1,"acesso","Acesso às plataformas troncais 2 e 5 (oeste)"],["sao-benedito-1-12",1,"acesso","Acesso às plataformas troncais 2 e 5 (leste)"],["sao-benedito-1-13",1,"acesso","Acesso às plataformas troncais 1 e 6"],["sao-benedito-1-14",1,"faixa","Faixa de pedestres 1"],["sao-benedito-1-15",1,"faixa","Faixa de pedestres 2"],["sao-benedito-1-16",1,"estacionamento","Estacionamento de ônibus"],["sao-benedito-1-17",1,"servico","Prédio administrativo"],["sao-benedito-1-18",1,"servico","Área pavimentada junto à portaria"],["sao-benedito-1-19",1,"circulacao","Pistas de circulação dos ônibus"],["sao-benedito-1-20",1,"circulacao","Retorno de ônibus (oeste)"],["sao-benedito-1-21",1,"circulacao","Retorno de ônibus (leste)"]]},"morro-alto":{"nome":"Terminal Morro Alto","multi":false,"pisos":{"1":"Planta"},"ambientes":[["morro-alto-1-0",1,"plataforma","Plataforma Alimentadora 1"],["morro-alto-1-1",1,"plataforma","Plataforma Alimentadora 2"],["morro-alto-1-2",1,"plataforma","Plataforma Alimentadora 3"],["morro-alto-1-3",1,"plataforma","Plataforma Alimentadora 4"],["morro-alto-1-4",1,"plataforma","Plataforma Troncal 1"],["morro-alto-1-5",1,"plataforma","Plataforma Troncal 2"],["morro-alto-1-6",1,"plataforma","Plataforma Troncal 3"],["morro-alto-1-7",1,"plataforma","Plataforma Troncal 4"],["morro-alto-1-8",1,"circulacao","Pista 1"],["morro-alto-1-9",1,"circulacao","Pista 2"],["morro-alto-1-10",1,"circulacao","Pista 3"],["morro-alto-1-11",1,"circulacao","Pista 4"],["morro-alto-1-12",1,"faixa","Faixa de pedestres 1"],["morro-alto-1-13",1,"acesso","Acesso às plataformas troncais (oeste)"],["morro-alto-1-14",1,"acesso","Acesso às plataformas troncais (leste)"],["morro-alto-1-15",1,"servico","Prédio administrativo"],["morro-alto-1-16",1,"estacionamento","Vagas de estacionamento"],["morro-alto-1-17",1,"circulacao","Entrada/saída oeste (Rua Dois)"],["morro-alto-1-18",1,"circulacao","Entrada/saída leste (Rua Dois)"],["morro-alto-1-19",1,"estacionamento","Estacionamento da escola"],["morro-alto-1-20",1,"faixa","Calçada da entrada/saída oeste"]]},"justinopolis":{"nome":"Terminal Justinópolis","multi":false,"pisos":{"1":"Planta"},"ambientes":[["justinopolis-1-0",1,"plataforma","Plataforma 1 – alimentadora"],["justinopolis-1-1",1,"plataforma","Plataforma 2 – troncal"],["justinopolis-1-2",1,"plataforma","Plataforma 3 – alimentadora"],["justinopolis-1-3",1,"plataforma","Plataforma 4 – troncal (ilha sul)"],["justinopolis-1-4",1,"plataforma","Plataforma 5 – alimentadora (ilha sul)"],["justinopolis-1-5",1,"plataforma","Plataforma 4 – troncal (ilha norte)"],["justinopolis-1-6",1,"plataforma","Plataforma 5 – alimentadora (ilha norte)"],["justinopolis-1-7",1,"plataforma","Plataforma 5 – alimentadora (trecho curto)"],["justinopolis-1-8",1,"faixa","Faixa de pedestres 1"],["justinopolis-1-9",1,"servico","Prédio administrativo e lojas (sul)"],["justinopolis-1-10",1,"servico","Prédio administrativo e lojas (norte)"],["justinopolis-1-11",1,"verde","Área verde – canteiro"],["justinopolis-1-12",1,"estacionamento","Estacionamento"],["justinopolis-1-13",1,"estacionamento","Vagas destacadas em azul"],["justinopolis-1-14",1,"circulacao","Entrada"],["justinopolis-1-15",1,"circulacao","Saída"],["justinopolis-1-16",1,"circulacao","Pista de circulação 1"],["justinopolis-1-17",1,"circulacao","Pista de circulação 2"],["justinopolis-1-18",1,"circulacao","Pista de circulação 3"],["justinopolis-1-19",1,"circulacao","Pista de circulação 4"]]},"ibirite":{"nome":"Terminal Ibirité","multi":false,"pisos":{"1":"Planta"},"ambientes":[["ibirite-1-0",1,"plataforma","Plataforma 1"],["ibirite-1-1",1,"plataforma","Plataforma 2"],["ibirite-1-2",1,"plataforma","Plataforma 3"],["ibirite-1-3",1,"plataforma","Plataforma 4 – troncal"],["ibirite-1-4",1,"faixa","Faixa de pedestres 1"],["ibirite-1-5",1,"faixa","Faixa de pedestres 2"],["ibirite-1-6",1,"faixa","Faixa de pedestres 3"],["ibirite-1-7",1,"faixa","Faixa de pedestres 4"],["ibirite-1-8",1,"servico","Prédio do terminal"],["ibirite-1-9",1,"servico","Bicicletário"],["ibirite-1-10",1,"servico","Guarita"],["ibirite-1-11",1,"verde","Área verde – oeste"],["ibirite-1-12",1,"verde","Área verde – centro"],["ibirite-1-13",1,"estacionamento","Estacionamento (vagas inclinadas)"],["ibirite-1-14",1,"estacionamento","Área de armazenagem de ônibus (leste)"],["ibirite-1-15",1,"circulacao","Pista de retorno (oeste)"],["ibirite-1-16",1,"circulacao","Pista de circulação (sul)"],["ibirite-1-17",1,"circulacao","Avenida Renato Azeredo"],["ibirite-1-18",1,"circulacao","Sentido Barreiro"],["ibirite-1-19",1,"circulacao","Sentido Sarzedo"],["ibirite-1-20",1,"circulacao","Sentido Ibirité"],["ibirite-1-21",1,"estacionamento","Estacionamento externo (sudeste)"],["ibirite-1-22",1,"servico","Ponto de controle da entrada"],["ibirite-1-23",1,"circulacao","Saída de ônibus (junto à guarita)"],["ibirite-1-24",1,"acesso","Acesso de pedestres (avenida)"],["ibirite-1-25",1,"circulacao","Entrada de ônibus (noroeste)"],["ibirite-1-26",1,"circulacao","Via de acesso leste"],["ibirite-1-27",1,"circulacao","Via ao sul do terminal"],["ibirite-1-28",1,"servico","Caixa d’água"]]},"sarzedo":{"nome":"Terminal Sarzedo","multi":false,"pisos":{"1":"Planta"},"ambientes":[["sarzedo-1-0",1,"plataforma","Plataforma 1"],["sarzedo-1-1",1,"plataforma","Plataforma 2"],["sarzedo-1-2",1,"plataforma","Plataforma 3"],["sarzedo-1-3",1,"plataforma","Plataforma 4 – troncal"],["sarzedo-1-4",1,"faixa","Faixa de pedestres 1"],["sarzedo-1-5",1,"faixa","Faixa de pedestres 2"],["sarzedo-1-6",1,"faixa","Faixa de pedestres 3"],["sarzedo-1-7",1,"faixa","Faixa de pedestres 4"],["sarzedo-1-8",1,"servico","Prédio do terminal"],["sarzedo-1-9",1,"acesso","Acesso ao terminal"],["sarzedo-1-10",1,"rampa","Rampa de acesso (oeste)"],["sarzedo-1-11",1,"rampa","Rampa de acesso (leste)"],["sarzedo-1-12",1,"servico","Bicicletário"],["sarzedo-1-13",1,"servico","Guarita"],["sarzedo-1-14",1,"servico","Gerador"],["sarzedo-1-15",1,"verde","Área verde – oeste"],["sarzedo-1-16",1,"verde","Área verde – rotatória"],["sarzedo-1-17",1,"estacionamento","Estacionamento (norte)"],["sarzedo-1-18",1,"estacionamento","Estacionamento (oeste)"],["sarzedo-1-19",1,"estacionamento","Área de armazenagem de ônibus"],["sarzedo-1-20",1,"servico","Área para expansão"],["sarzedo-1-21",1,"circulacao","Rotatória de retorno"],["sarzedo-1-22",1,"circulacao","Entrada de ônibus (portão da guarita)"],["sarzedo-1-23",1,"circulacao","Saída de ônibus (portão da guarita)"]]}};
// Corredores e halls da TERGIP (piso, iluminação, lixeiras, sinalização)
AMBIENTES['tergip'].ambientes.push(...[["tergip-1-60", 1, "corredor", "Calçada 1"], ["tergip-1-61", 1, "corredor", "Calçada 2"], ["tergip-1-62", 1, "corredor", "Saguão 1"], ["tergip-1-63", 1, "corredor", "Saguão 2"], ["tergip-1-64", 1, "corredor", "Saguão 3"], ["tergip-2-66", 2, "corredor", "Corredor 1"], ["tergip-2-67", 2, "corredor", "Corredor 2.1"], ["tergip-2-68", 2, "corredor", "Hall 1.1"], ["tergip-2-69", 2, "corredor", "Hall 2"], ["tergip-2-70", 2, "corredor", "Hall 3"], ["tergip-3-19", 3, "corredor", "Corredor 1"], ["tergip-3-20", 3, "corredor", "Corredor 2"]]);
// Trechos do Corredor 2 e do Hall 1 (cortes entre as escadas C/D e E/F)
AMBIENTES['tergip'].ambientes.push(...[["tergip-2-71", 2, "corredor", "Corredor 2.2"], ["tergip-2-72", 2, "corredor", "Corredor 2.3"], ["tergip-2-73", 2, "corredor", "Hall 1.2"], ["tergip-2-74", 2, "corredor", "Hall 1.3"]]);
// Piso 3: sanitários separados e corredores oeste/leste do vão
AMBIENTES['tergip'].ambientes.push(...[["tergip-3-21", 3, "wc", "Sanitário masculino"], ["tergip-3-22", 3, "wc", "Sanitário PCD"], ["tergip-3-23", 3, "corredor", "Corredor 3"], ["tergip-3-24", 3, "corredor", "Corredor 4"]]);
// Áreas verdes desenhadas no mapa que passaram a ser clicáveis (jardinagem)
AMBIENTES['morro-alto'].ambientes.push(...[["morro-alto-1-21",1,"verde","Área verde – talude norte e leste"], ["morro-alto-1-22",1,"verde","Área verde – sul (Rua Dois)"]]);
AMBIENTES['sao-benedito'].ambientes.push(...[["sao-benedito-1-22",1,"verde","Área verde – talude de corte"]]);

// Sanitários: cada um vira um ponto próprio (masculino, feminino, acessível) com só os itens de banheiro
const SAN_M=['Banheiro de uso geral','Lavatórios (pias)','Mictórios','Espelhos / janelas','Portas dos sanitários','Condições do ambiente'];
const SAN_F=['Banheiro de uso geral','Lavatórios (pias)','Espelhos / janelas','Portas dos sanitários','Condições do ambiente'];
const SAN_A=['Banheiro acessível','Lavatórios (pias)','Espelhos / janelas','Portas dos sanitários','Condições do ambiente'];
const PREDIO=['Fachada','Paredes','Piso','Iluminação','Lixeiras','Extintor'];
const SERVICOS=['Condições gerais do ambiente de trabalho','Mobiliário','Refrigeradores, micro-ondas e pias'];
// Para cada ambiente do mapa: [categoria do mapa, regex do nome (opcional), itens repetidos em cada ambiente, itens únicos (só no primeiro ambiente que combinar)]
const REGRAS_MAPA=[
 ['plataforma',null,['Piso','Lixeiras','Bancos e assentos','Iluminação','Sinalização horizontal e tátil direcional','Vigas / pilastras / teto','Monitores','Extintor'],[]],
 ['acesso',/embarque|hall/i,['Escadaria, passeios ou rampas de acesso à plataforma','Catracas e acesso de cadeirante','Piso','Lixeiras','Iluminação','Bancos e assentos'],['Máquina de venda de bilhetes','Totem de informação e reclamações']],
 ['acesso',/plataforma|terminal/i,['Escadaria, passeios ou rampas de acesso à plataforma','Catracas e acesso de cadeirante'],['Máquina de venda de bilhetes','Totem de informação e reclamações']],
 ['acesso',/avenida|entrada principal/i,['Passeios e rampas de acesso'],[]],
 ['escada',/rolante/i,['Escada rolante'],[]],
 ['escada',null,['Escadaria, passeios ou rampas de acesso à plataforma'],[]],
 ['elevador',null,['Elevador'],[]],
 ['rampa',/esteira|rolante|^rampa \((esquerda|direita)\)$/i,['Escada rolante'],[]],
 ['rampa',/vão/i,[],[]],
 ['rampa',null,['Escadaria, passeios ou rampas de acesso à plataforma'],[]],
 ['bilheteria',null,['Guichês'],['Máquina de venda de bilhetes']],
 ['info',null,['Totem de informação e reclamações','Monitores'],[]],
 ['estacionamento',/caixa/i,['Guichê de pagamento do estacionamento'],[]],
 ['faixa',/calçada/i,['Passeios e rampas de acesso'],[]],
 ['faixa',null,['Sinalização horizontal e tátil direcional'],[]],
 ['verde',null,['Jardinagem'],[]],
 // Corredores e halls: o que se avalia em cada tipo de circulação
 ['corredor',/calçada/i,['Passeios e rampas de acesso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Bancos e assentos','Vigas / pilastras / teto'],[]],
 ['corredor',/saguão/i,['Piso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Bancos e assentos','Vigas / pilastras / teto','Paredes','Extintor'],[]],
 ['corredor',/^hall 1/i,['Piso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Bancos e assentos','Monitores','Vigas / pilastras / teto','Paredes','Extintor'],[]],
 ['corredor',/^hall 2/i,['Piso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Bancos e assentos','Monitores','Vigas / pilastras / teto','Paredes','Extintor'],[]],
 ['corredor',/^hall 3/i,['Piso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Bancos e assentos','Espelhos / janelas','Vigas / pilastras / teto','Paredes','Extintor'],[]],
 ['corredor',/hall/i,['Piso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Bancos e assentos','Vigas / pilastras / teto','Paredes','Extintor'],[]],
 ['corredor',null,['Piso','Sinalização horizontal e tátil direcional','Iluminação','Lixeiras','Vigas / pilastras / teto','Paredes','Extintor'],[]],
 ['servico',/bicicl/i,['Bicicletário ou paraciclo'],[]],
 ['servico',/prédio|administra/i,PREDIO,[...SERVICOS,'Bebedouros','Máquina de venda de bilhetes','Totem de informação e reclamações','Guichês','Catracas e acesso de cadeirante']],
];
// Mesmo elemento em pisos diferentes (TERGIP): ao vistoriar um, os outros ficam com o mesmo registro
const GRUPOS_MAPA=[
 ...'ABCDEFGH'.split('').map((x,i)=>[`tergip-1-${1+2*i}`,`tergip-2-${44+i}`]),            // escadas plataforma ↔ hall
 ['tergip-1-32','tergip-2-40','tergip-3-10'],['tergip-1-33','tergip-2-41'],['tergip-1-34','tergip-2-42','tergip-3-11'],['tergip-1-35','tergip-2-43','tergip-3-12'], // elevadores
 ['tergip-2-52','tergip-3-13'],['tergip-2-53','tergip-3-14'],                           // escadas hall ↔ Piso 3
 ['tergip-2-54','tergip-3-15'],['tergip-2-55','tergip-3-16']];                          // rampas com esteira rolante
const TIPOS_EXTRA_MAPA=['Condições gerais do ambiente de trabalho','Banheiros dos funcionários'];
// Monta a lista de itens de um terminal com mapa: [{ponto, tipo, mapaKey}]
function itensDoMapa(termId,ficha){
  const M=AMBIENTES[termId],permitidos=new Set([...FICHAS[ficha].flatMap(([p,ts])=>ts),...TIPOS_EXTRA_MAPA]);
  const equipe=FICHAS[ficha].find(([p])=>p==='Equipe')?.[1]||[];
  const usados=new Set(),out=[],pref=piso=>M.multi?M.pisos[piso]+' · ':'';
  const temWc=M.ambientes.some(a=>a[2]==='wc'),predio=M.ambientes.find(a=>a[2]==='servico'&&/prédio|administra/i.test(a[3]));
  const add=(ponto,tipos,key)=>{for(const t of tipos){if(!permitidos.has(t)||out.some(o=>o.mapaKey===key&&o.ponto===ponto&&o.tipo===t))continue;out.push({ponto,tipo:t,mapaKey:key});usados.add(t)}};
  // sanitários públicos: masculino, feminino e acessível (unissex), cada um com seus itens
  const sanit=(key,piso,nome)=>{const q=(nome.match(/\(([^)]*)\)/)||[])[1],suf=q&&!/feminino|masculino/i.test(q)?` (${q})`:'',p=pref(piso);
    const fem=/feminino/i.test(nome),mas=/masculino/i.test(nome),so=fem!==mas,extra=t=>usados.has(t)?[]:[t];
    if(/acessível|pcd/i.test(nome)&&!fem&&!mas){add(`${p}Sanitário PCD${suf}`,SAN_A,key);return}
    const chuv=so&&String(piso)==='1'?['Chuveiros']:[];   // chuveiros só nos sanitários do térreo
    if(mas||!fem)add(`${p}Sanitário masculino${suf}`,[...SAN_M,...chuv],key);
    if(fem||!mas)add(`${p}Sanitário feminino${suf}`,[...SAN_F,...extra('Fraldário'),...chuv],key);
    if(!(fem!==mas))add(`${p}Sanitário PCD${suf}`,SAN_A,key)};
  for(const [key,piso,cat,nome] of M.ambientes){
    if(cat==='wc'){sanit(key,piso,nome);continue}
    const r=REGRAS_MAPA.find(([c,re])=>c===cat&&(!re||re.test(nome)));if(!r)continue;
    const ponto=pref(piso)+nome;
    add(ponto,[...r[2],...r[3].filter(t=>!usados.has(t)&&!(temWc&&t==='Bebedouros'&&r===REGRAS_MAPA[REGRAS_MAPA.length-1]))],key);
    if(predio&&key===predio[0]){add(`${pref(piso)}Sanitário dos funcionários`,['Banheiros dos funcionários'],key);if(!temWc)sanit(key,piso,'')}
  }
  const gerais=[...permitidos].filter(t=>!usados.has(t)&&!equipe.includes(t)).map(t=>({ponto:'Geral do terminal',tipo:t,mapaKey:null}));
  out.unshift(...gerais);
  for(const g of GRUPOS_MAPA){const its=out.filter(o=>g.includes(o.mapaKey));const tipos=[...new Set(its.map(o=>o.tipo))];
    for(const t of tipos){const x=its.filter(o=>o.tipo===t);if(x.length>1)x.forEach(o=>o.grupo=`g-${g[0]}-${normTipo(t).replace(/[^a-z0-9]+/g,'-').slice(0,24)}`)}}
  return [...out,...equipe.map(t=>({ponto:'Equipe',tipo:t,mapaKey:null}))];
}

// Componentes dos blocos (marcados um a um: OK / com problema / não tem)
const CABINE=['Vaso sanitário','Assento / tampa','Descarga / registro','Suporte de papel higiênico','Porta e trinco','Divisória','Lixeira','Cabide'];
const COMPONENTES={
 'banheiro de uso geral':CABINE,
 'banheiro acessivel':[...CABINE,'Barras de apoio','Botão / alarme de emergência'],
 'banheiros dos funcionarios':CABINE,
 'lavatorios (pias)':['Cuba / pia','Torneira','Saboneteira','Papel toalha / secador','Espelho','Lixeira','Bancada'],
 'mictorios':['Mictório','Descarga / sensor','Divisória'],
 'fraldario':['Trocador','Saboneteira','Papel toalha','Lixeira']
};
// Defeitos padrão de cada componente (para dizer qual é o problema); o resto vai em "Outro"
const ERROS_COMP={
 'Vaso sanitário':['Entupido','Quebrado / trincado','Vazando','Sujo','Faltando'],
 'Assento / tampa':['Quebrado','Solto','Sujo','Faltando'],
 'Descarga / registro':['Não funciona','Vazando','Quebrado','Faltando'],
 'Suporte de papel higiênico':['Sem papel','Quebrado','Faltando'],
 'Porta e trinco':['Trinco quebrado','Não fecha','Porta danificada','Pichada'],
 'Divisória':['Danificada','Solta','Pichada','Suja'],
 'Lixeira':['Cheia','Sem saco','Quebrada','Faltando'],
 'Cabide':['Quebrado','Faltando'],
 'Barras de apoio':['Soltas','Quebradas','Enferrujadas','Faltando'],
 'Botão / alarme de emergência':['Não funciona','Danificado','Faltando'],
 'Cuba / pia':['Entupida','Vazando','Quebrada / trincada','Suja'],
 'Torneira':['Não funciona','Sem água','Vazando','Quebrada','Faltando'],
 'Saboneteira':['Sem sabão','Quebrada','Faltando'],
 'Papel toalha / secador':['Sem papel','Secador não funciona','Quebrado','Faltando'],
 'Papel toalha':['Sem papel','Quebrado','Faltando'],
 'Espelho':['Quebrado','Sujo','Pichado','Faltando'],
 'Bancada':['Danificada','Solta','Suja'],
 'Mictório':['Entupido','Vazando','Quebrado','Sujo'],
 'Descarga / sensor':['Não funciona','Vazando','Quebrado','Faltando'],
 'Trocador':['Quebrado','Sujo','Faltando']
};
// Defeitos padrão das unidades contadas (lixeiras, luminárias, bancos…), para dizer qual o problema das unidades com problema
const ERROS_QTD={
 'lixeiras':['Cheia','Sem saco','Quebrada','Suja','Faltando'],
 'iluminacao':['Lâmpada queimada','Piscando','Luminária quebrada','Sem difusor / proteção','Fiação exposta'],
 'bancos e assentos':['Quebrado','Solto','Sujo','Pichado','Enferrujado'],
 'extintor':['Vencido','Sem lacre','Despressurizado','Sem sinalização','Obstruído','Faltando'],
 'monitores':['Desligado','Tela quebrada','Informação errada','Sem sinal'],
 'catracas e acesso de cadeirante':['Travada','Não lê o cartão','Quebrada','Desligada','Acesso de cadeirante fechado'],
 'maquina de venda de bilhetes':['Fora de serviço','Não aceita pagamento','Tela quebrada','Sem bilhete / papel'],
 'totem de informacao e reclamacoes':['Desligado','Tela quebrada','Não funciona'],
 'guiches':['Fechado','Sem atendente','Danificado'],
 'bebedouros':['Sem água','Vazando','Sujo','Quebrado'],
 'chuveiros':['Sem água','Sem água quente','Vazando','Quebrado']
};
const ERROS_PADRAO=['Quebrado','Sujo','Não funciona','Faltando'];
// Itens com quantidade (total e quantos com problema) e a unidade contada
const QUANTIDADE={'banheiro de uso geral':'cabines','banheiro acessivel':'cabines','banheiros dos funcionarios':'cabines','lavatorios (pias)':'pias','mictorios':'mictórios',
 'lixeiras':'lixeiras','bancos e assentos':'assentos','extintor':'extintores','catracas e acesso de cadeirante':'catracas','monitores':'monitores',
 'maquina de venda de bilhetes':'máquinas','totem de informacao e reclamacoes':'totens','iluminacao':'luminárias','guiches':'guichês','bebedouros':'bebedouros','chuveiros':'chuveiros'};
