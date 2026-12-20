// Behaviour for the BookFunnel, ported from the BBM Local mockup's inline script.
// Plain JS on purpose: it drives the server-rendered markup by id and class the
// way the mockup did, and is mounted once from a useEffect. Rewrite as React
// state when the redesign settles.
export function mountBookFunnel() {
  var offs=[];
  function onDoc(type,fn){ document.addEventListener(type,fn); offs.push(function(){ document.removeEventListener(type,fn) }) }

  var root=document.getElementById('qz'); if(!root) return;
  var steps=[].slice.call(root.querySelectorAll('.step')), i=0;
  var bar=document.getElementById('qzbar'), cnt=document.getElementById('qzcnt'), title=document.getElementById('qztitle'), err=document.getElementById('qzerr');
  var back=document.getElementById('qzback'), next=document.getElementById('qznext'), nav=document.getElementById('qznav');
  function $(id){return document.getElementById(id)}
  var booked=false, idle=null, known=root.dataset.known==='1';
  function val(name){var el=root.querySelector('input[name="'+name+'"]:checked');return el?el.value:''}
  function vals(name){return [].map.call(root.querySelectorAll('input[name="'+name+'"]:checked'),function(e){return e.value})}
  function goal(){return 'book'}
  function live(){var g=goal();return steps.filter(function(s){return !s.classList.contains('skip')&&(!s.dataset.path||s.dataset.path===g)})}
  function isQ(s){return !!s.dataset.q&&['goal','slot','who','confirm'].indexOf(s.dataset.q)<0}
  function isLast(){var l=live();return l[l.length-1]===steps[i]}
  function move(dir){var l=live(), k=l.indexOf(steps[i])+dir; if(k<0||k>=l.length) return false; if(dir<0&&(l[k].dataset.q==='confirm'||steps[i].dataset.q==='confirm')) return false; if(dir>0&&isQ(steps[i])) sendAnswers(); i=steps.indexOf(l[k]); return true}
  function clearBad(){root.querySelectorAll('.bad').forEach(function(e){e.classList.remove('bad')}); err.style.display='none'}
  // The booking calendar is live: free times come from the Llama Labs CRM calendar below, and
  // "Book it" creates the appointment there. The CRM sends the confirmation and reminders and
  // tells the calendar owner.
  // Two zones are in play. TZ is the office (Arizona): call hours and the first bookable day are worked out
  // in it. VZ is the visitor's: every day and time on the page is shown in it. VZ starts as the zone the
  // visitor's browser reports and changes when they pick another from the list under "Pick a time".
  var CRM='https://crm.rocketllamalabs.com/book/branson-cobb', TZ='America/Phoenix';
  var byDay={}, dayKey={}, slotIso={}, bookedAppt=null, busy=false, open=[];
  var ZONES=[['America/New_York','Eastern Time'],['America/Chicago','Central Time'],['America/Denver','Mountain Time'],['America/Phoenix','Arizona Time'],['America/Los_Angeles','Pacific Time'],['America/Anchorage','Alaska Time'],['Pacific/Honolulu','Hawaii Time']];
  function zoneOk(z){ try{ new Intl.DateTimeFormat('en-US',{timeZone:z}); return true }catch{ return false } }
  // Minutes from UTC in a zone at one instant, to tell two zones with the same clock apart from two that differ.
  function offsetAt(z,ms){ var p={}; new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(new Date(ms)).forEach(function(x){p[x.type]=+x.value}); return (Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(ms/60000)*60000)/60000 }
  // The browser's zone, folded onto the list when it keeps the same clock all year (Detroit is Eastern,
  // Boise is Mountain). A zone outside the list (another country) is added to it under its own name.
  function detectZone(){
    var z=''; try{ z=Intl.DateTimeFormat().resolvedOptions().timeZone||'' }catch{}
    if(!z||!zoneOk(z)) return TZ;
    var y=new Date().getUTCFullYear(), jan=Date.UTC(y,0,15,12), jul=Date.UTC(y,6,15,12);
    for(var k=0;k<ZONES.length;k++){ if(ZONES[k][0]===z) return z }
    for(var m=0;m<ZONES.length;m++){ if(offsetAt(ZONES[m][0],jan)===offsetAt(z,jan)&&offsetAt(ZONES[m][0],jul)===offsetAt(z,jul)) return ZONES[m][0] }
    ZONES.push([z,z.split('/').pop().replace(/_/g,' ')+' time']); return z;
  }
  var VZ=detectZone();
  function zoneName(){ for(var k=0;k<ZONES.length;k++){ if(ZONES[k][0]===VZ) return ZONES[k][1] } return VZ }
  function dayIn(z,iso){ return new Intl.DateTimeFormat('en-CA',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(iso)) }
  // Calls are booked at least one business day ahead: the first day offered is the next weekday after today
  // (Arizona time), so a visitor on Friday, Saturday or Sunday starts on Monday. Holidays are not skipped.
  function firstBookableDay(){
    var t=new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-');
    var d=new Date(Date.UTC(+t[0],t[1]-1,+t[2]));
    do{ d.setUTCDate(d.getUTCDate()+1) }while(d.getUTCDay()===0||d.getUTCDay()===6);
    return d.toISOString().slice(0,10);
  }
  // Calls run every day from 9:00 am to 4:30 pm (last start time), Arizona time, with no calls at 10:00 or 10:30:
  // 9:00, 9:30, then 11:00 to 4:30 every half hour.
  function callHours(list){
    var hm=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hour:'numeric',minute:'numeric',hourCycle:'h23'});
    return list.filter(function(iso){ var p=hm.format(new Date(iso)).split(':'), m=+p[0]*60+(+p[1]); return m>=9*60&&m<=16*60+30&&!(m>=10*60&&m<11*60) });
  }
  function fmtDay(k){var p=k.split('-');return new Date(+p[0],p[1]-1,+p[2],12).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
  function fmtTime(iso){return new Date(iso).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:VZ}).toLowerCase()}
  function dayNote(msg){ var n=document.createElement('p'); n.className='why'; n.textContent=msg; $('q_days').innerHTML=''; $('q_days').appendChild(n) }
  // Show half of each day's open times so the calendar does not read as empty. Each time gets a
  // fixed score from its own clock value and the lower-scoring half is shown, so every visitor sees
  // the same set on every load. A day with only a few times left shows all of them. Hidden times
  // stay open in the CRM for the team to use.
  function score(iso){ var x=Math.floor(Date.parse(iso)/60000); x=Math.imul(x^(x>>>15),2246822519); x=Math.imul(x^(x>>>13),3266489917); return (x^(x>>>16))>>>0 }
  function shown(list){ if(list.length<=4) return list; var cut=list.map(score).sort(function(p,q){return p-q})[Math.ceil(list.length/2)-1]; return list.filter(function(iso){return score(iso)<=cut}) }
  function paintSlots(label){ slotIso={}; tiles($('q_slots'),'q_slot',shown(byDay[dayKey[label]]||[]).map(function(iso){var t=fmtTime(iso); slotIso[t]=iso; return t})) }
  function loadSlots(){
    $('g_slots').hidden=true; $('q_slots').innerHTML=''; dayNote('Loading open times...');
    return fetch(CRM+'/availability?tz='+encodeURIComponent(TZ)+'&days=14').then(function(r){ if(!r.ok) throw new Error('availability'); return r.json() }).then(function(d){
      // Open times inside call hours, from the first bookable day on, limited to the first five office days.
      var first=firstBookableDay(), days={};
      open=callHours(d.slots||[]).filter(function(iso){ return dayIn(TZ,iso)>=first }).sort();
      open.forEach(function(iso){ days[dayIn(TZ,iso)]=1 });
      var keep=Object.keys(days).sort().slice(0,5);
      open=open.filter(function(iso){ return keep.indexOf(dayIn(TZ,iso))>-1 });
      paintDays();
    }).catch(function(){ dayNote('The calendar did not load. Refresh the page to try again.') });
  }
  // Group the open times by the visitor's own calendar day and draw the day tiles. `keepIso` is the time
  // that was picked before a zone change: its day and time stay picked under their new labels.
  function paintDays(keepIso){
    byDay={}; dayKey={};
    open.forEach(function(iso){ var k=dayIn(VZ,iso); (byDay[k]=byDay[k]||[]).push(iso) });
    var keys=Object.keys(byDay).sort();
    $('g_slots').hidden=true; $('q_slots').innerHTML='';
    if(!keys.length){ dayNote('No open times in the next two weeks. Check back soon.'); return }
    tiles($('q_days'),'q_day',keys.map(function(k){var l=fmtDay(k); dayKey[l]=k; return l}));
    if(keepIso&&open.indexOf(keepIso)>-1){
      var dl=fmtDay(dayIn(VZ,keepIso)); pick('q_day',dl); paintSlots(dl); $('g_slots').hidden=false;
      if(shown(byDay[dayKey[dl]]).indexOf(keepIso)>-1) pick('q_slot',fmtTime(keepIso));
    }
  }
  function pick(name,value){ [].forEach.call(root.querySelectorAll('input[name="'+name+'"]'),function(r){ if(r.value===value){ r.checked=true; r.closest('.opt').classList.add('sel') } }) }
  function paintZone(){ var n=$('qztzname'); if(n) n.textContent=zoneName() }
  (function(){
    var sel=$('qztzsel'), chg=$('qztzchg'); paintZone(); if(!sel||!chg) return;
    ZONES.forEach(function(z){ var o=document.createElement('option'); o.value=z[0]; o.textContent=z[1]; sel.appendChild(o) }); sel.value=VZ;
    chg.addEventListener('click',function(e){ e.preventDefault(); chg.hidden=true; $('qztznow').hidden=true; sel.hidden=false; sel.focus() });
    sel.addEventListener('change',function(e){ e.stopPropagation(); if(!zoneOk(sel.value)) return; var was=slotIso[val('q_slot')]; VZ=sel.value; paintZone(); paintDays(was) });
  })();
  function fail(msg){ err.textContent=msg; err.style.display='block' }
  function toSlotStep(msg){ i=steps.indexOf(root.querySelector('.step[data-q="slot"]')); show(true); fail(msg) }
  // The visibility check on the home page (sixty-second-check.js) leaves its score and four answers in
  // sessionStorage. A visitor who took it carries them into the booking twice: as quiz_answers, which the CRM
  // writes to contact fields ("Quiz Score", "Quiz Google Reviews", ...), and as lines under the company in
  // comments, which is what the appointment and the team's "New booking" email show. A visitor who arrives
  // with only ?score= (a new tab has no sessionStorage) carries the score alone. No check taken: null.
  var CHECK_KEYS=['quiz_google_reviews','quiz_missed_calls','quiz_website','quiz_job_sources'];
  function checkResult(){
    var c=null, fields={}, lines=[];
    try{ c=JSON.parse(sessionStorage.getItem('rll_check')) }catch{}
    var score=c&&typeof c.score==='number'?c.score:NaN;
    if(isNaN(score)){ try{ var p=new URLSearchParams(location.search).get('score'); if(/^\d{1,3}$/.test(p||'')) score=+p }catch{} }
    if(isNaN(score)||score<0||score>100) return null;
    fields.quiz_score=score; lines.push('Visibility check: '+score+' out of 100');
    (c&&Array.isArray(c.answers)?c.answers:[]).slice(0,CHECK_KEYS.length).forEach(function(x,k){
      if(!x||typeof x.q!=='string'||typeof x.a!=='string'||!x.a) return;
      fields[CHECK_KEYS[k]]=x.a.slice(0,200); lines.push(x.q.slice(0,200)+' '+x.a.slice(0,200)) });
    return {fields:fields,lines:lines};
  }
  function book(){
    if(busy) return;
    var iso=slotIso[val('q_slot')]; if(!iso){ toSlotStep('Pick a time.'); return }
    busy=true; next.disabled=true; back.disabled=true; next.textContent='Booking...';
    var nm=$('q_name').value.trim().split(/\s+/), url=$('q_url')?$('q_url').value.trim():'', co=$('q_company').value.trim();
    // On a `known` page the name and company can be empty: the CRM matches the booking to the ad lead by email and keeps that lead's name.
    var body={
      first_name:nm[0], last_name:nm.slice(1).join(' '), email:$('q_email').value.trim(), phone:$('q_mobile').value,
      comments:[co?'Company: '+co:'',url?'Website: '+url:''].filter(Boolean).join('. '),
      slot:iso, timezone:VZ, lead_source:root.dataset.source||'Rocket Llama Labs website', sms_consent:$('q_consent').checked };
    // The campaign link this visitor arrived through, if any (src/components/v7/campaign-tags.tsx), so the CRM can trace the booking to it.
    try{ var cg=JSON.parse(localStorage.getItem('rll_campaign')); if(cg&&cg.tags&&Date.now()-cg.at<cg.keep) body.utm=cg.tags }catch{}
    var chk=checkResult(); if(chk){ body.comments+=(body.comments?'\n\n':'')+chk.lines.join('\n'); body.quiz_answers=chk.fields }
    fetch(CRM+'/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
    }).then(function(r){ return r.json().catch(function(){return {}}).then(function(d){return {status:r.status,d:d||{}}}) }).then(function(res){
      busy=false; next.disabled=false;
      if(res.status===200&&res.d.appointment_id){ bookedAppt=res.d; confirmScreen(); booked=true; try{ if(window.fbq) window.fbq('track','Schedule') }catch{} try{ if(window.gtag) window.gtag('event','generate_lead',{method:'booking'}) }catch{} clearTimeout(idle); move(1); show(true); return }
      if(res.status===409){ loadSlots().then(function(){ toSlotStep('That time was just taken. Pick another.') }); return }
      show(false); fail(res.status===422&&res.d.error?res.d.error:'The booking did not go through. Try again in a moment.');
    }).catch(function(){ busy=false; next.disabled=false; show(false); fail('The booking did not go through. Check your connection and try again.') });
  }
  // What the confirmation really carries: a meeting link only when the calendar has one, a text only with consent.
  function sent(){ return {what:bookedAppt&&/^https?:/.test(bookedAppt.meeting_location||'')?'The Google Meet link':'Your confirmation', how:$('q_consent').checked?'by text and email':'by email'} }
  function tiles(box,name,items){ box.innerHTML=''; items.forEach(function(t){var l=document.createElement('label'); l.className='opt'; var r=document.createElement('input'); r.type='radio'; r.name=name; r.value=t; l.appendChild(r); l.appendChild(document.createTextNode(t)); box.appendChild(l)}) }
  loadSlots();
  function show(scroll){
    steps.forEach(function(s,k){s.classList.toggle('on',k===i)});
    var l=live(), cur=steps[i], qs=l.filter(isQ), pre=l.filter(function(s){return !isQ(s)&&s.dataset.q!=='confirm'});
    if(cur.dataset.q==='confirm'){ cnt.textContent=goal()==='book'?'Booked':'On its way'; title.textContent=''; bar.style.width='50%' }
    else if(isQ(cur)){ var n=qs.indexOf(cur)+1, N=qs.length; cnt.textContent='Question '+n+' of '+N; title.textContent=''; bar.style.width=(50+n/N*50)+'%' }
    else { var n2=pre.indexOf(cur)+1, N2=2; cnt.textContent='Step '+n2+' of '+N2; title.textContent=''; bar.style.width=(n2/N2*50)+'%' }
    var lk=l.indexOf(cur); back.disabled=lk<=0||cur.dataset.q==='confirm'||(lk>0&&l[lk-1].dataset.q==='confirm');
    next.textContent=cur.dataset.q==='who'?'Book it':cur.dataset.q==='confirm'?'Continue to questions':isLast()?'Finish':'Next';
    clearBad();
    if(scroll)root.scrollIntoView({behavior:'smooth',block:'start'});
    var f=cur.querySelector('input[type=text],input[type=tel],input[type=email]'); if(f&&scroll&&window.matchMedia('(min-width:900px)').matches) setTimeout(function(){f.focus({preventScroll:true})},320);
  }
  root.addEventListener('change',function(e){
    var t=e.target; if(t.type==='radio'){root.querySelectorAll('input[name="'+t.name+'"]').forEach(function(r){r.closest('.opt').classList.toggle('sel',r.checked)})}
    if(t.type==='checkbox'&&t.closest('.opt')){t.closest('.opt').classList.toggle('sel',t.checked)}
    if(t.name==='q_day'){ paintSlots(t.value); $('g_slots').hidden=false }
    // The short form leaves some of these follow-ups out, so each one is only set when it is on the page.
    function hide(id,h){ var el=$(id); if(el) el.hidden=h }
    var src=vals('q_src'); hide('c_marketplace',!(src.indexOf('angi')>-1||src.indexOf('thumbtack')>-1||src.indexOf('yelp')>-1));
    hide('c_agency',src.indexOf('agency')===-1);
    var site=val('q_site'); hide('c_site',!(site==='diy'||site==='agency'||site==='unsure'));
    hide('c_other',val('q_trade')!=='other');
    hide('c_multi',val('q_radius')!=='multi');
    if(t.closest('.bad')){t.closest('.bad').classList.remove('bad'); err.style.display='none'}
    // Only the step the tap was made on moves forward: two quick taps (a day, then a time) must not carry the visitor past the next step.
    if(t.type==='radio'&&steps[i].dataset.auto&&!steps[i].querySelector('.cond:not([hidden])')&&!isLast()){var at=steps[i]; setTimeout(function(){if(steps[i]===at&&valid().ok&&move(1))show(true)},280)}
  });
  root.addEventListener('input',function(e){ var b=e.target.closest('.bad'); if(b){b.classList.remove('bad'); err.style.display='none'} });
  root.addEventListener('keydown',function(e){ if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A'){e.preventDefault();next.click()} });
  function need(ok,el,msg){ if(ok) return null; return {el:el,msg:msg} }
  var PLACES=["Aberdeen, SD","Akron, OH","Albany, NY","Albuquerque, NM","Alexandria, VA","Allentown, PA","Alpharetta, GA","Ames, IA","Anaheim, CA","Anchorage, AK","Ann Arbor, MI","Annapolis, MD","Appleton, WI","Arlington, TX","Arlington, VA","Arvada, CO","Asheville, NC","Athens, GA","Atlanta, GA","Auburn, AL","Auburn, ME","Augusta, GA","Augusta, ME","Aurora, CO","Aurora, IL","Austin, TX","Bakersfield, CA","Baltimore, MD","Bangor, ME","Baton Rouge, LA","Beaverton, OR","Bellevue, NE","Bellevue, WA","Bend, OR","Bennington, VT","Bentonville, AR","Bethlehem, PA","Biddeford, ME","Billings, MT","Biloxi, MS","Birmingham, AL","Bismarck, ND","Bloomington, IN","Bloomington, MN","Boise, ID","Bossier City, LA","Boston, MA","Boulder, CO","Bowling Green, KY","Bozeman, MT","Brattleboro, VT","Bridgeport, CT","Brockton, MA","Broken Arrow, OK","Brookings, SD","Brooklyn Park, MN","Buffalo, NY","Burlington, VT","Butte, MT","Caldwell, ID","Cambridge, MA","Canton, OH","Cape Coral, FL","Carmel, IN","Carson City, NV","Cary, NC","Casper, WY","Cedar Rapids, IA","Champaign, IL","Chandler, AZ","Charleston, SC","Charleston, WV","Charlotte, NC","Chattanooga, TN","Chesapeake, VA","Cheyenne, WY","Chicago, IL","Cincinnati, OH","Clarksville, TN","Cleveland, OH","Clifton, NJ","Clovis, NM","Coeur d'Alene, ID","Colchester, VT","Colorado Springs, CO","Columbia, MD","Columbia, MO","Columbia, SC","Columbus, GA","Columbus, OH","Concord, NH","Conway, AR","Corpus Christi, TX","Coventry, RI","Covington, KY","Cranston, RI","Cumberland, RI","Dallas, TX","Danbury, CT","Davenport, IA","Dayton, OH","Dearborn, MI","Denver, CO","Derry, NH","Des Moines, IA","Detroit, MI","Dickinson, ND","Dothan, AL","Dover, DE","Dover, NH","Duluth, MN","Durham, NC","East Providence, RI","Eau Claire, WI","Edison, NJ","Edmond, OK","El Paso, TX","Elgin, IL","Elizabeth, NJ","Elko, NV","Ellicott City, MD","Erie, PA","Essex, VT","Eugene, OR","Evanston, WY","Evansville, IN","Everett, WA","Fairbanks, AK","Fairfax, VA","Fairmont, WV","Fargo, ND","Farmington, NM","Fayetteville, AR","Fayetteville, NC","Fishers, IN","Flagstaff, AZ","Florence, KY","Fort Collins, CO","Fort Lauderdale, FL","Fort Smith, AR","Fort Wayne, IN","Fort Worth, TX","Franklin, TN","Frederick, MD","Fremont, NE","Fresno, CA","Frisco, TX","Georgetown, DE","Georgetown, KY","Germantown, MD","Gilbert, AZ","Gillette, WY","Glen Burnie, MD","Glendale, AZ","Goodyear, AZ","Grand Forks, ND","Grand Island, NE","Grand Rapids, MI","Great Falls, MT","Green Bay, WI","Green River, WY","Greensboro, NC","Greenville, SC","Gresham, OR","Gulfport, MS","Hammond, IN","Hampton, VA","Harrisburg, PA","Hartford, CT","Hastings, NE","Hattiesburg, MS","Havre, MT","Helena, MT","Henderson, NV","Hialeah, FL","High Point, NC","Hillsboro, OR","Hilo, HI","Hobbs, NM","Honolulu, HI","Hoover, AL","Houston, TX","Huntington, WV","Huntsville, AL","Idaho Falls, ID","Independence, MO","Indianapolis, IN","Iowa City, IA","Irvine, CA","Irving, TX","Jackson, MS","Jackson, TN","Jacksonville, FL","Jersey City, NJ","Joliet, IL","Jonesboro, AR","Juneau, AK","Kahului, HI","Kailua, HI","Kalamazoo, MI","Kalispell, MT","Kaneohe, HI","Kansas City, KS","Kansas City, MO","Kapolei, HI","Kearney, NE","Kenai, AK","Kenner, LA","Kenosha, WI","Kent, WA","Ketchikan, AK","Knoxville, TN","Lafayette, LA","Lake Charles, LA","Lakewood, CO","Lakewood, NJ","Lancaster, PA","Lansing, MI","Laramie, WY","Las Cruces, NM","Las Vegas, NV","Lawrence, KS","Lawton, OK","Lee's Summit, MO","Lehi, UT","Lenexa, KS","Lewiston, ME","Lexington, KY","Lincoln, NE","Little Rock, AR","Livonia, MI","Long Beach, CA","Long Island, NY","Lorain, OH","Los Angeles, CA","Louisville, KY","Lowell, MA","Lubbock, TX","Lynn, MA","Macon, GA","Madison, WI","Manchester, NH","Mandan, ND","Marietta, GA","Martinsburg, WV","Medford, OR","Memphis, TN","Meridian, ID","Meridian, MS","Merrimack, NH","Mesa, AZ","Mesquite, NV","Miami, FL","Middletown, DE","Midwest City, OK","Milford, DE","Milwaukee, WI","Minneapolis, MN","Minot, ND","Missoula, MT","Mitchell, SD","Mobile, AL","Monroe, LA","Montgomery, AL","Montpelier, VT","Moore, OK","Morgantown, WV","Mount Pleasant, SC","Mount Vernon, NY","Murfreesboro, TN","Nampa, ID","Naperville, IL","Nashua, NH","Nashville, TN","New Bedford, MA","New Britain, CT","New Haven, CT","New Orleans, LA","New Rochelle, NY","New York City, NY","Newark, DE","Newark, NJ","Newport News, VA","Newton, MA","Norfolk, NE","Norfolk, VA","Norman, OK","North Charleston, SC","North Las Vegas, NV","Norwalk, CT","O'Fallon, MO","Oakland, CA","Ogden, UT","Oklahoma City, OK","Olathe, KS","Olive Branch, MS","Olympia, WA","Omaha, NE","Orem, UT","Orlando, FL","Overland Park, KS","Owensboro, KY","Palmer, AK","Parkersburg, WV","Parma, OH","Paterson, NJ","Pawtucket, RI","Pearl City, HI","Peoria, AZ","Peoria, IL","Philadelphia, PA","Phoenix, AZ","Pierre, SD","Pittsburgh, PA","Plano, TX","Plymouth, MN","Pocatello, ID","Port St. Lucie, FL","Portland, ME","Portland, OR","Providence, RI","Provo, UT","Pueblo, CO","Quincy, MA","Racine, WI","Raleigh, NC","Rapid City, SD","Reading, PA","Reno, NV","Renton, WA","Richmond, KY","Richmond, VA","Rio Rancho, NM","Riverside, CA","Roanoke, VA","Rochester, MN","Rochester, NH","Rochester, NY","Rock Hill, SC","Rock Springs, WY","Rockford, IL","Rockville, MD","Rogers, AR","Roswell, GA","Roswell, NM","Rutland, VT","Saco, ME","Sacramento, CA","Salem, NH","Salem, OR","Salt Lake City, UT","San Antonio, TX","San Diego, CA","San Francisco, CA","San Jose, CA","Sandy Springs, GA","Sandy, UT","Santa Fe, NM","Sarasota, FL","Savannah, GA","Schenectady, NY","Scottsdale, AZ","Scranton, PA","Seaford, DE","Seattle, WA","Shawnee, KS","Sheridan, WY","Shreveport, LA","Silver Spring, MD","Sioux City, IA","Sioux Falls, SD","Sitka, AK","Smyrna, DE","South Bend, IN","South Burlington, VT","South Portland, ME","Southaven, MS","Sparks, NV","Spartanburg, SC","Spokane Valley, WA","Spokane, WA","Springdale, AR","Springfield, IL","Springfield, MA","Springfield, MO","St. Charles, MO","St. George, UT","St. Louis, MO","St. Paul, MN","St. Petersburg, FL","Stamford, CT","Sterling Heights, MI","Summerville, SC","Surprise, AZ","Syracuse, NY","Tacoma, WA","Tallahassee, FL","Tampa, FL","Tempe, AZ","Thornton, CO","Toledo, OH","Toms River, NJ","Topeka, KS","Trenton, NJ","Troy, MI","Tucson, AZ","Tulsa, OK","Tupelo, MS","Tuscaloosa, AL","Twin Falls, ID","Vancouver, WA","Virginia Beach, VA","Waipahu, HI","Waldorf, MD","Warren, MI","Warwick, RI","Washington, DC","Wasilla, AK","Waterbury, CT","Waterloo, IA","Watertown, SD","Waukegan, IL","Waukesha, WI","Weirton, WV","West Des Moines, IA","West Fargo, ND","West Jordan, UT","West Palm Beach, FL","West Valley City, UT","Westminster, CO","Wheeling, WV","Wichita, KS","Williston, ND","Wilmington, DE","Wilmington, NC","Winston-Salem, NC","Woodbridge, NJ","Woodbury, MN","Woonsocket, RI","Worcester, MA","Yankton, SD","Yonkers, NY","York, PA","Youngstown, OH"];
  var homeIn=$('q_home'), sug=$('q_homesug');
  function suggest(){ var q=homeIn.value.trim().toLowerCase(); sug.innerHTML=''; if(q.length<2){sug.hidden=true;return} var hits=PLACES.filter(function(p){return p.toLowerCase().indexOf(q)===0}).concat(PLACES.filter(function(p){return p.toLowerCase().indexOf(q)>0})).slice(0,6); hits.forEach(function(h){var d=document.createElement('div'); d.textContent=h; d.addEventListener('mousedown',function(e){e.preventDefault(); homeIn.value=h; sug.hidden=true}); sug.appendChild(d)}); sug.hidden=hits.length===0 }
  homeIn.addEventListener('input',suggest); homeIn.addEventListener('blur',function(){ setTimeout(function(){sug.hidden=true},120) });
  homeIn.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!sug.hidden&&sug.firstChild){ homeIn.value=sug.firstChild.textContent; sug.hidden=true; e.stopPropagation(); e.preventDefault() } });
  // Phone: a real US or Canadian mobile. Ten digits (a leading 1 is fine), area code and exchange
  // that cannot start with 0 or 1, not the same digit repeated, not a run like 123-456-7890.
  function digits(v){ var d=String(v||'').replace(/\D/g,''); if(d[0]==='1') d=d.slice(1); return d }
  function phoneMsg(v){ var d=digits(v); if(!d) return 'Add your mobile number.'; if(d.length!==10) return 'A mobile number has ten digits, like (602) 555-0142.'; if(/^(\d)\1{9}$/.test(d)) return 'That number repeats one digit. Use the mobile you actually answer.'; if(sequential(d)) return 'That looks like a made-up number. Use the mobile you actually answer.'; if(!/^[2-9]\d{2}[2-9]\d{6}$/.test(d)) return 'That area code or prefix is not valid in the US or Canada.'; return '' }
  function phoneOk(v){ return phoneMsg(v)==='' }
  function sequential(d){ var up=true,down=true; for(var k=1;k<d.length;k++){ var a=+d[k-1],b=+d[k]; if(b!==(a+1)%10) up=false; if(b!==(a+9)%10) down=false } return up||down }
  function fmtPhone(v){ var d=String(v).replace(/\D/g,''); if(d[0]==='1') d=d.slice(1); d=d.slice(0,10); if(d.length<4) return d; if(d.length<7) return '('+d.slice(0,3)+') '+d.slice(3); return '('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6) }
  // Email: one @, a real-looking domain with a dot and a 2+ letter ending, no spaces or double dots.
  function emailOk(v){ v=String(v||'').trim(); return /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/.test(v) && !/\.\./.test(v) && !/^\.|\.@|@\./.test(v) }
  $('q_mobile').addEventListener('input',function(e){ var el=e.target, end=el.selectionEnd===el.value.length; el.value=fmtPhone(el.value); if(end) el.setSelectionRange(el.value.length,el.value.length) });
  // Check the two contact fields as soon as the person leaves them, not only on Next.
  function checkField(el,okFn,msg){ el.addEventListener('blur',function(){ var v=el.value.trim(); if(!v) return; if(okFn(v)){el.classList.remove('bad'); if(err.textContent===el.dataset.err) err.style.display='none'} else {el.classList.add('bad'); el.dataset.err=err.textContent=msg(); err.style.display='block'} }) }
  checkField($('q_mobile'),phoneOk,function(){return phoneMsg($('q_mobile').value)});
  checkField($('q_email'),emailOk,function(){return 'Add a working email address, like name@company.com.'});
  function grpOf(name){ return root.querySelector('[data-single="'+name+'"],[data-multi="'+name+'"]') }
  function valid(){
    var p=null;
    switch(steps[i].dataset.q){
      case 'slot': p=need(val('q_day'),grpOf('q_day'),'Pick a day.')||need(val('q_slot'),grpOf('q_slot'),'Pick a time.'); break;
      case 'who': p=(known?null:need($('q_company').value.trim(),$('q_company'),'Add your company name.')||need($('q_name').value.trim(),$('q_name'),'Add your name.'))||need(emailOk($('q_email').value),$('q_email'),'Add a working email address, like name@company.com.')||need((goal()==='scan'&&!$('q_mobile').value.trim())||phoneOk($('q_mobile').value),$('q_mobile'),phoneMsg($('q_mobile').value)); break;
      case 'confirm': break;
      case 'years': p=need(val('q_years'),grpOf('q_years'),'Pick how long you have been in business.'); break;
      case 'trade': p=need(val('q_trade'),grpOf('q_trade'),'Pick your trade.')||need(val('q_trade')!=='other'||$('q_other').value.trim(),$('q_other'),'Tell us what kind of business it is.'); break;
      case 'city': p=need(homeIn.value.trim(),homeIn,'Add your home city, like Phoenix, AZ.')||need(val('q_radius'),grpOf('q_radius'),'Pick how far you go.')||need(val('q_radius')!=='multi'||$('q_areas').value.trim(),$('q_areas'),'List the other metros or states you serve.'); break;
      case 'rev': p=need(val('q_rev'),grpOf('q_rev'),'Pick a revenue range.'); break;
      case 'crew': p=need(val('q_crew'),grpOf('q_crew'),'Pick your crew size.'); break;
      case 'ticket': p=need(val('q_ticket'),grpOf('q_ticket'),'Pick an average job size.'); break;
      case 'pain': p=need(val('q_pain'),grpOf('q_pain'),'Pick your biggest pain point.'); break;
      case 'src': p=need(vals('q_src').length>0,grpOf('q_src'),'Pick at least one source.'); break;
      case 'site': p=need(val('q_site'),grpOf('q_site'),'Tell us about your website.'); break;
      case 'reviews': p=need(val('q_reviews'),grpOf('q_reviews'),'Pick a review count.'); break;
      case 'spend': p=need(val('q_spend'),grpOf('q_spend'),'Pick your marketing spend.'); break;
      case 'cap': p=need(val('q_cap'),grpOf('q_cap'),'Pick one.'); break;
      case 'dm': p=need(val('q_dm'),grpOf('q_dm'),'Tell us your role.'); break;
    }
    return p?{ok:false,el:p.el,msg:p.msg}:{ok:true};
  }
  function when(){ return val('q_day')+' at '+val('q_slot')+' '+zoneName() }
  function confirmScreen(){ var b=goal()==='book', n=live().filter(isQ).length;
    $('cf_k').textContent=b?'You are booked':'Your scan is on its way';
    $('cf_h').textContent=b?when()+'. See you then.':'It lands in your inbox within one business day.';
    $('cf_p').textContent=b?sent().what+' and a reminder are on their way.':'While you are here: '+n+' quick questions, one tap each, so the scan is about your business, not a generic checklist.' }
  // The questions after the booking. They used to be asked and then dropped: finish() only showed the last
  // screen, so nothing reached the CRM. Each answered step is now read the way the visitor saw it (the
  // question, the text of the options picked, any follow-up field that is showing) and posted to the CRM,
  // which keeps it on the appointment. It goes after every question, each time with everything answered so
  // far, so a visitor who stops halfway still leaves what they gave; the CRM replaces the earlier copy.
  // Best effort: a failed send never holds up the form. The manage token from /create proves the booking.
  function own(el){ var t=''; [].forEach.call(el.childNodes,function(n){ if(n.nodeType===3) t+=n.textContent }); return t.replace(/\s+/g,' ').trim() }
  function answers(){
    var out=[];
    live().filter(isQ).forEach(function(s){
      var h=s.querySelector('h3'), q=h?h.textContent.trim():'';
      var picks=[].map.call(s.querySelectorAll('.opt input:checked'),function(r){ return own(r.closest('.opt')) }).filter(Boolean);
      if(q&&picks.length) out.push({q:q,a:picks.join(', ')});
      [].forEach.call(s.querySelectorAll('input[type=text],textarea,select'),function(f){
        var v=f.value.trim(); if(!v||f.closest('[hidden]')) return;
        var lab=f.closest('label.f')||(f.id?s.querySelector('label[for="'+f.id+'"]'):null);
        out.push({q:(lab&&own(lab))||q,a:v});
      });
    });
    return out;
  }
  function sendAnswers(){
    if(!bookedAppt||!bookedAppt.manage_token||!bookedAppt.appointment_id) return;
    var a=answers(); if(!a.length) return;
    try{ fetch(CRM+'/answers',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({appointment_id:bookedAppt.appointment_id,manage_token:bookedAppt.manage_token,answers:a})}).catch(function(){}) }catch{}
  }
  function finish(){
    sendAnswers();
    steps.forEach(function(s){s.classList.remove('on')}); nav.style.display='none'; bar.style.width='100%'; cnt.textContent='Done'; title.textContent='';
    var b=goal()==='book'; $('r_done').classList.add('on');
    $('done_h').textContent=b?'See you '+when()+'.':'Your scan is on its way.';
    $('done_p').textContent=b?sent().what+' is on its way. Talk soon!':'Within one business day you get the written scan of your Google profile, reviews, website and phone answering, with the three fixes that matter most. If you want them done, the walkthrough is one reply away.';
    root.scrollIntoView({behavior:'smooth',block:'start'});
  }
  next.addEventListener('click',function(){ var v=valid(); if(!v.ok){err.textContent=v.msg;err.style.display='block';v.el.classList.add('bad');(v.el.querySelector&&v.el.querySelector('input,select')||v.el).focus({preventScroll:false});return} if(steps[i].dataset.q==='who'&&goal()==='book'&&!booked){ book(); return } if(!isLast()){move(1);show(true)} else finish() });
  back.addEventListener('click',function(){ if(move(-1))show(true) });
  $('qzskip').addEventListener('click',function(e){ e.preventDefault(); finish() });
  try{
    var qs=new URLSearchParams(location.search), pt=qs.get('trade');
    if(pt){var hit=[].filter.call(root.querySelectorAll('input[name="q_trade"]'),function(r){return r.value.toLowerCase()===pt.toLowerCase()})[0]||root.querySelector('input[name="q_trade"][value="other"]')||root.querySelector('input[name="q_trade"][value="Other home service"]'), unlisted=hit&&hit.value.toLowerCase()!==pt.toLowerCase();
      hit.checked=true; hit.closest('.opt').classList.add('sel'); if(hit.value==='other'){$('c_other').hidden=false} else {hit.closest('.step').classList.add('skip')}
      var note=document.getElementById('qzstart'); if(note){note.hidden=false; note.querySelector('b').textContent=(hit.value==='other'||unlisted)?pt:hit.value}}
    // A link from a follow-up email or text can carry who it is for, so the contact step arrives filled in.
    var pn=((qs.get('first_name')||'')+' '+(qs.get('last_name')||'')).trim().slice(0,120);
    function fill(list){ list.forEach(function(f){ var el=$(f[0]), v=String(f[1]||'').trim().slice(0,160); if(el&&v&&!el.value) el.value=v }) }
    fill([['q_name',pn],['q_company',qs.get('company')],['q_email',qs.get('email')],['q_mobile',qs.get('phone')]]);
    // Our own follow-up emails and texts carry a signed code for the lead instead of their details
    // (?lead=...&k=..., the CRM's {{booking_prefill}}). The CRM answers it with what the lead gave on the
    // ad form, and the contact step arrives filled in. The code is taken out of the address bar straight
    // away so it is not copied, shared or bookmarked along with the page. A code that does not check out
    // changes nothing: the visitor types their details as before. Anything typed first is kept.
    var lead=qs.get('lead'), key=qs.get('k');
    if(lead&&key&&lead.length<=80&&key.length<=64){
      try{ qs.delete('lead'); qs.delete('k'); var rest=qs.toString(); history.replaceState(history.state,'',location.pathname+(rest?'?'+rest:'')+location.hash) }catch{}
      fetch(CRM+'/prefill?lead='+encodeURIComponent(lead)+'&k='+encodeURIComponent(key),{referrerPolicy:'no-referrer'}).then(function(r){ return r.ok?r.json():null }).then(function(d){
        if(!d) return;
        fill([['q_name',((d.first_name||'')+' '+(d.last_name||'')).trim()],['q_company',d.company],['q_email',d.email],['q_mobile',fmtPhone(d.phone||'')]]);
      }).catch(function(){});
    }
  }catch{}
  // The free scan: exit intent (pointer leaves the top of the page, or the first screen idles for 45 s), or the quiet link. Once per visit, never after a booking.
  var wrap=$('scanwrap'), scanShown=false, seen=false; try{ seen=sessionStorage.getItem('rll_scan_seen')==='1' }catch{}
  function openScan(){ if(booked||$('r_done').classList.contains('on')) return; wrap.hidden=false; scanShown=true; try{sessionStorage.setItem('rll_scan_seen','1')}catch{} setTimeout(function(){$('s_company').focus({preventScroll:true})},200) }
  function closeScan(){ wrap.hidden=true }
  // Exit pop-up switched off for now: set EXIT_POPUP to true to bring back both triggers.
  var EXIT_POPUP=false;
  if(EXIT_POPUP){
    onDoc('mouseout',function(e){ if(!e.relatedTarget&&e.clientY<=0&&!scanShown&&!seen) openScan() });
    idle=setTimeout(function(){ if(steps[i].dataset.q==='slot'&&!val('q_day')&&!scanShown&&!seen) openScan() },45000);
  }
  var scanlink = $('scanlink'); if (scanlink) scanlink.addEventListener('click',function(e){ e.preventDefault(); wrap.hidden=false; scanShown=true });
  $('scanx').addEventListener('click',closeScan); $('scanno').addEventListener('click',closeScan);
  wrap.addEventListener('click',function(e){ if(e.target===wrap) closeScan() });
  onDoc('keydown',function(e){ if(e.key==='Escape'&&!wrap.hidden) closeScan() });
  $('scango').addEventListener('click',function(){ var se=$('scanerr'); ['s_company','s_email'].forEach(function(id){$(id).classList.remove('bad')});
    if(!$('s_company').value.trim()){ se.textContent='Add your company name.'; se.style.display='block'; $('s_company').classList.add('bad'); $('s_company').focus(); return }
    if(!emailOk($('s_email').value)){ se.textContent='Add a working email address, like name@company.com.'; se.style.display='block'; $('s_email').classList.add('bad'); $('s_email').focus(); return }
    se.style.display='none'; $('scan_form').hidden=true; $('scan_done').hidden=false; if(!$('q_company').value) $('q_company').value=$('s_company').value; if(!$('q_email').value) $('q_email').value=$('s_email').value; if(!$('q_url').value) $('q_url').value=$('s_url').value });
  $('scanbook').addEventListener('click',function(){ closeScan(); root.scrollIntoView({behavior:'smooth',block:'start'}) });
  wrap.addEventListener('keydown',function(e){ if(e.key==='Enter'&&e.target.tagName==='INPUT'){ e.preventDefault(); $('scango').click() } });
  show(false);

  return function(){ offs.forEach(function(f){f()}); clearTimeout(idle) };
}
