/* Maqueta de Bocado: datos de ejemplo separados de la app oficial (prefijo bocadoprev:) */
(function(){
  var P="bocadoprev:";
  function seed(){
    var keep=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(P)===0)keep.push(k)}
    keep.forEach(function(k){if(k!==P+"lang"&&k!==P+"units")localStorage.removeItem(k)});
    function ds(off){var d=new Date();d.setDate(d.getDate()-off);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
    var start=ds(30);
    localStorage.setItem(P+"profile",JSON.stringify({name:"Demo",sex:"h",age:25,height:170,weight:62,train:"5-6",trainType:"fuerza",daily:"mixed",goalType:"gain",targetWeight:66,startWeight:61,startDate:start,pace:"normal",onboarded:true,glass:250,weights:[{d:start,kg:61},{d:ds(10),kg:62}]}));
    var F={
      huevo:["Huevo frito",196,13.6,0.9,15,"base-huevo-frito",{units:3,uS:"huevo",uP:"huevos",unitG:46}],
      marra:["Marraqueta",280,8.5,57,1.5,"base-marraqueta",{units:1,uS:"marraqueta",uP:"marraquetas",unitG:100}],
      palta:["Palta",160,2,8.5,14.7,"base-palta",null],
      cafe:["Café con leche",38,2,3.8,1.6,"base-cafe-con-leche",null],
      pollo:["Pollo con arroz",160,10,20,4,"base-pollo-con-arroz",{units:1,uS:"plato",uP:"platos",unitG:400}],
      ensal:["Ensalada chilena",40,1,7,1,"base-ensalada-chilena",null],
      platano:["Plátano",89,1.1,22.8,0.3,"base-platano",{units:1,uS:"plátano",uP:"plátanos",unitG:120}],
      yogur:["Yogur protein",70,9.5,6,0.8,"base-yogur-protein",{units:1,uS:"pote",uP:"potes",unitG:155}],
      lentejas:["Lentejas guisadas",120,7,18,2.5,"base-lentejas-guisadas",{units:1,uS:"plato",uP:"platos",unitG:350}],
      completo:["Completo italiano",240,8,22,13,"base-completo-italiano",{units:1,uS:"completo",uP:"completos",unitG:250}]
    };
    function E(id,meal,k,g){var f=F[k],r=g/100,e={id:"d"+id,meal:meal,name:f[0],grams:g,kcal:Math.round(f[1]*r),p:+(f[2]*r).toFixed(1),c:+(f[3]*r).toFixed(1),f:+(f[4]*r).toFixed(1),per100:{kcal:f[1],p:f[2],c:f[3],f:f[4]},key:f[5],src:"referencia"};if(f[6]){e.units=f[6].units;e.uS=f[6].uS;e.uP=f[6].uP;e.unitG=f[6].unitG;e.grams=f[6].units*f[6].unitG;var r2=e.grams/100;e.kcal=Math.round(f[1]*r2);e.p=+(f[2]*r2).toFixed(1);e.c=+(f[3]*r2).toFixed(1);e.f=+(f[4]*r2).toFixed(1)}return e}
    var n=0;
    for(var o=0;o<9;o++){
      if(o===4)continue;
      var es=[E(n++,"desayuno","huevo"),E(n++,"desayuno","marra"),E(n++,"desayuno","cafe",250)];
      if(o>0){es.push(E(n++,"almuerzo",o%2?"pollo":"lentejas"),E(n++,"almuerzo","ensal",150),E(n++,"snack","platano"),E(n++,"snack","yogur"));if(o%3===0)es.push(E(n++,"cena","completo"));else es.push(E(n++,"cena","palta",70))}
      localStorage.setItem(P+"day-"+ds(o),JSON.stringify({entries:es,water:o?7:3,train:o%2===1}));
    }
    var wl={},w=61.2;for(var d=40;d>=1;d--){w+=0.03+(Math.sin(d*1.7)*0.25);if(d%6!==0)wl[ds(d)]=Math.round(w*10)/10}
    localStorage.setItem(P+"wlog",JSON.stringify(wl));

    /* entreno de ejemplo */
    var R=[["Torso A",["incline-db","row-t-m","chest-press-m","latpull","lat-raise-cable","curl-incline","oh-ext-cable"]],
      ["Pierna A",["hack","rdl-bb","leg-press","leg-curl-seated","adductor-m","calf-stand","farmer"]],
      ["Torso B",["bench-bb","pullup","decline-sm","row-cable","ohp-db","face-pull","lat-raise-db"]],
      ["Pierna B",["squat-sm","leg-curl-lying","bulgarian","leg-ext","calf-seated","crunch-cable"]],
      ["Brazos y hombros",["curl-preacher","curl-hammer-cable","skull","pushdown-rope","lat-raise-m","rear-fly-m","neck-flex"]]];
    var KG={"incline-db":24,"row-t-m":50,"chest-press-m":60,"latpull":55,"lat-raise-cable":7.5,"curl-incline":10,"oh-ext-cable":20,"hack":80,"rdl-bb":70,"leg-press":160,"leg-curl-seated":45,"adductor-m":55,"calf-stand":70,"farmer":26,"bench-bb":65,"pullup":0,"decline-sm":60,"row-cable":55,"ohp-db":20,"face-pull":25,"lat-raise-db":9,"squat-sm":70,"leg-curl-lying":40,"bulgarian":16,"leg-ext":55,"calf-seated":40,"crunch-cable":35,"curl-preacher":25,"curl-hammer-cable":20,"skull":25,"pushdown-rope":25,"lat-raise-m":30,"rear-fly-m":35,"neck-flex":10};
    var rid=[],routines=R.map(function(r,i){var id="r"+i;rid.push(id);return{id:id,name:r[0],ex:r[1].map(function(x){return{id:x,rest:x==="farmer"?60:120,sets:[{t:"n"},{t:"n"}]}}),updated:Date.now()}});
    localStorage.setItem(P+"tr:routines",JSON.stringify(routines));
    var wos=[],day0=new Date();day0.setHours(8,30,0,0);var k=0;
    for(var dd=24;dd>=1;dd--){ if(dd%7===3||dd%7===6)continue;
      var r=R[k%R.length],start=day0.getTime()-dd*864e5,prog=Math.floor((24-dd)/7);
      var ex=r[1].map(function(x){var base=KG[x]||20,inc=base>=50?2.5*prog:base>=15?1*prog:0.5*prog;
        if(x==="farmer")return{id:x,rest:60,sets:[{t:"n",kg:base+inc,s:45+prog*5,done:true},{t:"n",kg:base+inc,s:40+prog*5,done:true}]};
        if(x==="pullup")return{id:x,rest:120,sets:[{t:"n",kg:"",r:7+prog,done:true},{t:"n",kg:"",r:6+prog,done:true}]};
        return{id:x,rest:120,sets:[{t:"n",kg:base+inc,r:10-(prog%2),rpe:[8,8.5,9][dd%3],done:true},{t:"n",kg:base+inc,r:8+(prog%3),rpe:[9.5,10,9][dd%3],done:true}]}});
      wos.push({id:"w"+dd,name:r[0],routineId:rid[k%R.length],start:start,end:start+(52+(dd%4)*6)*60000,ex:ex,prs:prog&&k%2?[{ex:r[1][0],k:"kg",label:"Mejor peso: "+((KG[r[1][0]]||20)+(KG[r[1][0]]>=50?2.5*prog:1*prog))+" kg"}]:[]});
      k++;
    }
    localStorage.setItem(P+"tr:workouts",JSON.stringify(wos));
    localStorage.removeItem(P+"tr:active");
    localStorage.setItem(P+"seeded","3");
  }
  try{if(localStorage.getItem(P+"seeded")!=="3")seed()}catch(e){}
  window.__resetPreview=function(){try{seed()}catch(e){}location.reload()};
})();
