// Contact details used by the form. Leave empty until they are real.
const MAIL="", WA=""; // WA example: 201001234567
const S={"en":{"f":["All","Residential","Commercial","Administrative","Mixed-use","Integrated"],"pn":"Project name","pd":["Client","Location","Sector","Scope of services","Year"],"tbd":"[To be added]","close":"Close","e":["Please enter your name.","Please enter a valid email.","Please enter your phone number.","Please choose a project type.","Please write a short message."],"okt":"Your message is ready. Nothing has been sent yet. Choose how to send it:","em":"Send by email","wa":"Send by WhatsApp","nc":"Direct contact channels are being set up. Please check back soon."},"ar":{"f":["الكل","سكني","تجاري","إداري","متعدد الاستخدامات","متكامل"],"pn":"اسم المشروع","pd":["العميل","الموقع","القطاع","نطاق الخدمات","السنة"],"tbd":"[سيتم إضافتها]","close":"إغلاق","e":["من فضلك أدخل اسمك.","من فضلك أدخل بريداً إلكترونياً صحيحاً.","من فضلك أدخل رقم الهاتف.","من فضلك اختر نوع المشروع.","من فضلك اكتب رسالة قصيرة."],"okt":"رسالتك جاهزة. لم يُرسل شيء بعد. اختر طريقة الإرسال:","em":"إرسال بالبريد","wa":"إرسال عبر واتساب","nc":"جارٍ إعداد قنوات التواصل المباشر. يُرجى المعاودة قريبًا."}};
const $=s=>document.querySelector(s),L=document.documentElement.lang,t=S[L],K=[1,1,2,3,4,5];
const get=()=>{try{return localStorage.getItem("l")}catch(e){return null}},set=v=>{try{localStorage.setItem("l",v)}catch(e){}};
if(L=="en"&&document.body.dataset.page=="home"){
  const h=location.hash.slice(1),ar=get()=="ar"||(!get()&&(navigator.language||"").startsWith("ar"));
  const old=["about","services","sectors","projects","contact"].includes(h)?h+".html":"";
  if(old||ar)location.replace((ar?"ar/":"")+(old||"index.html"));
}
$("#lg").addEventListener("click",()=>set(L=="ar"?"en":"ar"));
const menu=o=>{$("#nav").classList.toggle("open",o);$("#mb").setAttribute("aria-expanded",o)};
$("#mb").onclick=()=>menu(!$("#nav").classList.contains("open"));
addEventListener("keydown",e=>{if(e.key=="Escape")menu(false)});
document.addEventListener("click",e=>{
  const f=e.target.closest("[data-f]"),p=e.target.closest("[data-p]");
  if(f){document.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b==f));
    document.querySelectorAll("[data-p]").forEach(b=>b.hidden=+f.dataset.f&&K[b.dataset.p]!=f.dataset.f)}
  if(p){const i=+p.dataset.p;$("#dlg").innerHTML=p.querySelector("svg").outerHTML+'<div class="b"><h2>'+t.pn+" "+(i+1)+"</h2><dl>"+t.pd.map((d,j)=>"<dt>"+d+"</dt><dd>"+(j==2?t.f[K[i]]:t.tbd)+"</dd>").join("")+'</dl><button class="btn" id="cl">'+t.close+"</button></div>";
    $("#dlg").showModal();$("#cl").onclick=()=>$("#dlg").close()}
});
const fm=$("#fm");
if(fm)fm.addEventListener("submit",e=>{
  e.preventDefault();const N=["n","e","p","t","m"],g=n=>fm.elements[n].value.trim();
  const bad=[!g("n"),!/^\S+@\S+\.\S+$/.test(g("e")),g("p").replace(/\D/g,"").length<8,!g("t"),g("m").length<5];
  fm.querySelectorAll(".err").forEach((s,i)=>s.textContent=bad[i]?t.e[i]:"");
  const first=bad.indexOf(true);if(first>-1){fm.elements[N[first]].focus();return}
  const body=encodeURIComponent(g("n")+" | "+g("e")+" | "+g("p")+" | "+g("t")+"\n\n"+g("m"));let a="";
  if(MAIL)a+='<a class="btn" href="mailto:'+MAIL+"?subject=Consultation%20request&body="+body+'">'+t.em+"</a>";
  if(WA)a+='<a class="btn o" style="color:var(--head)" target="_blank" rel="noopener" href="https://wa.me/'+WA+"?text="+body+'">'+t.wa+"</a>";
  $("#res").innerHTML='<div class="ok"><p>'+(a?t.okt:t.nc)+'</p><div class="act">'+a+"</div></div>";
});
