(function () {
  'use strict';

  const asOf = '13/07/2026 · 09:42 CEST';

  const accounts = [
    { id:'ES84••2350', name:'Cuenta patrimonial principal', product:'Nova Prime Wealth', currency:'EUR', native:1462840.31, eur:1462840.31, available:1459840.31, pending:3000, rate:1.85, status:'Operativa' },
    { id:'ES16••9184', name:'Cuenta operativa', product:'Operativa diaria ERP', currency:'EUR', native:418275.64, eur:418275.64, available:403225.64, pending:15050, rate:0.75, status:'Operativa' },
    { id:'GB29••4408', name:'International Settlement', product:'Cuenta multidivisa USD', currency:'USD', native:548722.91, eur:505184.20, available:496640.88, pending:8543.32, rate:2.10, status:'Operativa' },
    { id:'GB12••1772', name:'Sterling Reserve', product:'Cuenta multidivisa GBP', currency:'GBP', native:181946.30, eur:210387.55, available:206145.55, pending:4242, rate:2.30, status:'Operativa' },
    { id:'LU18••8081', name:'Liquidity Reserve EUR', product:'Reserva monetaria', currency:'EUR', native:311795.28, eur:311795.28, available:311795.28, pending:0, rate:2.42, status:'T+1' },
    { id:'ES52••6400', name:'Tax Reserve 2026', product:'Provisión fiscal', currency:'EUR', native:156000, eur:156000, available:107250, pending:48750, rate:1.20, status:'Restringida' },
    { id:'ES76••2209', name:'Collateral Account', product:'Cuenta de garantías', currency:'EUR', native:28035.79, eur:28035.79, available:12180.79, pending:15855, rate:0, status:'Garantía' },
    { id:'ES33••7714', name:'Cards Settlement', product:'Liquidación de tarjetas', currency:'EUR', native:50000, eur:50000, available:15017.84, pending:34982.16, rate:0, status:'Operativa' }
  ];

  const securitySeeds = [
    ['AAPL','Apple','Tecnología','NASDAQ','USD',260.81,81520.65,21.6,1.35],
    ['MSFT','Microsoft','Tecnología','NASDAQ','USD',404.88,115064.69,6.2,-0.22],
    ['NVDA','NVIDIA','Semiconductores','NASDAQ','USD',186.03,87250.65,9.6,0.66],
    ['AMZN','Amazon','Consumo','NASDAQ','USD',212.65,75528.03,18.5,-0.79],
    ['GOOGL','Alphabet','Tecnología','NASDAQ','USD',308.70,102779.47,17.8,0.54],
    ['META','Meta Platforms','Tecnología','NASDAQ','USD',654.86,63957.69,14.8,0.11],
    ['JPM','JPMorgan Chase','Finanzas','NYSE','USD',287.52,97214.35,8.7,-0.45],
    ['XOM','Exxon Mobil','Energía','NYSE','USD',151.58,71203.47,12.4,2.30],
    ['JNJ','Johnson & Johnson','Salud','NYSE','USD',242.99,68420.21,4.2,-0.28],
    ['ASML','ASML Holding','Semiconductores','EURONEXT','EUR',1184.20,124870.56,23.8,1.08],
    ['MC','LVMH','Consumo','EURONEXT','EUR',742.30,89320.22,-3.4,-0.62],
    ['SAP','SAP SE','Tecnología','XETRA','EUR',278.45,106780.20,18.6,0.84],
    ['SIE','Siemens','Industria','XETRA','EUR',242.80,75580.40,10.2,0.38],
    ['SAN','Banco Santander','Finanzas','BME','EUR',7.26,118450.42,29.1,1.12],
    ['IBE','Iberdrola','Utilities','BME','EUR',17.34,96740.28,16.4,0.44],
    ['ITX','Inditex','Consumo','BME','EUR',57.88,88425.64,11.8,-0.18],
    ['FER','Ferrovial','Industria','BME','EUR',52.42,71240.80,14.3,0.76],
    ['AIR','Airbus','Industria','EURONEXT','EUR',198.70,102840.10,19.7,0.91],
    ['NESN','Nestlé','Consumo','SIX','CHF',91.18,62480.55,-1.8,-0.34],
    ['NOVN','Novartis','Salud','SIX','CHF',108.40,75820.60,7.1,0.21],
    ['SHEL','Shell','Energía','LSE','GBP',31.84,93240.38,9.4,-0.31],
    ['AZN','AstraZeneca','Salud','LSE','GBP',142.16,105720.88,13.2,0.69],
    ['TSM','TSMC ADR','Semiconductores','NYSE','USD',286.40,128640.42,31.5,1.47],
    ['BABA','Alibaba','Consumo','NYSE','USD',154.22,54820.26,17.2,-0.83],
    ['7203','Toyota Motor','Industria','TSE','JPY',3314,84520.44,8.6,0.26],
    ['9984','SoftBank Group','Tecnología','TSE','JPY',14280,78640.18,26.2,1.72],
    ['CSPX','iShares Core S&P 500','ETF','LSE','USD',743.35,376678.44,11.7,0.68],
    ['VWCE','Vanguard FTSE All-World','ETF','XETRA','EUR',147.00,364073.79,9.4,0.42],
    ['EQQQ','Invesco Nasdaq-100','ETF','LSE','EUR',496.03,254810.96,14.9,1.01],
    ['UST30','US Treasury 4.50% 2030','Renta fija','OTC','USD',101.80,804928.98,2.9,-0.10],
    ['SPGB33','Bono España 3.15% 2033','Renta fija','SEND','EUR',104.69,706216.72,3.1,0.08],
    ['BUND34','Bund Alemania 2.40% 2034','Renta fija','EUREX','EUR',104.95,830944.77,2.4,-0.06],
    ['JPM-LV','JPMorgan EUR Liquidity','Monetario','FONDOS','EUR',102.51,596585.98,1.8,0.01],
    ['BGFGA','BlackRock Global Allocation','Fondo','FONDOS','EUR',65.93,473614.40,7.2,0.19],
    ['REIT-LOG','Merlin Logistics Basket','Alternativo','BME','EUR',51.97,357950.61,4.9,0.33],
    ['BIP','Brookfield Infrastructure','Alternativo','NYSE','USD',133.79,471462.99,10.7,0.52]
  ];

  const holdings = securitySeeds.map((s, index) => {
    const [symbol,name,sector,market,currency,price,value,ytd,day] = s;
    const qty = Math.max(1, Math.round(value / price));
    const cost = value / (1 + ytd / 100);
    return {
      id:`POS-${String(index + 1).padStart(4,'0')}`, symbol,name,sector,market,currency,
      price,value,qty,ytd,day,pnl:value-cost,avgCost:cost/qty,
      weight:0, account:index % 4 === 0 ? 'Mandato discrecional' : index % 4 === 1 ? 'Custodia internacional' : index % 4 === 2 ? 'Cartera estratégica' : 'Reserva táctica',
      risk:index % 5 === 0 ? 'Alto' : index % 3 === 0 ? 'Medio' : 'Moderado'
    };
  });
  const holdingsTotal = holdings.reduce((s,h)=>s+h.value,0);
  holdings.forEach(h => h.weight = h.value / holdingsTotal * 100);

  const markets = [
    {symbol:'IBEX',name:'IBEX 35',asset:'Índice',region:'España',price:15284.70,day:0.84,open:15152.40,high:15312.80,low:15118.20,volume:'€2,18B'},
    {symbol:'SPX',name:'S&P 500',asset:'Índice',region:'EE. UU.',price:7214.08,day:0.69,open:7168.10,high:7230.42,low:7152.30,volume:'$5,82B'},
    {symbol:'NDX',name:'Nasdaq 100',asset:'Índice',region:'EE. UU.',price:26784.88,day:1.14,open:26420.30,high:26840.10,low:26388.70,volume:'$7,14B'},
    {symbol:'DAX',name:'DAX 40',asset:'Índice',region:'Alemania',price:24912.40,day:0.42,open:24791.30,high:24988.50,low:24744.20,volume:'€4,01B'},
    {symbol:'GOLD',name:'Oro spot',asset:'Materia prima',region:'Global',price:2684.40,day:0.62,open:2668.40,high:2692.80,low:2661.30,volume:'312K'},
    {symbol:'SILVER',name:'Plata spot',asset:'Materia prima',region:'Global',price:31.84,day:1.18,open:31.42,high:32.01,low:31.28,volume:'96K'},
    {symbol:'BRENT',name:'Brent',asset:'Energía',region:'Global',price:78.26,day:-0.34,open:78.70,high:79.18,low:77.92,volume:'481K'},
    {symbol:'EURUSD',name:'EUR / USD',asset:'Divisa',region:'FX',price:1.0862,day:0.21,open:1.0838,high:1.0874,low:1.0829,volume:'$18,4B'},
    {symbol:'EURGBP',name:'EUR / GBP',asset:'Divisa',region:'FX',price:0.8648,day:-0.09,open:0.8656,high:0.8662,low:0.8639,volume:'£4,1B'},
    {symbol:'US10Y',name:'US Treasury 10Y',asset:'Renta fija',region:'EE. UU.',price:4.18,day:-0.03,open:4.21,high:4.23,low:4.16,volume:'$62B'},
    {symbol:'DE10Y',name:'Bund 10Y',asset:'Renta fija',region:'Alemania',price:2.64,day:0.02,open:2.62,high:2.66,low:2.61,volume:'€28B'},
    {symbol:'BTCUSD',name:'Bitcoin',asset:'Activo digital',region:'Global',price:118420,day:2.16,open:115880,high:119240,low:115420,volume:'$48,2B'}
  ];

  const transactionTemplates = [
    ['Transferencia emitida','Asesoría Jurídica Montclar SL','Tesorería','Ejecutada',-18450],
    ['Transferencia recibida','Estructura patrimonial familiar','Banca online','Abonada',125000],
    ['Compra de valores','Ejecución mercado internacional','Inversiones','Liquidada',-12840.55],
    ['Venta de valores','Rebalanceo táctico','Inversiones','Liquidada',16420.80],
    ['Cobro de dividendo','Distribución cartera global','Custodia','Abonada',1842.36],
    ['Ingreso de cupón','Renta fija soberana','Custodia','Abonada',2964.72],
    ['Pago con tarjeta','Liquidación corporativa','Tarjetas','Contabilizada',-624.18],
    ['Cambio de divisa','Conversión EUR/USD','Divisas','Ejecutada',-8500],
    ['Comisión de gestión','Mandato discrecional','Automático','Contabilizada',-1486.42],
    ['Adeudo domiciliado','Servicios recurrentes','Domiciliación','Pagado',-318.64],
    ['Abono de intereses','Remuneración de saldos','Automático','Abonada',742.19],
    ['Retención fiscal','Rendimientos de capital','Fiscalidad','Contabilizada',-568.27]
  ];
  const transactions = Array.from({length:240}, (_,i) => {
    const t=transactionTemplates[i % transactionTemplates.length];
    const d=new Date(2026,6,13,9,42); d.setDate(d.getDate()-Math.floor(i/7));
    const factor=.76+((i*19)%47)/100;
    return {id:`TRX-${20260713000-i}`,date:d.toLocaleDateString('es-ES'),time:`${String(8+(i%10)).padStart(2,'0')}:${String((i*7)%60).padStart(2,'0')}`,type:t[0],detail:t[1],channel:t[2],status:t[3],amount:Math.round(t[4]*factor*100)/100,account:accounts[i%accounts.length].id};
  });

  const portfolioHistory = [17.12,17.28,17.44,17.39,17.67,17.92,18.08,18.31,18.24,18.48,18.61,18.7649];
  const benchmarkHistory = [17.08,17.19,17.31,17.27,17.46,17.61,17.79,17.94,17.88,18.07,18.19,18.34];
  const cashflowIn = [184.2,176.8,201.4,192.6,218.9,246.7];
  const cashflowOut = [112.6,124.3,118.8,130.2,121.4,149.1];

  window.BANK_DATA = {
    asOf,
    client:{name:'Alexandre Pico Pérez',id:'CL-014472918',tier:'Private Banking',banker:'Marta Soler',office:'Madrid Private Banking'},
    totals:{netWorth:18764932.48,grossAssets:19482611.96,liabilities:717679.48,cash:3142518.77,portfolio:11214987.82,alternatives:4407425.89,ytd:7.46,dayPnl:42618.74,unrealizedPnl:571450.18},
    accounts,holdings,markets,transactions,portfolioHistory,benchmarkHistory,cashflowIn,cashflowOut,
    cards:[
      {name:'HSBC Premier World Elite',type:'Crédito',last4:'4812',limit:60000,used:12840.28,next:18420.16,status:'Activa'},
      {name:'HSBC Corporate Platinum',type:'Crédito corporativo',last4:'7729',limit:90000,used:16561.88,next:16561.88,status:'Activa'},
      {name:'Private Debit',type:'Débito',last4:'1634',limit:15000,used:5580.42,next:0,status:'Activa'}
    ],
    documents:Array.from({length:36},(_,i)=>({id:`DOC-${String(i+1).padStart(3,'0')}`,date:new Date(2026,6,13-i*5).toLocaleDateString('es-ES'),type:['Extracto','Informe de cartera','Fiscal','Contrato','Mercados','Comunicación'][i%6],name:['Posición consolidada','Informe mensual de inversiones','Certificado de retenciones','Mandato de gestión','Estrategia trimestral','Comunicación del gestor'][i%6],period:['Julio 2026','Junio 2026','Segundo trimestre','Vigente','T3 2026','13/07/2026'][i%6],status:i%7===0?'Firma pendiente':'Disponible'})),
    loans:[
      {name:'Línea Lombard EUR',balance:486500,limit:1500000,rate:3.12,maturity:'Revisión 12/02/2027',ltv:18.7},
      {name:'Mortgage Prime',balance:168240.75,limit:540000,rate:2.35,maturity:'15/09/2041',ltv:22.4},
      {name:'Corporate Flex',balance:62938.73,limit:250000,rate:3.88,maturity:'Revisión 12/02/2027',ltv:0}
    ]
  };
})();
