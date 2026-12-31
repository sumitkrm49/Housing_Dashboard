const rb=document.getElementById("review");if(window.PORTAL&&window.PORTAL.reviewBuild)rb.hidden=false;
{
/* ===== RATES TABLE: update this block when circle rates, prices or charges change =====
   land, circ: Rs per sqm of land. pr, pc, pi: Rs per sqft of saleable area. edc, conv: Rs per sqm of plot.
   permit, idc: Rs per sqm of built-up area. A value left out is estimated, carried over, or asked from the user. */
const ACRE=4046.86,YD=.836127,gy=v=>Math.round(v/YD),ac=l=>Math.round(l*1e5/ACRE);
const L={sy:s=>'https://www.squareyards.com/'+s,edc:'https://tcpharyana.gov.in/Policy/EDC%20Rates%2014012026.pdf',edc2:'https://leadproio.com/edc-charges-haryana/',tr:'https://www.tribuneindia.com/news/haryana/gurugram-realty-hotspot-dwarka-expressway-belt-leads-with-67-per-cent-rise-in-circle-rates/',nn:'https://www.squareyards.com/blog/noida-circle-rate-hike-2026-impact-market-prices',fb:'https://www.bajajfinservmarkets.in/loans/home-loan/faridabad-circle-rates.html'};
const GDCRUP={base:1.5,ordMax:5.25,pfac:.4,ppfac:.8,pfLim:1,div:1,ecs:1.3,todBase:0,todMax:5.25,todPfac:.4,todEcs:1,todAppr:12};
/* State rule sets, from the dashboard */
const STATE={
 Delhi:{sd:6,rg:1,bs:7,appr:12,base:2,ordMax:2,pfac:0,ppfac:0,pfLim:0,div:0,ecs:1.15,todBase:4,todMax:5,todCharge:10000,todPfac:.2,todSub:1,todEcs:1,todAppr:2,mcdCmp:1,permit:500,edc:3000,conv:2000,ptax:150,tdrSh:0,tdrK:.078,tdrChg:0,cc:4200,bc:30000,bsSh:1,resSh:.75,instSh:.05,landK:2.73},
 UP:{sd:7,rg:1,bs:8,appr:12,...GDCRUP,permit:150,edc:2500,conv:1000,ptax:92.38,tdrSh:0,tdrK:.2,tdrChg:500,cc:3500,bc:28000,bsSh:.8,resSh:.7,instSh:.05,landK:1.3},
 Haryana:{sd:7,rg:0,bs:7,appr:12,base:1.75,ordMax:3,pfac:0,ppfac:0,pfLim:0,div:0,ecs:1.85,todBase:0,todMax:3.5,todPfac:0,todEcs:1.22,todAppr:12,permit:110,edc:7500,conv:1500,ptax:50,tdrSh:1,tdrK:.375,tdrChg:1000,cc:3000,bc:28000,bsSh:.5,resSh:.7,instSh:.05,landK:1.25},
 Rajasthan:{sd:7.2,rg:1,bs:8.2,appr:12,base:2,ordMax:2,pfac:.2,ppfac:.4,pfLim:9,div:0,ecs:1.3,todBase:0,todMax:2,todPfac:.2,todEcs:1.3,todAppr:12,ptax:50,tdrSh:0,tdrK:.2,tdrChg:0,cc:2700,bc:28000,bsSh:.4,resSh:.7,instSh:.05,landK:1.28}};
const Z={hyper:{edc:ac(549.632),idc:625},high1:{edc:ac(494.669),idc:460},high2:{edc:ac(384.742),idc:460},med:{edc:ac(329.779),idc:320},low1:{edc:ac(274.816),idc:90},low2:{edc:ac(219.853),idc:90}};
const hr=(id,name,z,locs,x)=>({id,name,st:'Haryana',v:{...Z[z],...x},pub:['edc','idc'],locs:locs||[{n:'Any locality: enter your rates'}]});
const up=(id,name,locs,x)=>({id,name,st:'UP',v:x||{},locs:locs||[{n:'Any locality: enter your rates'}]});
const small={cc:2700,bsSh:.4};
const CITY=[
 {id:'delhi',name:'Delhi',st:'Delhi',v:{},locs:[
  {n:'Sarai Kale Khan RRTS',dash:1,v:{land:350000,circ:128000,pr:18000,pc:24000,pi:13500,tdrP:10000}},
  ...[['A',774000],['B',245520],['C',159840],['D',127680],['E',70080],['F',56640],['G',46200],['H',23280]].map(([k,c])=>({n:'Category '+k+' colony',v:{circ:c},note:'Circle rate for category '+k+' under the Delhi schedule in force since 2014. Confirm the colony’s category and any later revision with the Revenue Department.',src:[['Square Yards, Delhi–NCR circle rates (categories A and H)',L.sy('blog/delhi-ncr-circle-rate-trend')]]}))]},
 up('gzb','Ghaziabad',[{n:'Duhai Depot RRTS',dash:1,v:{land:40000,circ:30000,pr:7500,pc:10000,pi:5650,tdrP:6000}},{n:'Muradnagar or Modinagar: enter your rates'},{n:'Other locality: enter your rates'}]),
 up('hapur','Hapur',[{n:'Hapur city',dash:1,v:{land:14000,circ:11000,pr:4500,pc:7000,pi:3400,tdrP:4000,permit:100,edc:1500,ptax:6.13}}],{ordMax:3,pfLim:.5,todMax:3,...small}),
 up('meerut','Meerut',[
  {n:'Shatabdi Nagar',v:{circ:18000,pr:4153},note:'Circle rate: ₹18,000 per sq m, as proposed in May 2025. Home price: average asking price, Sept 2025.',src:[['Amar Ujala, proposed Meerut circle rates (May 2025)','https://www.amarujala.com/uttar-pradesh/meerut/circle-rate-of-rs-1-lakh-in-defence-colony-rs-22500-in-model-town-meerut-news-c-14-1-mrt1004-869247-2025-05-23'],['Square Yards, Partapur and Shatabdi Nagar',L.sy('property-rates/partapur-meerut')]]},
  {n:'Partapur (Meerut South)',v:{pr:5474},note:'Home price: average asking price. No circle rate with a clear unit was found; enter it.',src:[['Square Yards, Partapur',L.sy('property-rates/partapur-meerut')]]},
  {n:'Modipuram',v:{pr:2750},note:'Home price: average asking price, March 2026. No circle rate with a clear unit was found; enter it.',src:[['Square Yards, Meerut North',L.sy('property-rates/meerut-north')]]},
  {n:'Ganganagar',v:{circ:22500,pr:3254},note:'Circle rate ₹22,500 per sq m, reported Sept 2026; some plots there were auctioned at up to ₹85,000. Home price: average asking price.',src:[['Amar Ujala, Meerut plot auction (Sept 2026)','https://www.amarujala.com/uttar-pradesh/meerut/meerut-development-authority-auction-gangannagar-residential-plots-fetch-four-times-circle-rate-2026-09-15'],['Square Yards, Modipuram and Ganga Nagar',L.sy('property-rates/modipuram-meerut')]]}],{cc:3000,bsSh:.5}),
 up('noida','Noida',[
  {n:'Sectors 66, 102, 138–150',v:{circ:44500,land:67500,pr:11750},note:'Midpoints of published ranges: circle rate ₹41,500–47,500 and land ₹55,000–80,000 per sq m. Home price is the city average, March 2026. These are residential-plot rates; group housing land is listed much higher, so margins may be overstated.',src:[['Square Yards, Noida rates 2026',L.nn],['Square Yards, Noida home prices',L.sy('property-rates-in-noida')]]},
  {n:'Sectors 104, 107, 110, 168',v:{circ:58250,land:90000,pr:12628},note:'Midpoints of published ranges: circle rate ₹54,000–62,500 and land ₹70,000–1,10,000 per sq m. Home price is the Noida Expressway average. These are residential-plot rates; group housing land is listed much higher, so margins may be overstated.',src:[['Square Yards, Noida rates 2026',L.nn],['Square Yards, Noida Expressway home prices',L.sy('property-rates/noida-expressway')]]},
  {n:'Sectors 50, 51, 53',v:{circ:82000,land:110000,pr:11750},note:'Midpoints of published ranges: circle rate ₹78,000–86,000 and land ₹90,000–1,30,000 per sq m. Home price is the city average, March 2026. These are residential-plot rates; group housing land is listed much higher, so margins may be overstated.',src:[['Square Yards, Noida rates 2026',L.nn],['Square Yards, Noida home prices',L.sy('property-rates-in-noida')]]}],{base:3,ordMax:3.5,pfLim:.17,todMax:3.5}),
 up('gnoida','Greater Noida',[
  {n:'Alpha, Beta, Gamma, Delta',v:{circ:32000,pr:8094},note:'Circle rate for residential plots. Home price is the city average, March 2026. Group housing land may cost more, so margins may be overstated.',src:[['Square Yards, UP circle rates',L.sy('blog/circle-rate-in-up-crc')],['Square Yards, Greater Noida home prices',L.sy('property-rates-in-greater-noida')]]},
  {n:'Other locality: enter your rates'}],{base:3,ordMax:3.5,pfLim:.17,todMax:3.5}),
 up('baghpat','Baghpat',0,small),up('bsr','Bulandshahr and Khurja',0,small),up('mzn','Muzaffarnagar',0,small),up('shamli','Shamli',0,small),
 hr('ggn','Gurugram','hyper',[
  {n:'Sectors 104–115, Dwarka Expressway',v:{circ:gy(68063),pr:13912},note:'Circle rate: midpoint of ₹66,125–70,000 per sq yard in the 2026-27 list as proposed for residential plots. Other reports quote much higher figures, so check the final tehsil list. Home price: Dwarka Expressway average.',src:[['The Tribune, 2026-27 collector rates',L.tr],['Square Yards, Dwarka Expressway home prices',L.sy('property-rates/dwarka-expressway')]]},
  {n:'Sectors 63, 63A, 64, 67',v:{circ:gy(84825)},note:'Circle rate reported at ₹84,825 per sq yard. Enter the home price.',src:[['HexaHome, Gurugram circle rates 2026-27','https://www.hexahome.in/blog/guides/gurugram-circle-rates-2026-27/']]},
  {n:'Sectors 62, 65, 66, 69–72',v:{circ:gy(91000)},note:'Circle rate reported at ₹91,000 per sq yard. Enter the home price.',src:[['HexaHome, Gurugram circle rates 2026-27','https://www.hexahome.in/blog/guides/gurugram-circle-rates-2026-27/']]}],{cc:3500,bsSh:.8}),
 hr('fbd','Faridabad','high1',[
  {n:'Sector 16',v:{circ:gy(48500),pr:9100},note:'Circle rate ₹48,500 per sq yard for plots above 500 sq yards. Home price: average asking price, 2026.',src:[['Bajaj Finserv Markets, Faridabad collector rates 2026',L.fb],['Square Yards, Sector 16',L.sy('property-rates/-ector-16-faridabad')]]},
  {n:'Sector 14',v:{circ:gy(58000),pr:10450},note:'Circle rate ₹58,000 per sq yard for plots above 500 sq yards. Home price: average asking price, March 2026.',src:[['Bajaj Finserv Markets, Faridabad collector rates 2026',L.fb],['Square Yards, Sector 14',L.sy('property-rates/sector-14-faridabad')]]},
  {n:'Other locality: enter the circle rate',v:{pr:6575},note:'Home price: city average asking price, March 2026.',src:[['Square Yards, Faridabad',L.sy('property-rates-in-faridabad')]]}],{cc:3300,bsSh:.8}),
 {id:'snp',name:'Sonipat',st:'Haryana',v:{},locs:[{n:'Sonipat city',dash:1,v:{land:25000,circ:20000,pr:7000,pc:9000,pi:5250,tdrP:7500},note:'External development charge is the dashboard’s ₹7,500 per sq m. The 2026 schedule for Sonipat–Kundli works out to about ₹9,507, plus an infrastructure charge of ₹460 per sq m of floor area.',src:[['EDC and IDC rates 2026, by zone',L.edc2]]}]},
 hr('pnp','Panipat','high2',[{n:'Model Town',v:{circ:49500,pr:6150},note:'Circle rate ₹49,500 per sq m, reported Dec 2024; Model Town is among the costlier areas. Home price: city average, December 2025. The March 2026 figure (₹11,100) jumps 81% in one quarter and was not used.',src:[['The Tribune, Panipat collector rates (Dec 2024)','https://www.tribuneindia.com/news/haryana/state-to-rake-in-rs-15000-cr-with-hike-in-circle-rates/'],['Square Yards, Panipat',L.sy('property-rates-in-panipat')]]}]),
 hr('bhg','Bahadurgarh and Jhajjar','med'),hr('rtk','Rohtak','med',[{n:'Pump House Chowk to Jhajjar Railway',v:{circ:gy(24325),pr:6500},note:'Circle rate ₹24,325 per sq yard, as proposed for 2026-27. Home price: midpoint of a ₹4,500–8,500 city range.',src:[['The Tribune, 2026-27 collector rates','https://www.tribuneindia.com/news/haryana/buying-property-to-pinch-more-collector-rates-hiked-up-to-75-across-haryana/'],['2Bigha, Rohtak prices 2026','https://2bigha.ai/blogs/rohtak-real-estate']]}]),
 hr('rew','Rewari','med',[{n:'HUDA sectors, released land',v:{circ:gy(26400),pr:5589},note:'Circle rate ₹26,400 per sq yard, from the proposed 2026 list. Home price: average of only 21 listings.',src:[['Rewari collector rates 2026, Urban Local Bodies Haryana','https://property.ulbharyana.gov.in/Content/UserManuals/CollectorRate/Rewari/Rewari_CR_2026.pdf'],['Housing.com, Rewari','https://housing.com/price-trends/property-rates-for-buy-in-rewari_haryana-P5hpzp8ea5n0zxrnw']]}]),
 hr('pwl','Palwal','med',[{n:'Sector 12',v:{circ:gy(16560),pr:4725},note:'Circle rate for 2025, ₹16,560 per sq yard. Home price: midpoint of a ₹3,500–5,950 city range.',src:[['MyPalwal, Palwal circle rates','https://mypalwal.com/circle-rates/palwal'],['MyPalwal, 2026 price comparison','https://mypalwal.com/blog/palwal-vs-faridabad-property-investment-guide-2026']]},{n:'Sector 2',v:{circ:gy(32400),pr:4725},note:'Circle rate for 2025, ₹32,400 per sq yard. Home price: midpoint of a ₹3,500–5,950 city range.',src:[['MyPalwal, Palwal circle rates','https://mypalwal.com/circle-rates/palwal'],['MyPalwal, 2026 price comparison','https://mypalwal.com/blog/palwal-vs-faridabad-property-investment-guide-2026']]}]),hr('knl','Karnal','med'),hr('jnd','Jind','low1'),hr('bhw','Bhiwani and Charkhi Dadri','low1'),hr('mhg','Mahendragarh and Narnaul','low1'),hr('nuh','Nuh','low2'),
 {id:'bwd',name:'Bhiwadi',st:'Rajasthan',v:{},locs:[{n:'Developing UIT sectors',v:{land:gy(21500),pr:4050},note:'Land price: midpoint of a dealer’s ₹18,000–25,000 per sq yard range. Home price: average asking price, March 2026. The circle (DLC) rate is estimated because it is set colony by colony.',src:[['Bhiwadi plot rates, dealer guide','https://propertydealersinbhiwadi.com/plots-in-bhiwadi/'],['Square Yards, Bhiwadi',L.sy('property-rates-in-bhiwadi')]]}]},
 {id:'alw',name:'Alwar',st:'Rajasthan',v:{},locs:[{n:'Buddha Vihar',v:{circ:6390,pr:3450},note:'Circle rate: the UIT’s Nov 2026 auction reserve rate, used in place of the DLC rate. Home price: city average, March 2026.',src:[['Alwar UIT e-auction, Nov 2026','https://www.eauctionsindia.com/blog-details/uit-alwar-e-auction-residential-commercial-plots'],['Square Yards, Alwar',L.sy('property-rates-in-alwar')]]},{n:'Shalimar Nagar',v:{circ:12410,pr:3450},note:'Circle rate: the UIT’s Nov 2026 auction reserve rate, used in place of the DLC rate. Home price: city average, March 2026.',src:[['Alwar UIT e-auction, Nov 2026','https://www.eauctionsindia.com/blog-details/uit-alwar-e-auction-residential-commercial-plots'],['Square Yards, Alwar',L.sy('property-rates-in-alwar')]]}]},
 {id:'bhp',name:'Bharatpur',st:'Rajasthan',v:{},locs:[{n:'Any locality: enter your rates'}]}];
const RULE={
 Delhi:['General DCR: MPD-2047 (notified 20.08.2026), group housing FAR 2.0.','State ToD: base FAR 4.0 on a charge of ₹10,000 per sq m of floor area, then up to 5.0 at 20% of circle rate. The charge covers DJB, MCD sanction and conversion. Zone 500 m; plot of 2,000 sq m or more on an 18 m road.','MCD compensatory charge: 0.05–0.30% of circle rate on built-up area by use (MCD order, 05.12.2023).'],
 UP:['General DCR: Model Building Bye-laws 2025, group housing base FAR 1.50. Maximum 5.25 on 24–45 m roads and 3.00 on 12–24 m roads. The calculator assumes a 24–45 m road, except in Hapur.','Extra FAR: (area ÷ base FAR) × circle rate × 0.40, and 0.80 for premium FAR. Inside the ToD zone all extra FAR is at 0.40.','ToD zone: 1.5 km around RRTS stations. A special amenity fee applies to commercial use within 500 m.'],
 Haryana:['General DCR: Building Code 2017, group housing FAR 1.75, up to 3.0 with TDR.','State ToD: TOD Policy 2016, FAR 3.5 within 500 m and 2.5 from 500 to 800 m. The policy was written for metro corridors; confirm with DTCP that it covers this station.','Charge on extra ToD FAR: estimated pro rata from the EDC (EDC ÷ 1.75), because HSVP states that ToD charges are calculated on the basis of EDC. Confirm the notified rate with DTCP.','EDC and infrastructure development charge: 2026 group housing rates (400 persons per acre) for the town’s potential zone.'],
 Rajasthan:['A State ToD policy was reported in late 2025, but no ToD zone in the NCR districts could be confirmed, so the State ToD case equals the General DCR.','Base BAR 2.0 is an assumption. Check it against the Model Building Regulations 2025.','Betterment levy on extra BAR: 20% of the residential reserve rate, 40% for the premium band. The calculator uses the circle rate as the reserve rate.','Stamp duty 6% plus a 20% surcharge on the duty, and 1% registration.']};
const RSRC={Delhi:[],UP:[['UP Model Building Bye-laws 2025, overview','https://ldalucknow.in/wp-content/uploads/2025/07/UPMBBL-2025-Chapter-Overview-v3-2_250709_163935.pdf']],
 Haryana:[['EDC rates from 01.01.2026, DTCP Haryana',L.edc],['EDC and IDC rates 2026, by zone',L.edc2],['HSVP e-auction notice, basis of ToD charges','https://www.hsvphry.org.in/documents/home/news_updates/newsUpdate_202603031644_639081530701554522.pdf']],
 Rajasthan:[['Betterment levy, Rajnivesh','https://rajnivesh.rajasthan.gov.in/Uploads/bc57d073-990c-4859-96d2-836140e78c6a.pdf'],['Stamp duty, HomeFirst','https://homefirstindia.com/blog/article/stamp-duty-registration-charges-rajasthan']]};
const NOIDANOTE='Noida and Greater Noida follow their own building regulations. Group housing maximum FAR 3.5 is used, with an assumed base of 3.0. The Model Building Regulations 2026 approved in October 2026 remove the cap on roads of 45 m and wider once they take effect.';
/* ===== END OF RATES TABLE ===== */
/* ===== MODEL: calc() is the dashboard's own function, with a per-sqm ToD charge, an infrastructure charge and a charge breakdown added ===== */
const G0={yrs:4,debt:.5,rate:.11,prof:.04,cont:.05,cess:.01,mkt:.03,oh:.02,gstR:.05,gstC:.12,pass:50,unit:1200,hh:4.5,
 uB:20,uV:60,rad:500};
const glMid=a=>(a[0]+a[1])/2;
const GL={farTot:[4,7],upl:2,pfMax:1.5,tdrMax:1.5,pfRate:[.20,.40],pfDef:.25,amal:[.30,.50],tdrRatio:[1.5,2],tdrDef:2,park:[.30,.60],parkDef:.30,apprMonths:1.5,sdCut:.5,sunset:5,
 ifZone:[30,60],ifBelt:[80,150],cessRes:[10,15],cessCom:[20,25],cessBelt:[20,25],opPremium:[.5,.75],opBelt:.5,opZone:.25};
const C=1e7,SQ=10.764;let G={...G0};
const FISC0={pfDisc:0,tcDisc:0,waive:0,cSd:0,cPer:0,cEdc:0,cConv:0,cPt:0,cBsd:0,grant:0};
const LVC0={belt:0,mlvc:0,saf:.25,lvcYr:0,ifTod:glMid(GL.ifZone),ring:0,ifBelt:glMid(GL.ifBelt),cess:glMid(GL.cessBelt),cessZr:glMid(GL.cessRes),cessZc:glMid(GL.cessCom),mix:1};
const zeroOf=s=>({tod:0,upl:0,amal:0,landEq:0,F:s.ordMax,ecs:s.ecs,appr:s.appr,tdrSh:s.tdrSh,tdrR:1,asm:0,pfPct:s.todPfac,...FISC0,...LVC0});
const MCDCMP={resSmall:.0005,res:.001,psp:.002,com:.003,special:.01,smallPlot:250};
function calc(s,L){
 const g=G,area=s.area,tod=L.tod?1:0;
 const g3=tod&&L.upl>0,baseF=g3?Math.min(s.base+L.upl,L.F):tod&&s.todBase?s.todBase:s.base;
 // Scenario 3: the FAR cap must respect the separate purchasable-FAR and TDR caps.
 // The share split is applied to extra FAR, so each component must remain within its own cap.
 const tdrShare=Math.max(0,Math.min(1,L.tdrSh||0));
 const extraCap=g3?Math.min(
   tdrShare<1?GL.pfMax/(1-tdrShare):Infinity,
   tdrShare>0?GL.tdrMax/tdrShare:Infinity
 ):Infinity;
 const maxFar=g3?Math.min(GL.farTot[1],baseF+extraCap):L.F;
 const far=Math.min(L.req!=null?L.req:L.F,L.F,maxFar);
 const add=area*Math.max(0,far-baseF),tdrA=add*tdrShare,pf=add-tdrA,total=area*far;
 const res=total*s.resSh,ins=total*(s.instSh||0),com=Math.max(0,total-res-ins),sr=res*s.load*SQ,sc=com*s.load*SQ,si=ins*s.load*SQ,sale=sr+sc+si;
 const bas=total/100*L.ecs*32*s.bsSh;
 const rev=(sr*s.pr+sc*s.pc+si*(s.pi||0))/C;
 /* landEq: land is repriced so that land cost per sqft of saleable area equals Scenario 2 (FAR/Scenario 2 FAR), never below the base price */
 const refF=L.landEq?(inStateZ(s)?s.todMax:s.ordMax):0,landM=refF>0?Math.max(1,far/refF):1,landP=s.land*landM;
 const land=area*landP/C,duty=area*Math.max(landP,s.circ)*(s.sd+s.rg)/C,dutyC=duty*L.cSd;
 const div=g3?1:s.div?s.base:1;
 let pfFull=0,pfAct=0;
 if(tod){pfFull=(s.todRate?pf*s.todRate:pf*s.circ*s.todPfac/div)/C;pfAct=s.todRate&&!g3?pfFull:pf*s.circ*L.pfPct*(1-(L.amal||0))/div/C;}
 else if(s.pfac>0){const lim=area*s.pfLim*s.base,a1=Math.min(pf,lim),a2=Math.max(0,pf-lim);pfFull=pfAct=(a1*s.pfac+a2*s.ppfac)*s.circ/div/C;}
 const tcFull=tod&&!g3&&s.todCharge?area*s.todBase*s.todCharge/C:0,tcC=tcFull*L.tcDisc;
 const tdrBuy=L.tdrR?tdrA/L.tdrR*s.tdrP/C:0,util=tdrA*s.tdrChg/C,utilW=util*L.waive,netTdr=tdrBuy+util-utilW;
 const sub=tod&&!g3&&s.todSub;
 const pmA=sub?0:(total+bas)*s.permit/C,eA=sub?0:(area*s.edc+total*(s.idc||0))/C,cvA=sub?0:area*s.conv/C;
 const feeC=pmA*L.cPer+eA*L.cEdc+cvA*L.cConv,fees=pmA+eA+cvA-feeC;
 // MCD compensatory/regulatory charge: on proposed built-up area (FAR area + basement), use-weighted rate x circle rate.
 // In the Delhi ToD regime (Scenario 2) it is taken as covered by the MCD share of the single ToD charge.
 const cmpRate=(s.resSh*(area<=MCDCMP.smallPlot?MCDCMP.resSmall:MCDCMP.res)+(s.instSh||0)*MCDCMP.psp+Math.max(0,1-s.resSh-(s.instSh||0))*MCDCMP.com),
  cmpA=(sub||!s.mcdCmp)?0:(total+bas)*s.circ*cmpRate/C;
 const life=L.appr/12+g.yrs,pt=area*s.ptax*life/C,ptC=pt*L.cPt;
 const saf=L.safOn?(L.saf||0)*s.edc*area*(1-s.resSh)/C:0,pfSq=s.circ*L.pfPct/div/SQ,zr=L.ifAll?(L.ifRate||0):(L.mix?0:Math.max(0,Math.min(L.ifRate||0,(L.ifCap||1e9)-pfSq))),impact=zr*(L.ifAll?total:(pf+tdrA))*SQ/C+saf,cessR=(L.cess||0)/100*s.ptax*area*10/C;
 const k=1+g.prof+(s.cont!=null?s.cont:g.cont)+g.cess,above=total*SQ*s.cc/C,park0=bas*s.bc/C,hard=above+park0,conT=above*k,parkT=park0*k,tc=conT+parkT;
 const mk=rev*(g.mkt+g.oh);
 const finLand=land*g.debt*g.rate*life,finCon=tc*g.debt*g.rate*g.yrs/2;
 const buyerDuty=rev*(s.bsd+s.brg),buyerC=buyerDuty*L.cBsd,stampDev=buyerC*g.pass/100,grantAmt=L.grant*sale/C;
 const real=rev+stampDev+grantAmt;
 const farC=pfAct+tcFull-tcC+netTdr,chg=fees+cmpA+pt-ptC+impact;
 const cost=land+duty-dutyC+farC+chg+tc+mk+finLand+finCon,profit=real-cost;
 // Primary developer margin is profit divided by sales revenue. Adjusted receipts (sales + support)
 // remain separately available for cash-flow reporting, but are not the margin denominator.
 const margin=rev?profit/rev:0,adjustedMargin=real?profit/real:0;
 const eq=(land+duty-dutyC+farC+chg+tc)*(1-g.debt),roe=eq?profit/eq:0,roeA=roe<=-1?-1:Math.pow(1+roe,1/life)-1;
 const conc=dutyC+(pfFull-pfAct)+tcC+utilW+feeC+ptC+buyerC+grantAmt;
 const pub=duty-dutyC+pfAct+tcFull-tcC+util-utilW+fees+cmpA+pt-ptC+impact+hard*g.cess+buyerDuty-buyerC+(sr*s.pr*g.gstR+(sc*s.pc+si*(s.pi||0))*g.gstC)/C-grantAmt+cessR;
 const ps=x=>sale?x*C/sale:0,sh=tc?finCon/tc:0;
 return {ch:{duty:duty-dutyC,far:pfAct,tod:tcFull-tcC,tdrU:util-utilW,permit:pmA*(1-L.cPer),edc:eA*(1-L.cEdc),conv:cvA*(1-L.cConv),mcd:cmpA,ptax:pt-ptC,lvc:impact,cess:hard*g.cess,tdr:tdrBuy,bduty:buyerDuty-buyerC,gst:(sr*s.pr*g.gstR+(sc*s.pc+si*(s.pi||0))*g.gstC)/C},far,landM,landP:s.land*landM,sale,rev,real,cost,profit,margin,adjustedMargin,roeA,conc,pub,impact,
  st:{land:ps(land),duty:ps(duty-dutyC),hold:ps(finLand),con:ps(conT*(1+sh)),park:ps(parkT*(1+sh)),far:ps(farC),chg:ps(chg),sal:ps(mk),farP:ps(pfAct),todC:ps(tcFull-tcC),tdr:ps(netTdr),fee:ps(fees),cmp:ps(cmpA),ptx:ps(pt-ptC),lvc:ps(impact)},
  psReal:ps(real),psCost:ps(cost),psProfit:ps(profit),du:sr/g.unit,addF:add,farC,
  flow:{rev,gst:(sr*s.pr*g.gstR+(sc*s.pc+si*(s.pi||0))*g.gstC)/C,bduty:buyerDuty-buyerC,sup:stampDev+grantAmt,land:land+duty-dutyC+finLand,landDuty:duty-dutyC,con:conT*(1+sh),park:parkT*(1+sh),far:farC,tdrBuy,chg,mk,landP:land,fin:finLand+finCon,finLand,impact,tdf:pfAct+tcFull-tcC+util-utilW+impact,opSh:(pfAct+tcFull-tcC+util-utilW)*glMid(GL.opPremium)+impact*(L.ifAll?GL.opBelt:GL.opZone)}};
}
/* ===== PAGE ===== */
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nf=(v,d=0)=>(+v).toLocaleString('en-IN',{maximumFractionDigits:d}),cr=v=>(v<-.005?'−':'')+'₹'+Math.abs(v).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})+' Cr',pc=v=>(v<0?'−':'')+Math.abs(v*100).toFixed(1)+'%';
const DIST=[[500,'Within 500 m'],[800,'500–800 m'],[1500,'800 m–1.5 km'],[2000,'1.5–2 km'],[2500,'Beyond 2 km']],ZONE={Delhi:500,UP:1500,Haryana:800,Rajasthan:0};
const PK0={risk:2,pf:25,amal:40,park:30,sd:50,tdr:50,le:1},GK0={yrs:4,debt:50,rate:11};
const DEF=()=>({city:'gzb',loc:0,area:10000,unit:'m',dist:500,bench:'snp:0',view:2,bo:{},o:{},pk:{...PK0},gk:{...GK0}});
let S=DEF();const KEY='ncrTodCalc1',clone=o=>JSON.parse(JSON.stringify(o));
/* field: key, label, unit, land-area rate?, show-for */
const F={
 price:[['land','Land price (market)','₹/',1],['circ','Circle rate','₹/',1],['pr','Home sale price','₹/sq ft'],['pc','Shop and office sale price','₹/sq ft'],['pi','Institutional sale price','₹/sq ft']],
 stat:[['sdr','Stamp duty and registration on land','%'],['todCharge','ToD charge, on floor area','₹/',1,s=>s==='Delhi'],['tp','Extra FAR in ToD zone','% of circle rate',0,s=>s==='UP'||s==='Delhi'],['pp','Extra FAR, General DCR','% of circle rate',0,s=>s==='UP'||s==='Rajasthan'],['ppp','Premium FAR, General DCR','% of circle rate',0,s=>s==='UP'||s==='Rajasthan'],['todRate','Extra ToD FAR, on floor area','₹/',1,s=>s==='Haryana'],
  ['edc','Layout and external development, on plot','₹/',1],['idc','Infrastructure development, on floor area','₹/',1,s=>s==='Haryana'],['permit','Building permission, on built-up area','₹/',1],['conv','Land-use conversion, on plot','₹/',1],['ptax','Property tax, on plot, a year','₹/',1],['tdrP','TDR price, on floor area','₹/',1],['tdrChg','TDR utilisation charge','₹/',1],['bs','Stamp duty and registration paid by buyer','%']],
 rules:[['base','Base FAR','FAR'],['ordMax','Maximum FAR, General DCR','FAR'],['todMax','Maximum FAR, State ToD','FAR'],['ecs','Parking, General DCR','ECS/100 sq m'],['todEcs','Parking, State ToD','ECS/100 sq m'],['appr','Approval, General DCR','months'],['todAppr','Approval, State ToD','months']],
 cost:[['cc','Construction cost','₹/sq ft'],['bc','Basement cost','₹/sq m']]};
const ALL=[...F.price,...F.stat,...F.rules,...F.cost],TX={d:'Dashboard',p:'Published',e:'Estimated',c:'Carried over',r:'State rule',n:'Enter a value',z:'Not found, taken as nil',u:'Yours'};
const cityOf=id=>CITY.find(c=>c.id===id);
/* Work out every value for a site, with where it came from */
function site(cid,li,o,dist,area,bench){
 const c=cityOf(cid),l=c.locs[li]||c.locs[0],st=STATE[c.st],lv=l.v||{},v={...st,...c.v,...lv},g={},dash=c.locs.some(x=>x.dash),t=k=>g[k]||'n';
 v.sdr=st.sd+st.rg;v.tp=st.todPfac*100;v.pp=st.pfac*100;v.ppp=st.ppfac*100;
 ALL.forEach(([k])=>{g[k]=v[k]==null?'n':lv[k]!=null?(l.dash?'d':'p'):(c.pub||[]).includes(k)?'p':(l.dash||c.id==='delhi')?'d':'c';});
 for(const [k] of F.rules)g[k]='r';for(const k of ['sdr','bs','tp','pp','ppp','todCharge','tdrChg'])if(v[k]!=null)g[k]='r';
 if(c.id==='noida'||c.id==='gnoida')g.base='e';if(c.st==='Rajasthan')g.base='e';
 if(c.st==='Haryana'&&dist>500){v.todMax=2.5;v.todEcs=1.47;}
 const put=k=>{if(o[k]!=null){v[k]=o[k];g[k]='u';}};ALL.forEach(([k])=>put(k));
 const est=(k,x)=>{if(v[k]==null&&x!=null&&isFinite(x)){v[k]=x;g[k]='e';}};
 est('land',v.circ!=null?Math.round(v.circ*st.landK/100)*100:null);
 est('circ',v.land!=null&&g.land!=='e'?Math.round(v.land/st.landK/100)*100:null);
 est('pc',v.pr!=null?Math.round(v.pr*1.33/50)*50:null);est('pi',v.pr!=null?Math.round(v.pr*.75/50)*50:null);
 est('tdrP',v.circ!=null?Math.round(v.circ*st.tdrK/100)*100:null);
 if(c.st==='Haryana')est('todRate',Math.round(v.edc/1.75));
 for(const k of ['edc','permit','conv'])if(v[k]==null)g[k]='z';
 const need=['land','circ','pr'].filter(k=>v[k]==null);
 const m={load:1.3,...v,area,state:c.st,name:l.dash||!l.v?l.n:l.n,city:c.name,cont:.05,sd:v.sdr/100,rg:0,bsd:v.bs/100,brg:0,pfac:v.pp/100,ppfac:v.ppp/100,todPfac:v.tp/100,todCharge:v.todCharge||0,todRate:c.st==='Haryana'?v.todRate:0,tdrP:v.tdrP||0,edc:v.edc||0,permit:v.permit||0,conv:v.conv||0,idc:v.idc||0};
 const mx=bench?{resSh:.96,instSh:0}:{resSh:(o.res??st.resSh*100)/100,instSh:(o.ins??st.instSh*100)/100};/* non-ToD sites: 96% homes, as in the dashboard */
 return {c,l,g,need,m:{...m,...mx},v};
}
function run(){
 const s=site(S.city,S.loc,S.o,S.dist,S.area),r={s};G={...G0,yrs:S.gk.yrs,debt:S.gk.debt/100,rate:S.gk.rate/100,rad:S.dist};
 let [bc,bl]=S.bench.split(':');r.same=bc==='same';const b=r.same?s:site(bc,+bl,S.bo,2500,S.area,1);r.b=b;
 if(s.need.length||b.need.length)return r;
 const T=s.m,N=b.m,saf={ifRate:0,ifAll:0,safOn:T.state==='UP'&&S.dist<=500,saf:.25,cess:0};
 const small=S.area<2000&&(T.state==='Delhi'||T.state==='Haryana');r.small=small;
 r.inS=S.dist<=ZONE[T.state]&&!small;r.inM=S.dist<=800;r.belt=S.dist>800&&S.dist<=2000;
 const L1={...zeroOf(T),...saf},L2=r.inS?{...zeroOf(T),tod:1,F:T.todMax,ecs:T.todEcs,appr:T.todAppr,tdrSh:0,pfPct:T.todPfac,...saf}:L1,pk=S.pk;
 const L3=r.inM?{...zeroOf(T),tod:1,mlvc:1,landEq:pk.le?1:0,upl:GL.upl,F:GL.farTot[1],tcDisc:1,ecs:+(T.ecs*pk.park/100).toFixed(2),appr:GL.apprMonths,tdrSh:pk.tdr/100,tdrR:GL.tdrDef,pfPct:pk.pf/100,amal:pk.amal/100,cEdc:1,cPer:1,cSd:pk.sd/100,ifRate:0,ifAll:0,safOn:false,saf:0,cess:0}
  :r.belt?{...L2,ifRate:glMid(GL.ifBelt),ifAll:1,safOn:false}:L2;
 /* land reprices against the State ToD FAR inside the ToD zone, General DCR FAR otherwise */
 const c3=calc3(T,L3,r.inS?T.todMax:T.ordMax);
 r.n=calc(N,{...zeroOf(N),ifRate:0,ifAll:0,safOn:r.same&&saf.safOn,saf:.25,cess:0});
 r.x=[calc(T,L1),calc(T,L2),c3];r.L=[L1,L2,L3];r.t=Math.max(0,r.n.margin)+S.pk.risk/100;/* a loss-making comparison site counts as zero, since nobody would build there */return r;
}
const inStateZ=s=>s._in;function calc3(T,L,ref){return calc({...T,_in:true,todMax:ref},L);}
const yd=()=>S.unit==='y',toUi=(v,rate)=>rate&&yd()?v*YD:v,fromUi=(v,rate)=>rate&&yd()?v/YD:v,ul=()=>yd()?'sq yd':'sq m';
const inp=(id,lab,unit,val,tag,cls)=>`<label class="f" for="${id}"><span>${lab}<em class="tag ${cls||''}" style="font-style:normal" id="t_${id}">${tag||''}</em></span><span class="box${cls==='n'?' need':''}" id="b_${id}"><input id="${id}" inputmode="decimal" value="${val}"><i>${unit}</i></span></label>`;
const show=(k,v,rate)=>v==null?'':nf(toUi(v,rate),toUi(v,rate)<100?2:0);
const tcls=g=>({e:'e',z:'e',n:'n',u:'u'})[g]||'';
function fields(){
 const s=site(S.city,S.loc,S.o,S.dist,S.area),st=s.c.st;
 for(const grp of ['price','stat','rules','cost'])$(grp).innerHTML=F[grp].filter(f=>!f[4]||f[4](st)).map(([k,lab,u,rate])=>inp('f_'+k,lab,rate?u+ul():u,show(k,s.v[k],rate),TX[s.g[k]],tcls(s.g[k]))).join('')+(grp==='cost'?inp('g_yrs','Construction period','years',S.gk.yrs)+inp('g_rate','Interest rate','% a year',S.gk.rate)+inp('g_debt','Share funded by debt','%',S.gk.debt):'');
 $('plot').innerHTML=inp('p_area','Plot area',ul(),nf(yd()?S.area/YD:S.area,0))+inp('p_res','Homes, share of floor area','%',nf(s.m.resSh*100,1))+inp('p_ins','Institutional, share of floor area','%',nf(s.m.instSh*100,1));
 $('pack').innerHTML=inp('k_pf','Purchasable FAR price (guideline 20–40)','% of circle rate',S.pk.pf)+inp('k_amal','Discount for amalgamated plots (30–50, or 0)','%',S.pk.amal)+inp('k_park','Parking, share of General DCR norm (30–60)','%',S.pk.park)+inp('k_sd','Stamp duty concession on land (assumed)','%',S.pk.sd)+inp('k_tdr','Extra FAR taken as TDR','%',S.pk.tdr)+inp('k_risk','Risk premium over non-ToD margin','% points',S.pk.risk)+
  `<label class="f" for="k_le"><span>Land price when FAR rises</span><select id="k_le"><option value="1">Rises with FAR</option><option value="0">Stays the same</option></select></label>`;$('k_le').value=S.pk.le;
 $('note').innerHTML='';
}
function pickers(){
 const by={};CITY.forEach(c=>(by[c.st]??=[]).push(c));
 $('city').innerHTML=Object.entries(by).map(([k,a])=>`<optgroup label="${k==='UP'?'Uttar Pradesh':k}">${a.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</optgroup>`).join('');$('city').value=S.city;
 $('loc').innerHTML=cityOf(S.city).locs.map((l,i)=>`<option value="${i}">${esc(l.n)}</option>`).join('');$('loc').value=S.loc;
 const bs=Object.entries(by).map(([k,a])=>`<optgroup label="${k==='UP'?'Uttar Pradesh':k}">${a.flatMap(c=>c.locs.map((l,i)=>{const nd=site(c.id,i,{},2500,1e4,1).need.length,any=/enter/i.test(l.n);if(any&&c.locs.length>1&&!l.v)return '';return `<option value="${c.id}:${i}">${esc(any&&!l.v?c.name:l.n.startsWith(c.name)?l.n:c.name+', '+l.n.replace(/:.*/,''))}${nd?' (enter prices)':''}</option>`;})).join('')}</optgroup>`).join('');
 $('bench').innerHTML='<option value="same">Same site, General DCR</option>'+bs;$('bench').value=S.bench;benchFields();
 $('dist').innerHTML=DIST.map(([v,n])=>`<button type="button" data-d="${v}" aria-pressed="${v===S.dist}">${n}</button>`).join('');
 document.querySelectorAll('#unit button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===S.unit));
}
const BF=['land','circ','pr'],bsite=()=>{const [c,l]=S.bench.split(':');return c==='same'?null:site(c,+l,S.bo,2500,S.area,1);};
function benchFields(){const b=bsite();$('bf').innerHTML=b?F.price.filter(f=>BF.includes(f[0])).map(([k,lab,u,rate])=>inp('n_'+k,lab,rate?u+ul():u,show(k,b.v[k],rate),TX[b.g[k]],tcls(b.g[k]))).join(''):'';}
function benchSync(){const b=bsite();if(!b)return $('bn').textContent='The same plot, without any ToD rules.';
 F.price.forEach(([k,,,rate])=>{const e=$('n_'+k);if(!e)return;const g=b.g[k];$('t_n_'+k).textContent=TX[g];$('t_n_'+k).className='tag '+tcls(g);$('b_n_'+k).className='box'+(g==='n'?' need':'');if(g!=='u'&&document.activeElement!==e)e.value=show(k,b.v[k],rate);});
 $('bn').textContent=(b.l.note||(b.l.dash?'Dashboard values, provisional.':'No published prices are loaded for this place. Enter the circle rate or land price, and the home price.'))+' General DCR, 96% homes, same plot size.';}
const NM=['General DCR','State ToD rules','Model ToD package'];
const ICON={
 house:'<path d="M-9 1 L0 -8 L9 1 M-6 -1 V8 H6 V-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><rect x="-2" y="3" width="4" height="5" fill="currentColor"/>',
 coin:'<circle r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M-3.5 -4 H4 M-3.5 -1 H4 M-3.5 -4 C2 -4 2 2 -3 2 L3.5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
 tower:'<rect x="-6" y="-9" width="12" height="17" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M-3 -5 H-1 M1 -5 H3 M-3 -1 H-1 M1 -1 H3 M-3 3 H-1 M1 3 H3" stroke="currentColor" stroke-width="1.6"/>',
 bank:'<path d="M-9 -2 L0 -8 L9 -2 Z M-7 -1 V6 M-2.5 -1 V6 M2.5 -1 V6 M7 -1 V6 M-9 7 H9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
 land:'<path d="M-9 6 L-3 -3 L1 2 L4 -2 L9 6 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="5" cy="-6" r="2" fill="currentColor"/>',
 crane:'<path d="M-6 8 V-8 H8 M-6 -8 L-9 -4 M4 -8 V-1 M-9 8 H-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="2" y="-1" width="4" height="3" fill="currentColor"/>',
 train:'<rect x="-7" y="-8" width="14" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M-7 -2 H7 M-4 8 L-6 10 M4 8 L6 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="-3.5" cy="2" r="1.3" fill="currentColor"/><circle cx="3.5" cy="2" r="1.3" fill="currentColor"/>',
 fund:'<rect x="-8" y="-6" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M-8 -2 H8" stroke="currentColor" stroke-width="1.8"/><circle cx="4" cy="2.5" r="1.6" fill="currentColor"/>',
 people:'<circle cx="-3.5" cy="-4" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="4.5" cy="-3" r="2.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M-9 8 C-9 1 2 1 2 8 M3 8 C3 3 10 3 10 8" fill="none" stroke="currentColor" stroke-width="1.7"/>',
 leaf:'<path d="M-7 7 C-7 -5 3 -8 8 -8 C8 2 3 7 -7 7 Z M-7 7 L3 -3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
 clock:'<circle r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M0 -4.5 V0 L3.5 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 bolt:'<path d="M1 -9 L-6 2 H0 L-2 9 L6 -2 H0 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
};
const ico=(n,x,y,k,c)=>`<g transform="translate(${x},${y}) scale(${k})" style="color:${c||'var(--ink)'}">${ICON[n]}</g>`,isv=n=>`<svg class="ic" viewBox="-11 -11 22 22" aria-hidden="true">${ICON[n]}</svg>`,tint=(v,p)=>`color-mix(in srgb,var(--${v}) ${p}%,var(--panel))`,c1=v=>(v<-.05?'−':'')+'₹'+Math.abs(v).toLocaleString('en-IN',{maximumFractionDigits:1,minimumFractionDigits:1})+' Cr';
/* Gauge: the site against the non-ToD site and the bar */
function gauge(c,r){
 const m=c.margin*100,n=r.n.margin*100,t=r.t*100,lo=Math.min(0,Math.floor(Math.min(m,n)/10)*10),hi=Math.max(50,Math.ceil(Math.max(m,t)/10)*10),st=hi-lo>80?20:10,X=160,Y=150,R=104,a=v=>Math.PI*(1-(Math.min(hi,Math.max(lo,v))-lo)/(hi-lo)),pt=(v,q)=>[X+q*Math.cos(a(v)),Y-q*Math.sin(a(v))];
 const arc=(u,v,col)=>{if(v<=u)return '';const [x0,y0]=pt(u,R),[x1,y1]=pt(v,R);return `<path d="M${x0},${y0}A${R},${R} 0 0 1 ${x1},${y1}" stroke="${col}" stroke-width="28" fill="none"/>`;},nd=(v,q,col,w)=>{const [x,y]=pt(v,q);return `<line x1="${X}" y1="${Y}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;};
 let g=arc(lo,n,tint('k2',75))+arc(n,t,tint('k3',90))+arc(t,hi,tint('k5',90));
 for(let v=lo;v<=hi;v+=st){const [x,y]=pt(v,R+28);g+=`<text x="${x}" y="${y+4}" text-anchor="middle">${v}%</text>`;}
 g+=nd(n,R-22,'var(--k2)',4)+nd(m,R+8,'var(--ink)',5)+`<circle cx="${X}" cy="${Y}" r="9" fill="var(--ink)"/>`;
 return `<svg viewBox="0 0 320 166" role="img" aria-label="Gauge: this site ${m.toFixed(1)}%, non-ToD site ${n.toFixed(1)}%, needed ${t.toFixed(1)}%">${g}</svg><div class="rd"><span><i style="background:var(--ink)"></i><b>${pc(c.margin)}</b>This site</span><span><i style="background:var(--k2)"></i><b>${pc(r.n.margin)}</b>Non-ToD site</span></div><p class="hint">Orange zone: worse than the non-ToD site. Yellow: better, but not enough for the risk. Green: worth choosing.</p>`;
}
/* Same plot under three sets of rules: height follows FAR, depth follows parking */
function towers(s,r,names){
 const T=s.m,mf=Math.max(...r.x.map(x=>x.far)),com=Math.max(0,1-T.resSh-T.instSh);
 return r.x.map((x,i)=>{const H=200*x.far/mf,G=230,fl=Math.max(1,Math.round(x.far/.4)),e=r.L[i].ecs,cars=T.area*x.far/100*e,lev=x.far/100*e*32*T.bsSh,bh=Math.min(56,lev*17),part=[[com,'k4'],[T.instSh,'k3'],[T.resSh,'k1']];
  let g=`<rect x="0" y="${G}" width="260" height="70" fill="${tint('k3',22)}"/><rect x="38" y="${G}" width="184" height="${bh}" fill="${tint('ink',30)}"/>`;
  for(const X of [48,140]){let y=G;for(const [p,k] of part){const h=H*p;y-=h;g+=`<rect x="${X}" y="${y}" width="72" height="${h}" fill="var(--${k})"/>`;}
   for(let f=0;f<fl;f++){const yy=G-H+(f+.5)*H/fl;for(let w=0;w<5;w++)g+=`<rect x="${X+7+w*12.5}" y="${yy-2.5}" width="7" height="5" fill="var(--panel)" opacity=".8"/>`;}
   g+=`<rect x="${X+54}" y="${G-H}" width="18" height="${H}" fill="#0f1b33" opacity=".14"/>`;}
  if(bh>16)for(let q=0;q<6;q++)g+=`<g transform="translate(${50+q*28},${G+bh/2+2})"><rect x="0" y="-3" width="18" height="6" rx="2" fill="var(--panel)"/><rect x="4" y="-7" width="9" height="5" rx="1.5" fill="var(--panel)"/></g>`;
  g+=`<line x1="0" x2="260" y1="${G}" y2="${G}" stroke="var(--ink)" stroke-width="2"/><text x="130" y="${G-H-10}" text-anchor="middle" class="big">FAR ${x.far.toFixed(2)}</text>`;
  return `<figure class="${i===S.view?'on':''}"><svg viewBox="0 0 260 300" role="img" aria-label="${esc(names[i])}: FAR ${x.far.toFixed(2)}, about ${fl} floors">${g}</svg><figcaption><b>${esc(names[i])}</b><span>${nf(x.du)} homes</span><span>${nf(cars)} parking spaces</span><span>${nf(r.L[i].appr,1)} months to approve</span></figcaption></figure>`;}).join('');
}
/* Station rings: tap to move the site */
function rings(T,r){
 const k=.1,Z=[[2500,232,'var(--panel)'],[2000,200,tint('k3',28)],[1500,150,tint('k3',45)],[800,80,tint('k5',45)],[500,50,tint('k5',85)]],zs=ZONE[T.state],at={500:28,800:65,1500:115,2000:175,2500:216}[S.dist];
 let g='';Z.forEach(([d,R,f])=>{g+=d===2500?`<rect data-ring="2500" x="0" y="0" width="480" height="440" fill="${f}"/>`:`<circle data-ring="${d}" cx="240" cy="220" r="${R}" fill="${f}" stroke="var(--line)"/>`;});
 if(zs)g+=`<circle cx="240" cy="220" r="${zs*k}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="7 5" pointer-events="none"/>`;
 [['500 m',50],['800 m',80],['1.5 km',150],['2 km',200]].forEach(([t,R])=>g+=`<text x="240" y="${220+R-5}" text-anchor="middle" class="hl">${t}</text>`);
 g+=`<circle cx="240" cy="220" r="17" fill="var(--head)" pointer-events="none"/>`+ico('train',240,220,1,'#fff');
 const A=-Math.PI/5,x=240+at*Math.cos(A),y=220+at*Math.sin(A);g+=`<g pointer-events="none"><path d="M${x},${y}c-5,-10 -13,-15 -13,-25a13,13 0 1 1 26,0c0,10 -8,15 -13,25z" fill="var(--bad)" stroke="var(--panel)" stroke-width="2"/><circle cx="${x}" cy="${y-25}" r="4.5" fill="var(--panel)"/><text x="${x}" y="${y-46}" text-anchor="middle" class="hl b">Your site</text></g>`;
 const z=r.inM?['Model ToD package applies','Highest FAR, least parking, approval in 45 days, and layout and permission fees waived.']:r.belt?['Influence belt','No package here. The site gains value from the station, so it pays a one-time fee of ₹115 per sq ft.']:['Outside the station’s influence','General DCR applies, with no concession and no belt fee.'];
 return `<svg viewBox="0 0 480 440" role="img" aria-label="Rings around the station at 500 m, 800 m, 1.5 km and 2 km with the site marked">${g}</svg><div><p><b>${z[0]}.</b> ${z[1]}</p><p class="hint">${zs?`The dashed line is the ${T.state==='UP'?'Uttar Pradesh':T.state} ToD zone${r.inS?', and the site is inside it':r.small?', but the plot is too small for it':', and the site is outside it'}.`:'No ToD zone in the Rajasthan NCR districts could be confirmed.'} Tap a ring to move the site.</p></div>`;
}
/* Money web. Construction excludes the interest on it, which goes to the banks, so the developer's outflows and profit add up to sales. */
function flows(x){const f=x.flow,fc=f.fin-f.finLand;return {rev:f.rev,tax:f.gst+f.bduty,land:f.landP+(f.tdrBuy||0),bld:f.con+f.park-fc,bank:f.fin,duty:f.landDuty,fees:f.chg-(f.impact||0),fund:f.tdf,op:f.opSh,sale:f.mk,profit:x.profit};}
function web(x){
 const f=flows(x),N={buy:[185,100,46,'people','k1','Home and shop buyers',f.rev+f.tax,'t'],land:[185,395,42,'land','k3','Landowners',f.land,'b'],dev:[440,255,74,'tower','k5'],bld:[290,520,40,'crane','k2','Builders and suppliers',f.bld,'b'],bank:[450,530,36,'coin','k4','Banks, interest',f.bank,'b'],sale:[605,510,34,'bolt','k4','Sales and overheads',f.sale,'b'],st:[700,90,44,'bank','k3','State and Centre',f.tax+f.duty,'t'],auth:[790,455,34,'bank','k3','Local authority',f.fees,'b'],fund:[680,265,40,'fund','k1','Station-area fund',f.fund,'b'],op:[850,180,30,'train','k1','Metro or RRTS',f.op,'b'],pub:[850,320,30,'leaf','k5','Footpaths, last mile',f.fund-f.op,'b'],stn:[62,248,28,'train','k1']};
 const E=[['buy','dev',f.rev,'Price'],['buy','st',f.tax,'GST and stamp duty'],['dev','land',f.land,'Land and TDR'],['dev','bld',f.bld,'Construction'],['dev','bank',f.bank,'Interest'],['dev','sale',f.sale,'Marketing'],['dev','st',f.duty,'Stamp duty on land'],['dev','auth',f.fees,'Fees and tax'],['dev','fund',f.fund,'FAR and ToD charges'],['fund','op',f.op,''],['fund','pub',f.fund-f.op,'']].filter(e=>e[2]>.005),mx=Math.max(...E.map(e=>e[2]));
 let p='',l='';for(const k of ['buy','land']){const [a,b,q]=N[k];p+=`<path d="M62,${b<248?218:278}Q62,${b} ${a-q-6},${b}" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="3 6"/>`;}
 l+=`<text x="62" y="296" text-anchor="middle" class="hl">Station lifts</text><text x="62" y="312" text-anchor="middle" class="hl">both values</text>`;
 E.forEach(([a,b,v,t])=>{const A=N[a],B=N[b],dx=B[0]-A[0],dy=B[1]-A[1],D=Math.hypot(dx,dy),ux=dx/D,uy=dy/D,w=Math.max(3,Math.sqrt(v/mx)*30),x0=A[0]+ux*A[2],y0=A[1]+uy*A[2],x1=B[0]-ux*(B[2]+3),y1=B[1]-uy*(B[2]+3),bend=t?26:0,qx=(x0+x1)/2-uy*bend,qy=(y0+y1)/2+ux*bend,d=`M${x0},${y0}Q${qx},${qy} ${x1},${y1}`;
  p+=`<path d="${d}" fill="none" stroke="var(--${B[4]})" stroke-width="${w}" opacity=".55"/><path class="mv" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="1 11" stroke-linecap="round"/>`;
  if(t){const lx=.25*x0+.5*qx+.25*x1,ly=.25*y0+.5*qy+.25*y1,W=t.length*7+14;l+=`<rect x="${lx-W/2}" y="${ly-11}" width="${W}" height="22" rx="11" fill="var(--panel)" stroke="var(--line)"/><text x="${lx}" y="${ly+4.5}" text-anchor="middle">${t}</text>`;}});
 let n='';Object.entries(N).forEach(([k,[a,b,q,i,col,t,v,pos]])=>{if(t&&v<.005)return;n+=`<circle cx="${a}" cy="${b}" r="${q}" fill="${tint(col,35)}" stroke="var(--${col})" stroke-width="3"/>`;
  if(k==='dev')n+=ico(i,a,b-32,1.7)+`<text x="${a}" y="${b+8}" text-anchor="middle" class="hd">Developer</text><text x="${a}" y="${b+30}" text-anchor="middle" class="big">${c1(Math.abs(f.profit))}</text><text x="${a}" y="${b+48}" text-anchor="middle">${f.profit<0?'loss':'kept as profit'}</text>`;
  else{n+=ico(i,a,b,q/21);if(t){const y=pos==='t'?b-q-26:b+q+18;n+=`<text x="${a}" y="${y}" text-anchor="middle" class="hd">${t}</text><text x="${a}" y="${y+17}" text-anchor="middle" class="hd v">${c1(v)}</text>`;}}});
 const row=(i,t,v,col)=>`<div class="fr">${isv(i)}<span>${t}</span><b>${c1(v)}</b><i style="width:${Math.max(1,Math.abs(v)/f.rev*100)}%;background:var(--${col})"></i></div>`;
 return `<svg class="wide" viewBox="0 0 930 625" role="img" aria-label="Money flows between buyers, developer, landowners, builders, banks and government">${p}${n}${l}</svg><div class="phone"><h3>Developer receives</h3>${row('people','From home and shop buyers',f.rev,'k1')}<h3>Developer pays</h3>${[['land','Landowners, for land and TDR',f.land,'k3'],['crane','Builders and suppliers',f.bld,'k2'],['coin','Banks, interest',f.bank,'k4'],['bolt','Sales and overheads',f.sale,'k4'],['bank','State, stamp duty on land',f.duty,'k3'],['bank','Local authority, fees and tax',f.fees,'k3'],['fund','Station-area fund, FAR and ToD charges',f.fund,'k1']].filter(q=>q[2]>.005).map(q=>row(...q)).join('')}<h3>${f.profit<0?'Developer loses':'Developer keeps'}</h3>${row('tower',f.profit<0?'Loss':'Profit',f.profit,f.profit<0?'k2':'k5')}<p class="hint">Buyers also pay ${c1(f.tax)} in GST and stamp duty.</p></div>`;
}
/* 100 coins */
function coins(x){
 const f=flows(x),b=f.rev+f.tax,q=[['Land and TDR',f.land,'k1'],['Building work',f.bld,'k2'],['Government and station fund',f.tax+f.duty+f.fees+f.fund,'k3'],['Interest, sales and overheads',f.bank+f.sale,'k4'],['Developer’s profit',Math.max(0,f.profit),'k5']].map(e=>[...e,e[1]/b*100]);
 const tot=Math.round(q.reduce((a,e)=>a+e[3],0)),n=q.map(e=>Math.floor(e[3]));q.map((e,i)=>[e[3]-n[i],i]).sort((a,z)=>z[0]-a[0]).slice(0,Math.max(0,tot-n.reduce((a,v)=>a+v,0))).forEach(e=>n[e[1]]++);
 const cs=q.flatMap((e,i)=>Array(n[i]).fill(e[2]));
 return `<div class="cn" role="img" aria-label="${q.map(e=>`${e[0]} ₹${e[3].toFixed(1)}`).join(', ')}">${cs.map((k,i)=>`<i style="background:var(--${k})"${i>99?' class="ov"':''}>₹</i>`).join('')}</div><ul class="cl">${q.map(e=>`<li><i style="background:var(--${e[2]})"></i><span>${e[0]}</span><b>₹${e[3].toFixed(1)}</b></li>`).join('')}</ul>${f.profit<0?`<p class="hint">Costs are ₹${(-f.profit/b*100).toFixed(1)} more than buyers pay. Red-ringed coins are the shortfall.</p>`:''}`;
}
function steps(x,L,T){const f=flows(x);return [['land','Buy the land',c1(f.land-(x.flow.tdrBuy||0)),`₹${nf(toUi(x.landP,1))} per ${ul()}, plus ${c1(f.duty)} stamp duty`],['fund','Pay the charges',c1(f.fund+f.fees+(x.flow.tdrBuy||0)),'Extra FAR, TDR, layout, permission and property tax'],['clock','Get approval',nf(L.appr,1)+' months',L.appr<T.appr?`${nf(T.appr-L.appr,1)} months faster than the General DCR`:'The usual time under the General DCR'],['crane','Build',nf(S.gk.yrs,1)+' years',`${nf(x.du)} homes and ${nf(x.sale*(1-T.resSh))} sq ft of shops, offices and institutions`],['people','Sell',c1(f.rev),`Homes at ₹${nf(T.pr)} per sq ft`],['coin',f.profit<0?'Make a loss':'Keep the profit',c1(Math.abs(f.profit)),`${pc(x.margin)} of sales`]].map(q=>`<li>${isv(q[0])}<span>${q[1]}</span><b>${q[2]}</b><small>${q[3]}</small></li>`).join('');}
function picture(s,r,c,names,wh){
 $('tw').innerHTML=towers(s,r,names);$('rg').innerHTML=rings(s.m,r);$('wb').innerHTML=web(c);$('cn').innerHTML=coins(c);$('sp').innerHTML=steps(c,r.L[S.view],s.m);
 $('wn').textContent=`${wh}, ${names[S.view]}. Wider bands carry more money.`;
}
let LAST='';
function results(){
 const s=site(S.city,S.loc,S.o,S.dist,S.area),r=run(),T=s.m;benchSync();
 ALL.forEach(([k,,,rate])=>{const e=$('f_'+k);if(!e)return;const t=$('t_f_'+k),g=s.g[k];t.textContent=TX[g];t.className='tag '+tcls(g);$('b_f_'+k).className='box'+(g==='n'?' need':'');if(g!=='u'&&document.activeElement!==e)e.value=show(k,s.v[k],rate);});
 const com=1-T.resSh-T.instSh;$('com').textContent=com<-1e-9?'Shares add up to more than 100%. Reduce one.':`Shops and offices take the remaining ${nf(com*100,1)}%.`;
 $('psrc').textContent=s.l.note||(s.l.dash?'Market land and home prices are the dashboard’s provisional values, without a dated valuation. Check them before use.':'No published prices are loaded for this place. Enter the circle rate or the land price, and the home price.');
 const wh=s.l.dash?s.l.n+(s.l.n.startsWith(s.c.name)?'':', '+s.c.name):s.c.name,zone=ZONE[T.state];
 const w=[];if(r.small)w.push('State ToD rules need a plot of 2,000 sq m or more here, so the State ToD case uses the General DCR.');else if(S.dist>zone)w.push(zone?`This distance is outside the ${T.state} ToD zone (${zone>=1000?zone/1000+' km':zone+' m'}), so the State ToD case uses the General DCR.`:'No ToD zone in the Rajasthan NCR districts could be confirmed, so the State ToD case uses the General DCR.');
 if(S.dist>800)w.push(S.dist<=2000?'The Model ToD package stops at 800 m. Here the last case is the State case plus the influence-belt fee of ₹115 per sq ft.':'Beyond 2 km no ToD package or belt fee applies, so the last two cases are the same.');
 if(s.c.id==='noida'||s.c.id==='gnoida')w.push(NOIDANOTE);
 $('note').innerHTML=w.length?`<div class="warn">${w.map(esc).join('<br>')}</div>`:'';
 const R=RULE[T.state];$('rh').textContent=(T.state==='UP'?'Uttar Pradesh':T.state)+': '+wh;
 $('rl').innerHTML=R.map(x=>`<li>${esc(x)}</li>`).join('')+[...(s.l.src||[]),...RSRC[T.state],...(r.b&&!r.same&&r.b.c!==s.c?(r.b.l.src||[]).map(([n,u])=>['Non-ToD site: '+n,u]):[])].map(([n,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('');
 const ver=$('ver');
 if(!r.x||com<-1e-9){const nm={land:'land price',circ:'circle rate',pr:'home sale price'},mb=!s.need.length,nd=mb?r.b.need:s.need,wn=mb?r.b.c.name+', the non-ToD site':wh,q=nd.includes('land')&&nd.includes('circ')?['circle rate or land price',...nd.filter(k=>k==='pr').map(k=>nm[k])]:nd.map(k=>nm[k]);
  ver.className='ver';ver.innerHTML=com<-1e-9?'<h2>Floor-area shares exceed 100%</h2><p>Reduce the share of homes or institutional space.</p>':`<h2>Enter the ${esc(q.join(' and the '))} for ${esc(wn)}</h2><p>The remaining prices are then estimated, and the result appears here. The State’s charges and FAR rules are already filled in.</p>`;$('body').innerHTML='';$('views').innerHTML='';$('info').hidden=$('info2').hidden=true;$('tables').innerHTML='';$('dk').textContent='Prices needed';LAST='';return;}
 const ok=x=>x.margin>=r.t-1e-9,bn=r.same?'the same site under the General DCR':(r.b.l.dash&&r.b.l.n.startsWith(r.b.c.name)?r.b.l.n:r.b.c.name);
 const names=[NM[0],r.inS?NM[1]:NM[1]+' (not applicable)',r.inM?NM[2]:r.belt?'State rules and belt fee':NM[2]+' (not applicable)'],c=r.x[S.view],per=v=>(v<0?'−₹':'₹')+Math.abs(v*100).toFixed(1),gap=(c.margin-r.t)*100;
 ver.className='ver '+(ok(c)?'good':'bad');
 ver.innerHTML=`<h2>${esc(wh)}: ${ok(c)?'clears':'misses'} the investor’s bar by ${Math.abs(gap).toFixed(1)} points</h2><p>${esc(names[S.view])}: the developer ${c.margin<0?'loses':'keeps'} <b>${per(Math.abs(c.margin))}</b> of every ₹100 of sales. To choose this site over ${esc(bn)}, it needs <b>${per(r.t)}</b>: ${r.n.margin<0?`that site makes a loss, so it counts as ₹0,`:`${per(r.n.margin)} earned there`} plus ₹${nf(S.pk.risk,1)} for the extra risk.</p>${r.n.margin<0?`<p class="warn">The non-ToD site loses ${pc(-r.n.margin)} of sales at these prices, so this is a weak comparison. Check its prices or choose a profitable site such as Sonipat or Hapur.</p>`:''}`;
 $('dk').textContent=`Keeps ${per(c.margin)} of ₹100, needs ${per(r.t)}`;
 const rows=[['Non-ToD site',r.n],[names[0],r.x[0]],[names[1],r.x[1]],[names[2],r.x[2]]].slice(r.same?1:0),ms=rows.map(q=>q[1].margin),lo=Math.min(0,...ms,r.t),hi=Math.max(.1,...ms,r.t)*1.05,px=v=>(v-lo)/(hi-lo)*100;
 $('body').innerHTML=`<div class="gb"><div>${gauge(c,r)}</div><div class="m">${rows.map(([n,x])=>`<div class="mr"><span class="${x===c?'best':''}">${esc(n)}</span><b>${pc(x.margin)}</b><div class="bar"><i class="${x.margin<0?'neg':n!=='Non-ToD site'&&ok(x)?'ok':''}" style="left:${px(Math.min(0,x.margin))}%;width:${Math.abs(px(x.margin)-px(0))}%"></i><u style="left:${px(r.t)}%"></u></div></div>`).join('')}<p class="hint">Developer margin on sales. The vertical line is the ${pc(r.t)} needed; green bars reach it.</p></div></div>`;
 $('views').innerHTML=$('views2').innerHTML=NM.map((n,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===S.view}">${n}</button>`).join('');
 $('info').hidden=$('info2').hidden=false;picture(s,r,c,names,wh);
 const H=['State charges and taxes (₹ crore)',NM[0],names[1],names[2]],tr=(n,f,cl)=>`<tr${cl?` class="${cl}"`:''}><td>${n}</td>${r.x.map(x=>`<td>${f(x)}</td>`).join('')}</tr>`,m2=v=>Math.abs(v)<.005?'–':v.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
 const CH=[['Stamp duty and registration on land','duty'],['Extra FAR charge','far'],['ToD charge','tod'],['TDR utilisation charge','tdrU'],['Building permission','permit'],['Layout and external development, infrastructure','edc'],['Land-use conversion','conv'],['MCD compensatory charge','mcd'],['Property tax during the project','ptax'],['Impact or special amenity fee','lvc'],['Construction workers’ cess (1%)','cess']].filter(([,k])=>r.x.some(x=>Math.abs(x.ch[k])>.005));
 const sum=x=>CH.reduce((q,[,k])=>q+x.ch[k],0);
 $('tables').innerHTML=`<h2>What is paid and what is earned</h2><p class="hint" style="margin-top:6px">${esc(wh)}, plot of ${nf(yd()?S.area/YD:S.area)} ${ul()}. A dash means nil, waived or covered by another charge.</p><div class="two"><div class="tb scroll"><table style="min-width:0"><tr>${H.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr>${CH.map(([n,k])=>tr(n,x=>m2(x.ch[k]))).join('')}${tr('Developer pays',x=>m2(sum(x)),'tot')}${tr('Per sq ft sold',x=>'₹'+nf(sum(x)*C/x.sale))}<tr class="sub"><td colspan="4">Paid by others or to others</td></tr>${tr('Stamp duty from buyers',x=>m2(x.ch.bduty))}${tr('GST from buyers',x=>m2(x.ch.gst))}${tr('TDR bought from holders',x=>m2(x.ch.tdr))}</table></div>
 <div class="tb scroll"><table style="min-width:0"><tr><th scope="col">Project</th>${[NM[0],names[1],names[2]].map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr>${tr('FAR built',x=>x.far.toFixed(2))}${tr('Saleable area, sq ft',x=>nf(x.sale))}${tr('Homes, approx.',x=>nf(x.du))}${tr(`Land price used, ₹/${ul()}`,x=>nf(toUi(x.landP,1)))}${tr('Sales, ₹ crore',x=>m2(x.rev))}${tr('Total cost, ₹ crore',x=>m2(x.cost))}${tr('Profit, ₹ crore',x=>m2(x.profit),'tot')}${tr('Margin on sales',x=>pc(x.margin))}${tr('Return on equity a year',x=>pc(x.roeA))}${tr('Extra profit needed to pass, ₹ crore',x=>m2(Math.max(0,r.t*x.rev-x.profit)))}${tr('Received by government, ₹ crore',x=>m2(x.pub))}</table></div></div>`;
 LAST=[`NCR ToD Development Feasibility Dashboard: ${wh} (${s.l.n}), ${DIST.find(d=>d[0]===S.dist)[1]}`,`Plot ${nf(S.area)} sq m. Land ₹${nf(T.land)}/sq m, circle rate ₹${nf(T.circ)}/sq m, homes ₹${nf(T.pr)}/sq ft`,`Margin needed ${pc(r.t)} (${bn} ${pc(r.n.margin)} + ${S.pk.risk})`,...r.x.map((x,i)=>`${names[i]}: FAR ${x.far.toFixed(2)}, margin ${pc(x.margin)}, profit ${cr(x.profit)}, statutory charges ${cr(sum(x))}`),'Indicative. Estimated inputs: '+(ALL.filter(([k])=>s.g[k]==='e').map(q=>q[1]).join(', ')||'none')].join('\n');
}
document.addEventListener('click',e=>{const v=e.target.closest('[data-v]');if(v){const h=v.parentElement.id;S.view=+v.dataset.v;results();save();$(h).querySelector('[aria-pressed=true]').focus({preventScroll:true});return;}const d=e.target.closest('[data-ring]');if(d){S.dist=+d.dataset.ring;pickers();fields();results();save();}});
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}self.claude?.hot?.snapshot?.(()=>clone(S));}
function draw(){pickers();fields();results();save();}
function setCity(id,loc){S.city=id;S.loc=loc;const {res,ins}=S.o;S.o={};draw();}
$('city').onchange=e=>{S.o={};setCity(e.target.value,0);};$('loc').onchange=e=>setCity(S.city,+e.target.value);
$('bench').onchange=e=>{S.bench=e.target.value;S.bo={};benchFields();results();save();};
$('bf').addEventListener('input',e=>{const k=e.target.id.slice(2),raw=e.target.value.replace(/[, ₹]/g,''),n=raw===''?null:Number(raw);if(n!==null&&(!isFinite(n)||n<=0||n>1e9))return;if(n===null)delete S.bo[k];else S.bo[k]=fromUi(n,F.price.find(f=>f[0]===k)[3]);results();save();});
$('bf').addEventListener('focusout',e=>{const b=bsite(),k=e.target.id?.slice(2);if(b&&BF.includes(k))e.target.value=show(k,b.v[k],F.price.find(f=>f[0]===k)[3]);});
$('dist').onclick=e=>{const b=e.target.closest('button');if(b){S.dist=+b.dataset.d;pickers();fields();results();save();$('dist').querySelector('[aria-pressed=true]').focus();}};
$('unit').onclick=e=>{const b=e.target.closest('button');if(b){S.unit=b.dataset.u;draw();}};
$('form').addEventListener('submit',e=>e.preventDefault());
const CAP={f_sdr:20,f_bs:20,f_base:20,f_ordMax:20,f_todMax:20,f_ecs:10,f_todEcs:10,f_appr:120,f_todAppr:120,p_res:100,p_ins:100,g_yrs:20,g_rate:50,g_debt:95,k_pf:100,k_amal:100,k_park:100,k_sd:100,k_tdr:100,k_risk:50};
$('form').addEventListener('input',e=>{
 const id=e.target.id,[g,k]=[id[0],id.slice(2)];if(id[1]!=='_')return;const raw=e.target.value.replace(/[, ₹]/g,''),n=raw===''?null:Number(raw);
 if(n!==null&&(!isFinite(n)||n<0||n>(CAP[id]??1e9))){$('said').textContent='Enter a number'+(CAP[id]?` from 0 to ${CAP[id]}`:'')+'. The last valid value is still in use.';return;}$('said').textContent='';
 if(g==='f'){const rate=ALL.find(f=>f[0]===k)[3];if(n===null)delete S.o[k];else S.o[k]=fromUi(n,rate);}
 else if(g==='p'){if(k==='area'){if(n)S.area=yd()?n*YD:n;}else if(n===null)delete S.o[k];else S.o[k]=n;}
 else if(n!==null&&!(id==='g_yrs'&&!n))(g==='g'?S.gk:S.pk)[k]=n;
 results();save();});
$('form').addEventListener('focusout',e=>{const t=e.target;if(t.id?.[1]!=='_'||t.tagName!=='INPUT')return;const s=site(S.city,S.loc,S.o,S.dist,S.area),k=t.id.slice(2),f=ALL.find(q=>q[0]===k);
 if(t.id[0]==='f')t.value=show(k,s.v[k],f[3]);else if(k==='area')t.value=nf(yd()?S.area/YD:S.area);else if(k==='res')t.value=nf(s.m.resSh*100,1);else if(k==='ins')t.value=nf(s.m.instSh*100,1);else t.value=(t.id[0]==='g'?S.gk:S.pk)[k];});
$('reset').onclick=()=>{const {city,loc,unit}=S;S={...DEF(),city,loc,unit};draw();$('said').textContent='All values are back to their defaults for this locality.';};
$('copy').onclick=()=>{if(!LAST){$('said').textContent='Enter the missing prices first.';return;}const done=()=>$('said').textContent='Results copied.',no=()=>$('said').textContent='This browser blocked copying.';try{navigator.clipboard.writeText(LAST).then(done,no);}catch(e){no();}};
/* Light and dark theme: follows the device until the user picks one */
const mq=matchMedia('(prefers-color-scheme: dark)'),root=document.documentElement,isDark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches,themeLabel=()=>{$('theme').textContent=isDark()?'Light theme':'Dark theme';};
$('theme').onclick=()=>{const t=isDark()?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('ukpTheme',t);}catch(e){}themeLabel();};
mq.addEventListener('change',themeLabel);const themeObs=new MutationObserver(themeLabel);themeObs.observe(root,{attributes:true,attributeFilter:['data-theme']});themeLabel();
function boot(d){let o=d&&d.city?d:null;if(!o)try{o=JSON.parse(localStorage.getItem(KEY));}catch(e){}
 if(o&&cityOf(o.city)){const z=DEF();S={...z,...o,o:o.o||{},bo:o.bo||{},pk:{...z.pk,...o.pk},gk:{...z.gk,...o.gk}};if(!cityOf(S.city).locs[S.loc])S.loc=0;}
 draw();if(!$('bench').value){S.bench='snp:0';$('bench').value=S.bench;results();}}
self.claude?.hot?.ready?self.claude.hot.ready(boot):boot(self.claude?.hot?.data);
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(h[0]==='#'){e.preventDefault();document.getElementById(h.slice(1))?.scrollIntoView({behavior:'smooth'})}else if(h.startsWith('http')){a.target='_blank';a.rel='noopener noreferrer'}});