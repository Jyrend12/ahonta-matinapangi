/* =========================================================
   AHON TA! – interactivity
   ========================================================= */
(function () {
  "use strict";

  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
  var BISAYA = {
    "Home": "Panguna",
    "View live visitor count": "Tan-awa ang ihap sa mga bisita karon",
    "Live": "Karon",
    "Visitors online now": "Mga bisita karon",
    "Total visitors": "Kinatibuk-ang mga bisita",
    "Loading…": "Nagkarga…",
    "Visitor count unavailable": "Dili makuha ang ihap sa mga bisita",
    "Check your route": "Susiha ang imong agianan",
    "Check your evacuation route": "Susiha ang imong agianan sa pagbakwit",
    "Film": "Salida",
    "Project": "Proyekto",
    "Warnings": "Mga Pasidaan",
    "Learn": "Pagkat-on",
    "Emergency Contacts": "Kontak",
    "Evacuation": "Mapa",
    "Evacuate": "Pagbakwit",
    "Checklist": "Listahan",
    "Go bag": "Bag pang-emerhensya",
    "About": "Mahitungod",
    "Main": "Panguna nga menu",
    "Ahon Ta! home": "Panimalay sa Ahon Ta!",
    "Ahon Ta! Flood Preparedness and Community Resilience, Matina Pangi, Davao City": "Ahon Ta! Pagpangandam sa Baha ug Kalig-on sa Komunidad, Matina Pangi, Davao City",
    "BRGY. MATINA PANGI": "BARANGAY MATINA PANGI",
    "A community-based capstone project · Matina Pangi, Davao City": "Proyekto sa komunidad · Matina Pangi, Davao City",
    "Know the signs.": "Ilha ang mga timailhan.",
    "Be ready to act.": "Pag-andam sa paglihok.",
    "A 2.5D animated educational film and simple interactive website designed to make flood warnings, go-bag preparation, and evacuation information easier to understand for residents of Barangay Matina Pangi.": "Usa ka 2.5D nga salida sa edukasyon ug yano nga website nga makatabang sa mga residente sa Barangay Matina Pangi sa pagsabot sa mga pasidaan sa baha, pag-andam sa bag pang-emerhensya, ug impormasyon sa pagbalhin ngadto sa luwas nga lugar.",
    "Rise before": "Bangon sa dili pa",
    "the water does.": "mosaka ang tubig.",
    "The community flood preparedness hub for Barangay Matina Pangi, Davao City. Watch the awareness film, learn the alert levels, pack your 72-hour go-bag, and keep every emergency hotline one tap away.": "Sentro kini sa pagpangandam sa baha alang sa Barangay Matina Pangi, Davao City. Tan-awa ang salida sa pagpahibalo, pagkat-on sa mga lebel sa alerto, pag-andam sa imong go-bag nga igo sulod sa 72 ka oras, ug tipigi nga dali matawagan ang mga numero sa emerhensya.",
    "Watch the film": "Tan-awa ang salida",
    "Learn alert levels": "Pagkat-on sa mga lebel sa alerto",
    "You can also watch this on our YouTube channel:": "Makatan-aw usab ka niini sa among YouTube channel:",
    "Watch Ahon Ta!": "Tan-awa ang Ahon Ta!",
    "Your browser does not support the HTML5 video player.": "Dili suportado niini nga browser ang HTML5 video player.",
    "LEARN THROUGH STORY": "PAGKAT-ON PINAAGI SA SUGILANON",
    "2.5D ANIMATED FILM": "2.5D NGA ANIMATED NGA SALIDA",
    "THE AHON TA! 2.5D ANIMATED FILM": "ANG 2.5D NGA ANIMATED NGA SALIDA SA AHON TA!",
    "A locally grounded, Bisaya-centric educational story that turns flood warnings, go-bag preparation, and evacuation guidance into visual steps residents can follow.": "Usa ka sugilanong pang-edukasyon nga nakabase sa lokal nga kasinatian ug Bisaya, nga nagpakita sa mga lakang sa pagsabot sa pasidaan sa baha, pag-andam sa bag, ug pagbakwit.",
    "The film is intended to use Bisaya dialogue and culturally familiar details. Follow current barangay and government instructions during an actual emergency.": "Gilaraw ang salida nga mogamit og dayalogo sa Bisaya ug pamilyar nga detalye sa kultura. Sa tinuod nga emerhensya, sunda ang kasamtangang instruksyon sa barangay ug gobyerno.",
    "About the project": "Mahitungod sa proyekto",
    "Rainfall warning levels and what to do during a flood": "Mga lebel sa pasidaan sa ulan ug unsay buhaton atol sa baha",
    "Select a warning level to review preparedness actions. This learning aid does not provide live alerts; follow current PAGASA and barangay announcements.": "Pilia ang lebel sa pasidaan aron makita ang angay nga pagpangandam. Dili kini live nga pasidaan; sunda ang mga pahibalo sa PAGASA ug barangay.",
    "Previous warning": "Miaging pasidaan",
    "Previous": "Miagi",
    "Next warning": "Sunod nga pasidaan",
    "Next": "Sunod",
    "Rainfall warnings": "Mga pasidaan sa ulan",
    "Choose warning": "Pilia ang pasidaan",
    "Yellow warning": "Dilaw nga pasidaan",
    "Flood alert level guide": "Giya sa mga lebel sa pasidaan sa baha",
    "Know what each river warning stage means and what to do the moment it's called.": "Hibaloi ang kahulogan sa matag lebel sa pasidaan sa suba ug unsay angay buhaton kon ipahibalo kini.",
    "ALERT - YELLOW": "ALERTO - DILAW",
    "Yellow Alert Level": "Lebel sa Dilaw nga Alerto",
    "Matina River water level is steadily rising. Stay alert, charge all phones and prepare to stay tuned to official broadcasts, and check your go-bag.": "Padayon sa pagsaka ang lebel sa tubig sa Suba sa Matina. Pagmatngon, i-charge ang mga telepono, paminaw sa opisyal nga mga pahibalo, ug susiha ang imong go-bag.",
    "Trigger · 2.0m river level": "Sukdanan · 2.0 m nga lebel sa suba",
    "Possible flooding in low-lying areas. Monitor official updates and prepare your household.": "Posible ang pagbaha sa ubos nga mga lugar. Bantayi ang opisyal nga pahibalo ug andama ang panimalay.",
    "Rainfall rate: 7.5–15 mm/hour": "Kusog sa pag-ulan: 7.5–15 mm/oras",
    "Orange warning": "Kahel nga pasidaan",
    "ALERT - ORANGE": "ALERTO - KAHEL",
    "Orange Alert Level": "Lebel sa Kahel nga Alerto",
    "Water is approaching riverbank capacity. Prepare for evacuation, plan routes and prepare with disabilities for early movement to evacuation centers.": "Hapit na mosobra ang tubig sa pangpang sa suba. Pag-andam sa pagbakwit, pagplano sa agianan, ug tabangi ang mga tawong adunay kapansanan nga makaadto og sayo sa mga sentro sa pagbakwit.",
    "Trigger · 3.0m river level": "Sukdanan · 3.0 m nga lebel sa suba",
    "Flooding is dangerous. Stay alert and prepare to evacuate when instructed.": "Delikado ang baha. Pagmatngon ug pag-andam sa pagbakwit kon sugoon.",
    "Rainfall rate: 15–30 mm/hour": "Kusog sa pag-ulan: 15–30 mm/oras",
    "Red warning": "Pula nga pasidaan",
    "ALERT - RED": "ALERTO - PULA",
    "Red Evacuation Level": "Lebel sa Pula nga Pagbakwit",
    "Imminent river overflow. Evacuate immediately following designated community escape routes to high ground or assigned evacuation shelters.": "Hapit na moawas ang suba. Bakwit dayon subay sa gitudlong agianan sa komunidad paingon sa taas nga dapit o gitudlong sentro sa pagbakwit.",
    "Trigger · 4.0m river level": "Sukdanan · 4.0 m nga lebel sa suba",
    "Serious flooding is expected. Act now: follow official instructions and evacuate to a safe area.": "Gilauman ang grabeng pagbaha. Lihok dayon: sunda ang opisyal nga instruksyon ug pagbakwit ngadto sa luwas nga dapit.",
    "Rainfall rate: more than 30 mm/hour": "Kusog sa pag-ulan: labaw sa 30 mm/oras",
    "Alert level 1": "Lebel sa alerto 1",
    "Alert level 2": "Lebel sa alerto 2",
    "Alert level 3": "Lebel sa alerto 3",
    "Monitor PAGASA and barangay updates.": "Bantayi ang mga pahibalo sa PAGASA ug barangay.",
    "Check that your go bag is complete.": "Susiha kon kompleto ang imong bag pang-emerhensya.",
    "Watch the river and nearby canals.": "Bantayi ang suba ug mga kanal sa duol.",
    "Prepare to move things to higher ground.": "Pag-andam sa pagbalhin sa mga butang ngadto sa mas taas nga dapit.",
    "Get ready to evacuate at any moment.": "Pag-andam sa pagbakwit bisan kanus-a.",
    "Bring children, elderly and PWDs to safety first.": "Unaha pagdala sa luwas nga dapit ang mga bata, tigulang, ug PWD.",
    "Charge phones and keep your go bag by the door.": "I-charge ang mga telepono ug ibutang ang bag duol sa pultahan.",
    "Avoid crossing rivers and flooded roads.": "Ayaw pagtabok sa suba ug mga dalan nga gibahaan.",
    "Evacuate now to your designated center.": "Bakwit dayon ngadto sa gitudlo nga sentro.",
    "Turn off the main power before leaving.": "Palonga ang kuryente sa main switch sa dili pa mobiya.",
    "Follow instructions from barangay responders.": "Sunda ang instruksyon sa mga tigresponde sa barangay.",
    "Do not return until it is declared safe.": "Ayaw pagbalik hangtod ideklarang luwas na.",
    "Play example tone": "Patugtoga ang pananglitan nga tunog",
    "Stop siren": "Hunonga ang sirena",
    "Sound not supported": "Dili suportado ang tunog",
    "Demonstration sound only. It is not an official warning signal.": "Pananglitan nga tunog lamang kini. Dili kini opisyal nga signal sa pasidaan.",
    "Use official alerts": "Sunda ang opisyal nga mga pasidaan",
    "Warning levels shown here are for learning only. They are not live rainfall or river readings.": "Alang lamang sa pagkat-on ang mga lebel sa pasidaan dinhi. Dili kini live nga sukod sa ulan o suba.",
    "When an official evacuation instruction is issued, follow it immediately and contact emergency responders if needed.": "Kon adunay opisyal nga sugo sa pagbakwit, sunda dayon kini ug kontaka ang mga tigresponde kon gikinahanglan.",
    "LEARN: WHAT TO DO": "PAGKAT-ON: UNSAY BUHATON",
    "Previous slide": "Miaging panid",
    "Next slide": "Sunod nga panid",
    "Choose slide": "Pilia ang panid",
    "Source:": "Tinubdan:",
    "DOST-PAGASA — Flood Safety Rules": "DOST-PAGASA — Mga Lagda sa Kaluwasan sa Baha",
    "UNICEF Philippines — Emergency Go-Bag Checklist": "UNICEF Philippines — Checklist sa bag pang-emerhensya",
    "BEFORE THE FLOOD": "SA WALA PA ANG BAHA",
    "WHEN WARNED OF FLOOD": "KON GIPAHIBALO SA BAHA",
    "DURING THE FLOOD": "ATOL SA BAHA",
    "AFTER THE FLOOD": "HUMAN SA BAHA",
    "Find out how often your location is likely to be flooded.": "Hibaloi kon unsa kasubsob mabahaan ang inyong lugar.",
    "Know the flood warning system in your community and be sure your family knows it.": "Hibaloi ang sistema sa pasidaan sa baha sa inyong komunidad ug siguroha nga nahibalo usab niini ang inyong pamilya.",
    "Keep informed about daily weather conditions.": "Paminaw sa adlaw-adlaw nga balita bahin sa panahon.",
    "Designate an evacuation area for the family and livestock.": "Pilia daan ang luwas nga balhinan sa pamilya ug kahayopan.",
    "Assign family members tasks and responsibilities according to an evacuation plan.": "Hatagi ang matag sakop sa pamilya og mga buluhaton ug responsibilidad sumala sa plano sa pagbakwit.",
    "Keep a stock of food which requires little cooking and refrigeration; electric power may be interrupted.": "Andama ang pagkaong dili kaayo lutoon o ibutang sa refrigerator kay mahimong maputol ang kuryente.",
    "Keep a transistorized radio and flashlight with spare batteries, emergency cooking equipment, candies, matches and first aid kit handy in case of emergency.": "Ibutang sa dali makuhang lugar ang radyo, flashlight ug ekstrang baterya, gamit sa pagluto, kandila, posporo, ug first-aid kit.",
    "Store supplies and other household effects above expected flood water level.": "Ibutang ang mga suplay ug gamit sa balay sa ibabaw sa gilaom nga lebel sa tubig-baha.",
    "Securely anchor weak dwellings and items.": "Lig-ona ug ihigot pag-ayo ang huyang nga balay ug mga butang.",
    "Watch for rapidly rising flood waters.": "Pagbantay sa paspas nga pagsaka sa tubig-baha.",
    "Listen to your radio for emergency instructions.": "Paminaw sa radyo alang sa mga instruksyon sa emerhensya.",
    "If you find it necessary to evacuate, move to a safe area before access is cut off by flood waters.": "Kon kinahanglan mobakwit, adto dayon sa luwas nga lugar sa dili pa maputol ang agianan tungod sa tubig-baha.",
    "Store drinking water in containers, water service may be interrupted.": "Tipigi ang tubig nga imnon sa mga sudlanan kay mahimong maputol ang suplay sa tubig.",
    "Move household belongings to upper levels.": "Ibalhin ang mga gamit sa balay ngadto sa mas taas nga andana.",
    "Get livestock to higher ground.": "Ibalhin ang kahayopan ngadto sa mas taas nga lugar.",
    "Turn off electricity at the main switch in the building before evacuating and also lock your house.": "Palonga ang kuryente sa main switch sa dili pa mobakwit, ug trangkahi ang balay.",
    "Avoid areas subject to sudden flooding.": "Likayi ang mga lugar nga kalit nga mabahaan.",
    "Do not attempt to cross rivers or streams when water is above your knees.": "Ayaw tabok sa suba o sapa kon mas taas sa tuhod ang tubig.",
    "Beware of water-covered roads and bridges.": "Pagmatngon sa mga dalan ug tulay nga natabonan sa tubig.",
    "Avoid unnecessary exposure to the elements.": "Likayi ang dili kinahanglang pag-atubang sa kusog nga ulan, hangin, o katugnaw.",
    "Do not go swimming or boating in swollen rivers.": "Ayaw paglangoy o pagsakay og bangka sa mga suba nga kusog ang sulog.",
    "Eat only well-cooked food. Protect leftovers against contamination.": "Kaon lamang og pagkaong hingpit naluto. Panalipdi ang salin aron dili mahugawan.",
    "Drink clean or preferably boiled water ONLY.": "Inom lamang og limpyo o mas maayo kung gipabukal nga tubig.",
    "Re-enter the dwelling cautiously using a flashlight, not a lantern or torch. Flammable materials may be inside.": "Sa pagbalik sa balay, pagmatngon ug paggamit og flashlight imbes lampara o sulo; basin adunay dali masunog nga butang sa sulod.",
    "Be alert for fire hazards like broken wires.": "Pagbantay sa mga posibleng hinungdan sa sunog sama sa mga naputol nga alambre.",
    "Do not eat food or drink water until they have been checked for flood-water contamination.": "Ayaw kaon o inom hangtod masusi kon nahugawan ba kini sa tubig-baha.",
    "Report broken utility lines (electricity, water, gas, and telephone) to the appropriate authorities.": "Ireport sa angay nga mga awtoridad ang mga naputol nga linya sa kuryente, tubig, gas, ug telepono.",
    "Do not turn on the main switch or use appliances and other equipment until they have been checked by a competent electrician.": "Ayaw paandara ang main switch o mga gamit sa kuryente hangtod masusi kini sa kwalipikadong elektrisyan.",
    "Consult health authorities for immunization requirements.": "Pangutan-a ang mga awtoridad sa panglawas bahin sa gikinahanglang mga bakuna.",
    "Do not go into disaster areas. Your presence might hamper rescue and other emergency operations.": "Ayaw pagsulod sa mga lugar nga naapektuhan sa katalagman. Mahimong makababag ang imong presensya sa mga operasyon sa pagpangita, pagluwas, ug emerhensya.",
    "Emergency hotlines": "Mga numero sa emerhensya",
    "Call 911 first for an immediate emergency. Tap a number to call it from your phone.": "Tawagi una ang 911 kon adunay emerhensya. Pislita ang numero aron motawag gamit ang imong telepono.",
    "Contact": "Kontaka",
    "Critical contact numbers": "Importante nga mga numero sa pagkontak",
    "Reach official disaster responders and local barangay leaders instantly.": "Kontaka dayon ang mga opisyal nga responder sa katalagman ug mga lider sa barangay.",
    "Davao City Central 911": "Sentral nga 911 sa Davao City",
    "Primary 24/7 emergency responder for medical, rescue, and fire emergencies across Davao City.": "Pangunang responder sa emerhensya 24/7 alang sa medikal, pagluwas, ug sunog sa tibuok Davao City.",
    "Dial 911": "Tawag sa 911",
    "CDRRMO Davao Landlines": "Mga landline sa CDRRMO Davao",
    "City Disaster Risk Reduction and Management Office for flood monitoring updates.": "Opisina sa Pagpakunhod ug Pagdumala sa Risgo sa Kalamidad sa siyudad alang sa mga pahibalo sa pagbantay sa baha.",
    "CDRRMO Mobile Lines": "Mga mobile line sa CDRRMO",
    "Direct mobile hotlines for the disaster office when landlines are busy or unreachable.": "Direktang mga mobile hotline sa opisina sa katalagman kon busy o dili makontak ang mga landline.",
    "Globe": "Globe",
    "Smart": "Smart",
    "Bureau of Fire Protection": "Bureau of Fire Protection",
    "Davao City fire suppression and rescue response.": "Pagpalong sa sunog ug serbisyo sa pagluwas sa Davao City.",
    "PNP Emergency": "Emerhensya sa PNP",
    "Philippine National Police emergency response line.": "Numero sa pagtubag sa emerhensya sa Philippine National Police.",
    "Dial 117": "Tawag sa 117",
    "Philippine Red Cross — Davao": "Philippine Red Cross — Davao",
    "Emergency medical assistance, blood services, and disaster relief operations.": "Tabang medikal sa emerhensya, serbisyo sa dugo, ug operasyon sa pagtabang human sa katalagman.",
    "Other useful contacts:": "Uban pang mapuslanong kontak:",
    "Barangay Matina Pangi Hall · 0951 361 7703": "Barangay Hall sa Matina Pangi · 0951 361 7703",
    "NDRRMC · (02) 8911-1406": "NDRRMC · (02) 8911-1406",
    "PAGASA · (02) 8284-0800": "PAGASA · (02) 8284-0800",
    "Philippine Red Cross national hotline · 143": "Nasudnong hotline sa Philippine Red Cross · 143",
    "Confirm local hotline availability with the relevant office before relying on it.": "Kumpirmaha sa may kalabotang opisina kon aktibo ang lokal nga hotline sa dili pa mosalig niini.",
    "Primary emergency response": "Pangunang tubag sa emerhensya",
    "911 · 24/7 emergency response": "911 · serbisyo sa emerhensya 24/7",
    "Barangay Matina Pangi Hall": "Barangay Hall sa Matina Pangi",
    "Please confirm the barangay number and its emergency availability with the barangay before relying on it.": "Palihog kumpirmaha sa barangay ang numero ug kon magamit ba kini sa emerhensya sa dili pa mosalig niini.",
    "Davao City CDRRMO": "CDRRMO sa Davao City",
    "Globe call / text": "Tawag / text sa Globe",
    "Smart alternative": "Alternatibong numero sa Smart",
    "Fire response": "Tubag sa sunog",
    "Bureau of Fire Protection (Davao City)": "Bureau of Fire Protection (Davao City)",
    "Immediate fire emergency": "Dinaliang emerhensya sa sunog",
    "Call 911": "Tawagi ang 911",
    "Other national hotlines": "Ubang mga numero sa nasudnong emerhensya",
    "Philippine Red Cross": "Philippine Red Cross",
    "NDRRMC operations center": "Sentro sa operasyon sa NDRRMC",
    "AHON TA!: A 2.5D Animation for Community-Based Flood Hazard Awareness in Matina Pangi, Davao City.": "AHON TA!: 2.5D nga Animasyon alang sa Kahibalo sa Kapeligrohan sa Baha sa Komunidad sa Matina Pangi, Davao City.",
    "AHON TA! capstone project logo": "Logo sa proyekto sa capstone sa AHON TA!",
    "Floods can happen fast, and early action saves lives. AHON TA! is a short 2.5D animated film and website made to help the people of Barangay Matina Pangi get ready before a flood: take warnings seriously, prepare a go-bag, know where the evacuation centers are, and leave right away when the barangay calls for evacuation.": "Paspas moabot ang baha, ug makaluwas og kinabuhi ang sayong paglihok. Ang AHON TA! usa ka mubo nga 2.5D animated nga salida ug website nga motabang sa mga taga-Barangay Matina Pangi sa pagpangandam sa dili pa mobaha: seryosohon ang mga pasidaan, mag-andam og go-bag, hibaloan ang mga sentro sa pagbakwit, ug mobiya dayon kon magpahibalo ang barangay sa pagbakwit.",
    "What you'll find here": "Unsa ang makita dinhi",
    "The film:": "Ang salida:",
    "a story about what can happen when early warnings are ignored": "usa ka sugilanon mahitungod sa posibleng mahitabo kon pasagdan ang sayong mga pasidaan",
    "Preparedness guides:": "Mga giya sa pagpangandam:",
    "a go-bag checklist and flood safety tips": "checklist sa go-bag ug mga tambag sa kaluwasan panahon sa baha",
    "Evacuation info:": "Impormasyon sa pagbakwit:",
    "designated evacuation centers in Matina Pangi": "mga gitudlong sentro sa pagbakwit sa Matina Pangi",
    "Evaluation form:": "Porma sa pagtimbang-timbang:",
    "share what you think of the film and website through the separate research form": "ipaambit ang imong hunahuna bahin sa salida ug website pinaagi sa bulag nga porma sa panukiduki",
    "Who it's for": "Kinsa ang makagamit niini",
    "Matina Pangi residents first, as well as barangay officials, BDRRMO responders, and disaster-response volunteers who can use it in community awareness activities.": "Una kini alang sa mga residente sa Matina Pangi, ingon man sa mga opisyal sa barangay, mga tigresponde sa BDRRMO, ug mga boluntaryo sa pagtubag sa katalagman nga makagamit niini sa mga kalihokan sa pagpahibalo sa komunidad.",
    "Please note": "Palihog hinumdomi",
    "This website is for education and awareness only. It does not provide live flood monitoring, emergency dispatch, or official evacuation orders. During an emergency, always follow instructions from your barangay officials and the BDRRMO.": "Alang lamang sa edukasyon ug pagpahibalo kining website. Wala kini maghatag og live nga pagmonitor sa baha, pagpadala og emerhensiyang tabang, o opisyal nga mando sa pagbakwit. Sa panahon sa emerhensya, kanunay sunda ang mga instruksyon sa mga opisyal sa barangay ug sa BDRRMO.",
    "AHON TA! is a capstone project by NightShift Studio, BSEMC – Digital Animation Technology, Jose Maria College Foundation, Inc.": "Ang AHON TA! usa ka proyekto sa capstone sa NightShift Studio, BSEMC – Digital Animation Technology, Jose Maria College Foundation, Inc.",
    "Researchers": "Mga tigdukiduki",
    "Project team": "Grupo sa proyekto",
    "The people behind the project": "Ang mga nagpaluyo sa proyekto",
    "Jose Maria College Foundation Inc.": "Jose Maria College Foundation Inc.",
    "Privacy & research": "Pribasiya ug panukiduki",
    "Matina Pangi · Davao City": "Matina Pangi · Davao City",
    "Back to top": "Balik sa ibabaw",
    "Study evaluation": "Pagtimbang-timbang sa pagtuon",
    "After the film showing, participants complete one post-survey using a Knowledge, Attitudes, and Practices (KAP) assessment; no pre-survey is administered. The survey is conducted separately. The visitor counter uses a random browser cookie to maintain anonymous total and active counts; this site does not collect names or survey responses.": "Human sa pagpakita sa salida, motubag ang mga partisipante og usa ka post-survey gamit ang pagtimbang-timbang sa Kahibalo, Panglantaw, ug mga Binuhatan (KAP); walay pre-survey nga ipahigayon. Gilain ang pagdumala sa surbey. Gigamit sa ihap sa mga bisita ang random nga cookie sa browser aron maihap ang kinatibuk-an ug mga bisita karon; dili mangolekta kini nga website og mga ngalan o tubag sa surbey.",
    "Please select your participant category below (Resident, DRRM Expert, IT Expert, or EMC Expert) and click the corresponding link to complete the evaluation form.": "Palihog pilia ang kategorya sa partisipante sa ubos (Residente, Eksperto sa DRRM, Eksperto sa IT, o Eksperto sa EMC) ug i-klik ang katugbang nga link aron makompleto ang porma sa pagtimbang-timbang.",
    "Residents": "Mga residente",
    "IT Experts": "Mga eksperto sa IT",
    "DRRM Experts": "Mga eksperto sa DRRM",
    "EMC Experts": "Mga eksperto sa EMC",
    "Open Residents evaluation form": "Ablihi ang porma sa pagtimbang-timbang alang sa mga residente",
    "Open IT Experts evaluation form": "Ablihi ang porma sa pagtimbang-timbang alang sa mga eksperto sa IT",
    "Open DRRM Experts evaluation form": "Ablihi ang porma sa pagtimbang-timbang alang sa mga eksperto sa DRRM",
    "Open EMC Experts evaluation form": "Ablihi ang porma sa pagtimbang-timbang alang sa mga eksperto sa EMC",
    "© 2026 AHON TA! Capstone Project": "© 2026 Proyekto sa Capstone sa AHON TA!",
    "Local information": "Impormasyon sa lugar",
    "Evacuation centers in Matina Pangi": "Mga sentro sa pagbakwit sa Matina Pangi",
    "Official evacuation centers": "Opisyal nga mga sentro sa pagbakwit",
    "Barangay Hall": "Barangay Hall",
    "Matina Elementary School": "Matina Elementary School",
    "Evacuation map": "Mapa sa pagbakwit",
    "Know where to go before the water rises — mapped for Barangay Matina Pangi.": "Hibaloa asa moadto sa dili pa mosaka ang tubig — mapa alang sa Barangay Matina Pangi.",
    "Matina Pangi Elementary School": "Matina Pangi Elementary School",
    "Purok 3-A Gymnasium Monteritz": "Purok 3-A Gymnasium Monteritz",
    "Evacuation site": "Sentro sa pagbakwit",
    "Get directions": "Pangitaa ang direksyon",
    "Show Matina Pangi Elementary School on the map": "Ipakita ang Matina Pangi Elementary School sa mapa",
    "Show Barangay Matina Pangi Hall on the map": "Ipakita ang Barangay Matina Pangi Hall sa mapa",
    "Show Purok 3-A Gymnasium Monteritz on the map": "Ipakita ang Purok 3-A Gymnasium Monteritz sa mapa",
    "Designated evacuation sites": "Mga gitudlong sentro sa pagbakwit",
    "Km. 9, Talomo, Davao City. Select to show this designated evacuation site on the map.": "Km. 9, Talomo, Davao City. Pilia aron ipakita kining gitudlong sentro sa pagbakwit sa mapa.",
    "Matina Pangi Road, Purok 8-A. Select to show this designated evacuation site on the map.": "Matina Pangi Road, Purok 8-A. Pilia aron ipakita kining gitudlong sentro sa pagbakwit sa mapa.",
    "Purok 3-A, Monteritz, Matina Pangi, Davao City. Select to show this designated evacuation site on the map.": "Purok 3-A, Monteritz, Matina Pangi, Davao City. Pilia aron makita kining gitakdang evacuation site sa mapa.",
    "Confirm which center is open and the safest route with Barangay Matina Pangi before travelling. Follow barangay and responder instructions during an emergency.": "Kumpirmaha sa Barangay Matina Pangi kon hain nga sentro ang abli ug unsay labing luwas nga agianan sa dili pa mobiyahe. Sunda ang instruksyon sa barangay ug mga tigresponde panahon sa emerhensya.",
    "Map shows the three designated evacuation sites. Site positions are approximate; confirm availability with the barangay.": "Gipakita sa mapa ang tulo ka gitudlong sentro sa pagbakwit. Banabana ang ilang lokasyon; kumpirmaha ang pagkaanaa niini sa barangay.",
    "Find places on the map": "Pangitaa ang mga lugar sa mapa",
    "Use the map to view the approximate Matina Pangi area. Allow location access to see your current position and open a search for nearby evacuation centers.": "Gamita ang mapa aron makita ang banabana nga lugar sa Matina Pangi. Tugoti ang paggamit sa lokasyon aron makita ang imong nahimutangan ug mangita og duol nga mga sentro sa pagbakwit.",
    "Map search results are for reference only and may not reflect current availability. Confirm your route with Barangay Matina Pangi. In an emergency, follow barangay and responder instructions.": "Alang lamang sa pakisayran ang mga resulta sa pagpangita sa mapa ug basin dili kini magpakita sa kasamtangang pagkaanaa sa mga lugar. Kumpirmaha sa Barangay Matina Pangi ang imong agianan. Sa emerhensya, sunda ang instruksyon sa barangay ug mga tigresponde.",
    "Use my location": "Gamita ang akong lokasyon",
    "Search evacuation centers": "Pangitaa ang mga sentro sa pagbakwit",
    "Map centered on the approximate Matina Pangi area. Your location is only used if you choose to share it.": "Nakasentro ang mapa sa banabana nga lugar sa Matina Pangi. Gamiton lamang ang imong lokasyon kon mopili ka sa pagpaambit niini.",
    "Interactive map centered on Matina Pangi, Davao City": "Interactive nga mapa nga nakasentro sa Matina Pangi, Davao City",
    "Interactive map with the official Matina Pangi Elementary School, Barangay Matina Pangi Hall, and Purok 3-A Gymnasium Monteritz evacuation sites": "Mapa nga mapanglihok nga nagpakita sa opisyal nga mga sentro sa pagbakwit: Matina Pangi Elementary School, Barangay Matina Pangi Hall, ug Purok 3-A Gymnasium Monteritz",
    "A JavaScript library for interactive maps": "Usa ka JavaScript library alang sa mga mapa nga mapanglihok",
    "1 of 4": "1 sa 4",
    "2 of 4": "2 sa 4",
    "3 of 4": "3 sa 4",
    "4 of 4": "4 sa 4",
    "carousel": "sunod-sunod nga panel",
    "slide": "panid",
    "Zoom in": "Padak-a ang mapa",
    "Zoom out": "Gamay-i ang mapa",
    "Loading interactive map…": "Nagkarga sa interactive nga mapa…",
    "Map data ©": "Datos sa mapa ©",
    "Tiles ©": "Mga tile sa mapa ©",
    "— Source: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, etc.": "— Tinubdan: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, ug uban pa.",
    "Site positions ©": "Mga lokasyon sa lugar ©",
    "(approximate). Map tiles ©": "(banabana). Mga tile sa mapa ©",
    "The map marker is an approximate area center, not an evacuation center.": "Banabana nga sentro sa lugar ang marka sa mapa, dili sentro sa pagbakwit.",
    ". The map marker is an approximate area center, not an evacuation center.": ". Banabana nga sentro sa lugar ang marka sa mapa, dili sentro sa pagbakwit.",
    "Practical readiness": "Praktikal nga pagpangandam",
    "Build your flood go bag": "Andama ang imong bag pang-emerhensya sa baha",
    "Prepare": "Pag-andam",
    "Emergency Go-Bag Checklist": "Checklist sa bag pang-emerhensya",
    "Check off items as you pack them to measure your household's emergency readiness.": "Markahi ang mga butang samtang giputos aron masukod ang pagpangandam sa inyong panimalay alang sa emerhensya.",
    "Emergency kit readiness": "Pagpangandam sa emergency kit",
    "complete": "nahuman",
    "Gather what your household needs and check items as you pack. Your progress saves automatically in this browser on this device. Use this as a digital guide; no printing is needed.": "Tigoma ang gikinahanglan sa inyong panimalay ug markahi samtang giputos. Awtomatikong ma-save ang imong pag-uswag niining browser ug device. Gamita kini isip digital nga giya; dili na kinahanglan mag-imprinta.",
    "Previous checklist progress could not be loaded. Current progress is saved here.": "Dili mabasa ang miaging pag-uswag sa checklist. Dinhi ma-save ang bag-ong pag-uswag.",
    "Checklist progress could not be saved in this browser.": "Dili ma-save ang checklist niining browser.",
    "Clear all": "Tangtanga ang tanan",
    "Assessment complete! Your go bag checklist is done.": "Kompleto na ang pagtimbang-timbang! Nahuman na ang imong listahan sa bag pang-emerhensya.",
    "Go bag checklist": "Listahan sa bag pang-emerhensya",
    "Assessment complete!": "Kompleto na!",
    "You checked every item. Your household go bag is ready to review. The checklist will reset when you close this bag checklist.": "Namatikdan na nimo ang tanang butang. Andam na susihon ang bag pang-emerhensya sa inyong panimalay. I-reset ang checklist inig sirado nimo sa checklist sa bag pang-emerhensya.",
    "Got it": "Nasabtan",
    "Go bag packing progress": "Pag-uswag sa pag-andam sa bag pang-emerhensya",
    "0 of 17 packed": "0 sa 17 naiputos",
    "Approximate Matina Pangi area center. This is not an evacuation-center marker.": "Banabana nga sentro sa Matina Pangi. Dili kini marka sa sentro sa pagbakwit.",
    "Your current location": "Imong kasamtangang lokasyon",
    "Toiletries": "Mga gamit sa kahinlo",
    "COVID-19 safety kit": "Kit sa kaluwasan batok sa COVID-19",
    "Mask, alcohol, and other items for COVID-19 protection.": "Maskara, alkohol, ug uban pang gamit batok sa COVID-19.",
    "Antibacterial soap": "Sabon nga panlaban sa kagaw",
    "Pack soap for handwashing and personal hygiene.": "Pagdala og sabon para sa paghugas sa kamot ug personal nga kahinlo.",
    "Toothbrush and toothpaste": "Toothbrush ug toothpaste",
    "Bring a toothbrush and toothpaste for each family member.": "Pagdala og toothbrush ug toothpaste para sa matag sakop sa pamilya.",
    "Extra clothes": "Mga ekstrang sinina",
    "Pack one change of clothes for every family member.": "Pag-andam og ekstrang sinina para sa matag sakop sa pamilya.",
    "Mosquito repellent": "Pampapahawa sa lamok",
    "Protect your family from mosquito bites.": "Panalipdi ang pamilya batok sa mga pinaakan sa lamok.",
    "Menstrual pads": "Mga napkin sa regla",
    "Pack enough menstrual pads for the emergency period.": "Pagdala og igo nga napkin sa regla alang sa emerhensya.",
    "Diapers and baby wipes": "Mga diaper ug wet wipes para sa mga bata",
    "Pack enough diapers and wet wipes for babies.": "Pag-andam og igong diaper ug wet wipes para sa mga masuso.",
    "Soap & toothbrush": "Sabon ug toothbrush",
    "Include toothpaste.": "Iapil ang toothpaste.",
    "Hygiene & masks": "Mga gamit sa kahinlo ug mask",
    "Pack personal hygiene supplies.": "Ibutang ang personal nga mga gamit sa kahinlo.",
    "Sanitary pads": "Mga napkin",
    "Add personal care essentials.": "Iapil ang importanteng gamit sa personal nga pag-atiman.",
    "Diapers & wipes": "Lampin ug wet wipes",
    "For babies and young children.": "Alang sa mga masuso ug gagmayng bata.",
    "Food & medicines": "Pagkaon ug tambal",
    "Food, Medicines & First Aid Kit": "Pagkaon, Tambal ug Kahon sa Pangunang Lunas",
    "Drinking water": "Tubig imnon",
    "Pack enough safe drinking water for your household.": "Pag-andam og igo ug luwas nga tubig imnon para sa inyong panimalay.",
    "Ready-to-eat food": "Andam kaonong pagkaon",
    "Ready-to-eat nonperishable food": "Andam kaonon nga pagkaon nga dili dali madaot",
    "Choose non-perishable food that is easy to prepare.": "Pagpili og pagkaon nga dili dali madaot ug sayon andamon.",
    "First aid & medicines": "Pangunang lunas ug mga tambal",
    "Alcohol, bandages, antiseptics, and tweezers.": "Alkohol, bendahe, antiseptic, ug sipit.",
    "First-aid and wound-care supplies.": "Mga gamit sa pangunang lunas ug pag-atiman sa samad.",
    "Medicines for fever, cough, colds, diarrhea, and other illnesses": "Mga tambal para sa hilanat, ubo, sip-on, kalibanga, ug uban pang sakit",
    "Include household medicines and prescriptions.": "Iapil ang tambal sa panimalay ug mga gireseta sa doktor.",
    "Thermometer": "Termometro",
    "Pack a working thermometer.": "Pagdala og termometro nga magamit.",
    "Vitamins and medicines for babies": "Mga bitamina ug tambal para sa mga masuso",
    "Bring the vitamins and medicines needed by babies.": "Pagdala sa mga bitamina ug tambal nga gikinahanglan sa mga masuso.",
    "Emergency Tools": "Mga gamit alang sa emerhensya",
    "Flashlight": "Hayag (flashlight)",
    "Hand-crank or battery-powered flashlight": "Flashlight nga paandaron sa kamot o baterya",
    "Bring a hand-crank or battery-powered flashlight.": "Pagdala og flashlight nga paandaron sa kamot o baterya.",
    "Power bank": "Power bank",
    "Fully charged power bank": "Power bank nga puno ang karga",
    "Charge the power bank before an emergency.": "I-charge ang power bank sa dili pa ang emerhensya.",
    "Whistle": "Pito",
    "Whistle for every family member, including children": "Pito para sa matag sakop sa pamilya, apil ang mga bata",
    "Prepare one whistle for every family member.": "Pag-andam og tagsa-tagsa ka pito para sa matag sakop sa pamilya.",
    "Candles and matches": "Kandila ug posporo",
    "Keep candles and matches dry and safely stored.": "Tipigi nga uga ug luwas ang kandila ug posporo.",
    "Rope": "Lig-on nga pisi",
    "Pack a strong rope.": "Pagdala og lig-on nga pisi.",
    "Rain gear & clothes": "Gamit sa ulan ug sinina",
    "Dry clothes and sturdy footwear.": "Uga nga sinina ug lig-on nga sapin.",
    "Portable radio": "Madadalang radyo",
    "Bring a battery-powered or hand-crank radio.": "Pagdala og radyo nga paandaron sa baterya o kamot.",
    "Blanket": "Habol",
    "Pack a blanket for warmth and comfort.": "Pagdala og habol para sa kainit ug kahupayan.",
    "Notebook & contacts": "Notbuk ug mga kontak",
    "Notebook and pencil": "Notbuk ug lapis",
    "Keep a notebook and pencil for notes.": "Pag-andam og notbuk ug lapis para sa mga nota.",
    "Emergency numbers, including barangay or LGU contact numbers": "Mga numero sa emerhensya, apil ang mga numero sa barangay o LGU",
    "Keep important emergency contacts together and accessible.": "Tipigi nga magkauban ug dali makuha ang mga importanteng kontak sa emerhensya.",
    "Comfort item": "Paboritong butang nga makapahupay",
    "Comfort item or toy for children": "Butang nga makapahupay o dulaan para sa mga bata",
    "Pack a familiar toy or comfort item for each child.": "Pagdala og pamilyar nga dulaan o butang nga makapahupay para sa matag bata.",
    "Important documents & cash": "Mga importanteng dokumento ug kuwarta",
    "Important Documents & Cash": "Mga Importanteng Dokumento ug Kuwarta",
    "Emergency cash": "Kuwarta alang sa emerhensya",
    "Emergency cash, ATM card, or passbook": "Kuwarta pang-emerhensya, ATM card, o passbook",
    "Bring emergency cash and your ATM card or passbook.": "Pagdala og kuwarta pang-emerhensya ug ATM card o passbook.",
    "IDs & documents": "Mga ID ug dokumento",
    "Government-issued IDs": "Mga ID nga gi-isyu sa gobyerno",
    "Keep identification documents protected and accessible.": "Panalipdi ug ipabilin nga dali makuha ang mga dokumento sa pag-ila.",
    "ID with blood type and emergency contact information": "ID nga adunay tipo sa dugo ug impormasyon sa kontak sa emerhensya",
    "Make blood type and emergency contact information easy to find.": "Siguroha nga dali makita ang tipo sa dugo ug impormasyon sa kontak sa emerhensya.",
    "Important documents, including passports, birth and marriage certificates, property and insurance documents, medical records, and more": "Mga importanteng dokumento, lakip ang pasaporte, sertipiko sa pagkatawo ug kaminyoon, papeles sa kabtangan ug insurance, rekord medikal, ug uban pa",
    "Store important documents in a waterproof container.": "Ibutang ang importanteng mga dokumento sa sudlanan nga dili masudlan og tubig.",
    "Important papers": "Mga importanteng papeles",
    "Protect essential records and contacts.": "Panalipdi ang importanteng rekord ug mga kontak.",
    "Go bag ready!": "Andam na ang bag pang-emerhensya!",
    "of": "sa",
    "packed": "naiputos",
    "Change language to Bisaya": "Usba ang pinulongan ngadto sa Bisaya",
    "Change language to English": "Usba ang pinulongan ngadto sa English",
    "Open menu": "Ablihi ang menu",
    "Close menu": "Sirad-i ang menu",
    "Map tiles could not load. Check your internet connection or use the map-search link.": "Wala makarga ang mga detalye sa mapa. Susiha ang koneksyon sa internet o gamita ang link sa pagpangita.",
    "Location is not supported by this browser. You can still search for centers around Matina Pangi.": "Dili suportado niini nga browser ang lokasyon. Makapangita gihapon ka og sentro sa palibot sa Matina Pangi.",
    "Requesting your location permission…": "Nangayo og pagtugot sa paggamit sa imong lokasyon…",
    "Your location is shown on this map. Select “Search evacuation centers” to search near you. The browser shares location only after your permission.": "Gipakita na sa mapa ang imong lokasyon. Pilia ang “Pangitaa ang mga sentro sa pagbakwit” aron mangita sa duol. Ipaambit lamang sa browser ang lokasyon human sa imong pagtugot.",
    "Location permission was denied. Allow location access in your browser or search around Matina Pangi instead.": "Wala gitugotan ang paggamit sa lokasyon. Tugoti kini sa browser o pangitaa na lang sa palibot sa Matina Pangi.",
    "Your location is unavailable right now. Try again or search around Matina Pangi instead.": "Dili makuha karon ang imong lokasyon. Sulayi pag-usab o pangitaa na lang sa palibot sa Matina Pangi.",
    "Getting your location took too long. Try again or search around Matina Pangi instead.": "Nadugay pagkuha sa imong lokasyon. Sulayi pag-usab o pangitaa na lang sa palibot sa Matina Pangi.",
    "Could not get your location. Search around Matina Pangi instead.": "Wala makuha ang imong lokasyon. Pangitaa na lang sa palibot sa Matina Pangi.",
    "The interactive map could not load. Use the search button to view evacuation-center results in Google Maps.": "Wala makarga ang interactive nga mapa. Gamita ang buton sa pagpangita aron makita ang mga resulta sa Google Maps.",
    "Map library unavailable. The search link is still available.": "Dili magamit ang librarya sa mapa. Magamit gihapon ang link sa pagpangita.",
    "Important information": "Importanteng impormasyon",
    "This website is developed solely for educational purposes and informational demonstrations. It is not intended to replace or serve as an alternative to official weather updates, weather forecasts, or news sources. Always refer to official weather agencies and trusted news sources for accurate, updated, and reliable information.": "Gihimo kini nga website alang lamang sa edukasyon ug pagpakita og impormasyon. Dili kini mopuli o magsilbing alternatibo sa opisyal nga mga pahibalo ug banabana sa panahon o mga tinubdan sa balita. Kanunay pagsalig sa opisyal nga mga ahensya sa panahon ug kasaligan nga mga tinubdan sa balita alang sa tukma, bag-o, ug kasaligan nga impormasyon.",
    "The film video has not been added yet. Place the final MP4 at": "Wala pa madugang ang video sa salida. Ibutang ang katapusang MP4 dinhi:"
  };
  var BISAYA_TO_ENGLISH = {};
  Object.keys(BISAYA).forEach(function (english) {
    if (!BISAYA_TO_ENGLISH[BISAYA[english]]) BISAYA_TO_ENGLISH[BISAYA[english]] = english;
  });
  var LANGUAGE_KEY = "ahonta-language";
  var currentLanguage = "en";
  try {
    currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "ceb" ? "ceb" : "en";
  } catch (e) {}

  function translate(value) {
    if (currentLanguage === "ceb") return BISAYA[value] || value;
    return BISAYA_TO_ENGLISH[value] || value;
  }

  var visitorRequestPending = false;
  function loadVisitorCount() {
    var totalCountElement = document.getElementById("visitor-count");
    var activeCountElement = document.getElementById("active-visitor-count");
    var navCountElement = document.getElementById("active-visitor-nav");
    if (!totalCountElement || !activeCountElement || !navCountElement || visitorRequestPending) return;
    visitorRequestPending = true;

    fetch("/api/visitors", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("Visitor counter returned HTTP " + response.status);
        return response.json();
      })
      .then(function (result) {
        if (!result ||
            !Number.isSafeInteger(result.totalVisitors) || result.totalVisitors < 0 ||
            !Number.isSafeInteger(result.activeVisitors) || result.activeVisitors < 0) {
          throw new Error("Visitor service returned invalid counts");
        }
        var locale = currentLanguage === "ceb" ? "ceb-PH" : "en-PH";
        totalCountElement.textContent = result.totalVisitors.toLocaleString(locale);
        activeCountElement.textContent = result.activeVisitors.toLocaleString(locale);
        navCountElement.textContent = result.activeVisitors.toLocaleString(locale);
      })
      .catch(function (error) {
        console.error("Could not load visitor count:", error);
        totalCountElement.textContent = translate("Visitor count unavailable");
        activeCountElement.textContent = translate("Visitor count unavailable");
        navCountElement.textContent = translate("Visitor count unavailable");
      })
      .finally(function () {
        visitorRequestPending = false;
      });
  }

  function translatePage() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var textNode;
    while ((textNode = walker.nextNode())) {
      var value = textNode.nodeValue;
      var trimmed = value.trim();
      if (!trimmed) continue;
      var normalized = trimmed.replace(/\s+/g, " ");
      var translated = translate(normalized);
      if (translated !== normalized) {
        var start = value.indexOf(trimmed);
        textNode.nodeValue = value.slice(0, start) + translated + value.slice(start + trimmed.length);
      }
    }
    document.querySelectorAll("[aria-label], [aria-description], [aria-roledescription], [alt], [title], [placeholder]").forEach(function (element) {
      ["aria-label", "aria-description", "aria-roledescription", "alt", "title", "placeholder"].forEach(function (attribute) {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, translate(element.getAttribute(attribute)));
      });
    });
    document.documentElement.lang = currentLanguage === "ceb" ? "ceb" : "en";
    document.title = currentLanguage === "ceb"
      ? "AHON TA! | Edukasyon sa Pagpangandam sa Baha"
      : "AHON TA! | 2.5D Flood Preparedness Education";
    document.querySelector('meta[name="description"]').content = currentLanguage === "ceb"
      ? "Ang AHON TA! usa ka 2.5D nga salida ug kauban nga website alang sa kahibalo sa baha sa Barangay Matina Pangi, Davao City."
      : "AHON TA! is a 2.5D animated film and companion website for community-based flood hazard awareness in Barangay Matina Pangi, Davao City.";
    var languageButton = document.getElementById("language-toggle");
    languageButton.textContent = currentLanguage === "ceb" ? "English" : "Bisaya";
    languageButton.setAttribute("aria-label", translate(currentLanguage === "ceb" ? "Change language to English" : "Change language to Bisaya"));
  }

  /* ---------- Missing images fall back to their placeholder ---------- */
  document.querySelectorAll(".media img, .brand-logo, .footer-logo").forEach(function (img) {
    var hide = function () { img.style.display = "none"; };
    img.addEventListener("error", hide);
    img.addEventListener("load", function () { img.style.display = ""; });
    if (img.complete && img.naturalWidth === 0) hide();
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", translate(open ? "Close menu" : "Open menu"));
  });

  /* ---------- Highlight the nav item for the section on screen ---------- */
  var navMap = {};
  links.querySelectorAll("a").forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  function setActiveNavLink(id) {
    if (!navMap[id]) return;
    Object.keys(navMap).forEach(function (navId) {
      navMap[navId].classList.remove("active");
    });
    navMap[id].classList.add("active");
  }
  links.addEventListener("click", function (e) {
    var anchor = e.target.closest("a");
    if (!anchor || !links.contains(anchor)) return;
    setActiveNavLink(anchor.getAttribute("href").slice(1));
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", translate("Open menu"));
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActiveNavLink(entry.target.id);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(navMap).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  /* ---------- Evacuation locator map ---------- */
  var mapElement = document.getElementById("evacuation-map");
  var mapStatus = document.getElementById("map-status");
  var locationStatus = document.getElementById("location-status");
  var locateMeButton = document.getElementById("locate-me-btn");
  var nearbyCentersLink = document.getElementById("nearby-centers-link");

  if (mapElement && mapStatus && locationStatus && locateMeButton && nearbyCentersLink) {
    if (window.L) {
      var areaSearchUrl = "https://www.google.com/maps/search/?api=1&query=evacuation+center+Matina+Pangi+Davao+City";
      var evacuationMap = L.map(mapElement, {
        zoomInTitle: translate("Zoom in"),
        zoomOutTitle: translate("Zoom out")
      });
      var mapResizeTimeout;
      function scheduleMapSizeInvalidation() {
        window.clearTimeout(mapResizeTimeout);
        mapResizeTimeout = window.setTimeout(function () {
          evacuationMap.invalidateSize({ pan: false });
        }, 100);
      }
      if (document.readyState === "complete") {
        scheduleMapSizeInvalidation();
      } else {
        window.addEventListener("load", scheduleMapSizeInvalidation, { once: true });
      }
      window.addEventListener("resize", scheduleMapSizeInvalidation);
      var evacuationSites = {
        school: {
          coordinates: [7.0870939, 125.5576317],
          name: "Matina Pangi Elementary School"
        },
        hall: {
          coordinates: [7.0819072, 125.5610427],
          name: "Barangay Matina Pangi Hall"
        },
        gymnasium: {
          coordinates: [7.1087, 125.5771],
          name: "Purok 3-A Gymnasium Monteritz"
        }
      };
      var siteCards = Array.prototype.slice.call(document.querySelectorAll(".evacuation-site-card"));
      var siteMarkers = {};
      Object.keys(evacuationSites).forEach(function (siteId) {
        var site = evacuationSites[siteId];
        var marker = L.marker(site.coordinates, {
          title: translate(site.name),
          alt: translate(site.name)
        }).addTo(evacuationMap);
        marker.bindPopup(function () {
          return "<strong>" + translate(site.name) + "</strong><br>" + translate("Evacuation site");
        });
        marker.on("click", function () {
          setSelectedSite(siteId);
        });
        site.marker = marker;
        siteMarkers[siteId] = marker;
      });
      evacuationMap.fitBounds(L.latLngBounds([
        evacuationSites.school.coordinates,
        evacuationSites.hall.coordinates,
        evacuationSites.gymnasium.coordinates
      ]), { padding: [36, 36], maxZoom: 15 });

      function setSelectedSite(siteId) {
        siteCards.forEach(function (card) {
          var selected = card.dataset.siteId === siteId;
          card.setAttribute("aria-pressed", String(selected));
          card.closest(".evacuation-site").classList.toggle("is-selected", selected);
        });
      }

      siteCards.forEach(function (card) {
        card.addEventListener("click", function () {
          var site = evacuationSites[card.dataset.siteId];
          if (!site) return;
          setSelectedSite(card.dataset.siteId);
          evacuationMap.setView(site.coordinates, 16);
          siteMarkers[card.dataset.siteId].openPopup();
        });
      });

      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19,
        attribution: 'Tiles © <a href="https://www.esri.com/">Esri</a> — Source: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, etc.'
      }).addTo(evacuationMap).on("tileerror", function () {
        mapStatus.hidden = false;
        mapStatus.textContent = translate("Map tiles could not load. Check your internet connection or use the map-search link.");
      }).on("tileload", function () {
        mapStatus.hidden = true;
      });

      locateMeButton.addEventListener("click", function () {
        if (!navigator.geolocation) {
          nearbyCentersLink.href = areaSearchUrl;
          locationStatus.textContent = translate("Location is not supported by this browser. You can still search for centers around Matina Pangi.");
          return;
        }

        locateMeButton.disabled = true;
        locationStatus.textContent = translate("Requesting your location permission…");
        navigator.geolocation.getCurrentPosition(function (position) {
          var userLocation = [position.coords.latitude, position.coords.longitude];
          evacuationMap.setView(userLocation, 16);
          L.circleMarker(userLocation, {
            radius: 9,
            color: "#ffffff",
            weight: 3,
            fillColor: "#087fbd",
            fillOpacity: 1
          }).addTo(evacuationMap).bindPopup(function () { return translate("Your current location"); });
          nearbyCentersLink.href = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent("evacuation center near " + userLocation[0] + "," + userLocation[1]);
          locationStatus.textContent = translate("Your location is shown on this map. Select “Search evacuation centers” to search near you. The browser shares location only after your permission.");
          locateMeButton.disabled = false;
        }, function (error) {
          nearbyCentersLink.href = areaSearchUrl;
          var messages = {
            1: translate("Location permission was denied. Allow location access in your browser or search around Matina Pangi instead."),
            2: translate("Your location is unavailable right now. Try again or search around Matina Pangi instead."),
            3: translate("Getting your location took too long. Try again or search around Matina Pangi instead.")
          };
          locationStatus.textContent = messages[error.code] || translate("Could not get your location. Search around Matina Pangi instead.");
          locateMeButton.disabled = false;
        }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
      });
    } else {
      mapStatus.textContent = translate("The interactive map could not load. Use the search button to view evacuation-center results in Google Maps.");
      locationStatus.textContent = translate("Map library unavailable. The search link is still available.");
      locateMeButton.disabled = true;
    }
  }

  /* ---------- Reusable carousel (arrows + dots) ---------- */
  function makeCarousel(root, count, onChange, labels) {
    var dotsWrap = root.querySelector(".dots");
    var index = 0;
    var dots = [];
    for (var i = 0; i < count; i++) {
      var d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", labels ? labels[i] : "Slide " + (i + 1));
      d.addEventListener("click", go.bind(null, i));
      dotsWrap.appendChild(d);
      dots.push(d);
    }
    function go(i) {
      index = (i + count) % count;
      dots.forEach(function (d, n) { d.setAttribute("aria-current", n === index ? "true" : "false"); });
      onChange(index);
    }
    root.querySelector(".prev").addEventListener("click", function () { go(index - 1); });
    root.querySelector(".next").addEventListener("click", function () { go(index + 1); });
    go(0);
    return { go: go, get index() { return index; } };
  }

  /* ---------- Flood warnings and example tone ---------- */
  var LEVELS = [
    {
      name: "Yellow", color: "var(--yellow)", alert: "Alert level 1",
      steps: [
        "Monitor PAGASA and barangay updates.",
        "Check that your go bag is complete.",
        "Watch the river and nearby canals.",
        "Prepare to move things to higher ground."
      ]
    },
    {
      name: "Orange", color: "var(--orange)", alert: "Alert level 2",
      steps: [
        "Get ready to evacuate at any moment.",
        "Bring children, elderly and PWDs to safety first.",
        "Charge phones and keep your go bag by the door.",
        "Avoid crossing rivers and flooded roads."
      ]
    },
    {
      name: "Red", color: "var(--red)", alert: "Alert level 3",
      steps: [
        "Evacuate now to your designated center.",
        "Turn off the main power before leaving.",
        "Follow instructions from barangay responders.",
        "Do not return until it is declared safe."
      ]
    }
  ];

  var warningRoot = document.querySelector('[data-carousel="warning"]');
  if (warningRoot) {
    var warningPanel = warningRoot.querySelector(".warning-panel");
    var pills = Array.prototype.slice.call(warningRoot.querySelectorAll(".warning-pill"));
    var alertTitle = document.getElementById("alert-title");
    var alertSteps = document.getElementById("alert-steps");
    var wave = document.getElementById("waveform");
    var sirenBtn = document.getElementById("siren-btn");
    var sirenLabel = document.getElementById("siren-label");
    var warningCarousel = null;
    var audioCtx = null, osc = null, gain = null, stopTimer = null, sirenOn = false;
    var SIREN_SECONDS = 6;

    function renderLevel(i) {
      var L = LEVELS[i];
      if (warningPanel) warningPanel.style.setProperty("--level-color", L.color);
      pills.forEach(function (p, n) { p.setAttribute("aria-selected", n === i ? "true" : "false"); });
      if (alertTitle) alertTitle.textContent = translate(L.alert);
      if (alertSteps) alertSteps.innerHTML = L.steps.map(function (t) { return "<li>" + translate(t) + "</li>"; }).join("");
    }

    warningCarousel = makeCarousel(warningRoot, 3, renderLevel, ["Yellow warning", "Orange warning", "Red warning"]);
    pills.forEach(function (p) {
      p.addEventListener("click", function () { warningCarousel.go(Number(p.dataset.index)); });
    });
  }
  /* ---------- Learn: what to do coverflow ---------- */
  var phasesRoot = document.querySelector('[data-carousel="phases"]');
  if (phasesRoot) {
    var slides = Array.prototype.slice.call(phasesRoot.querySelectorAll(".learn-slide"));
    var slideNames = ["BEFORE THE FLOOD", "WHEN WARNED OF FLOOD", "DURING THE FLOOD", "AFTER THE FLOOD"];
    makeCarousel(phasesRoot, slides.length, function (i) {
      slides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === i);
        slide.classList.toggle("is-prev", n === (i + slides.length - 1) % slides.length);
        slide.classList.toggle("is-next", n === (i + 1) % slides.length);
        slide.setAttribute("aria-hidden", n === i ? "false" : "true");
      });
    }, slideNames.map(translate));
    phasesRoot.querySelectorAll(".dots button").forEach(function (dot, i) {
      dot.setAttribute("aria-label", translate(slideNames[i]));
    });
  }
  /* ---------- Go bag checklist (saved on this device) ---------- */
  var CATEGORIES = [
    {
      id: "toiletries",
      title: "Toiletries",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6v3l2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-2V3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 6h6M10 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      items: [
        ["covid-safety-kit", "COVID-19 safety kit", "Mask, alcohol, and other items for COVID-19 protection.", "▣"],
        ["antibacterial-soap", "Antibacterial soap", "Pack soap for handwashing and personal hygiene.", "▣"],
        ["toothbrush-toothpaste", "Toothbrush and toothpaste", "Bring a toothbrush and toothpaste for each family member.", "▣"],
        ["extra-clothes", "Extra clothes", "Pack one change of clothes for every family member.", "▣"],
        ["mosquito-repellent", "Mosquito repellent", "Protect your family from mosquito bites.", "▣"],
        ["menstrual-pads", "Menstrual pads", "Pack enough menstrual pads for the emergency period.", "▣"],
        ["diapers-baby-wipes", "Diapers and baby wipes", "Pack enough diapers and wet wipes for babies.", "▣"]
      ]
    },
    {
      id: "food-medicine",
      title: "Food, Medicines & First Aid Kit",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13h16a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 9h4M9 7v4M15 8v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      items: [
        ["drinking-water", "Drinking water", "Pack enough safe drinking water for your household.", "▣"],
        ["ready-food", "Ready-to-eat nonperishable food", "Choose non-perishable food that is easy to prepare.", "▣"],
        ["first-aid-medicine", "Alcohol, bandages, antiseptics, and tweezers.", "First-aid and wound-care supplies.", "▣"],
        ["family-medicines", "Medicines for fever, cough, colds, diarrhea, and other illnesses", "Include household medicines and prescriptions.", "▣"],
        ["thermometer", "Thermometer", "Pack a working thermometer.", "▣"],
        ["baby-vitamins-medicine", "Vitamins and medicines for babies", "Bring the vitamins and medicines needed by babies.", "▣"]
      ]
    },
    {
      id: "emergency-tools",
      title: "Emergency Tools",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v11H3zM2 9l2-5h5l2 5M13 9l2-5h5l2 5M8 13h8M10 13v3h4v-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      items: [
        ["flashlight", "Hand-crank or battery-powered flashlight", "Bring a hand-crank or battery-powered flashlight.", "▣"],
        ["power-bank", "Fully charged power bank", "Charge the power bank before an emergency.", "▣"],
        ["whistle", "Whistle for every family member, including children", "Prepare one whistle for every family member.", "▣"],
        ["candles-matches", "Candles and matches", "Keep candles and matches dry and safely stored.", "▣"],
        ["rope", "Rope", "Pack a strong rope.", "▣"],
        ["portable-radio", "Portable radio", "Bring a battery-powered or hand-crank radio.", "▣"],
        ["blanket", "Blanket", "Pack a blanket for warmth and comfort.", "▣"],
        ["notebook-pencil", "Notebook and pencil", "Keep a notebook and pencil for notes.", "▣"],
        ["emergency-numbers", "Emergency numbers, including barangay or LGU contact numbers", "Keep important emergency contacts together and accessible.", "▣"],
        ["children-comfort-item", "Comfort item or toy for children", "Pack a familiar toy or comfort item for each child.", "▣"]
      ]
    },
    {
      id: "documents-cash",
      title: "Important Documents & Cash",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      items: [
        ["cash", "Emergency cash, ATM card, or passbook", "Bring emergency cash and your ATM card or passbook.", "▣"],
        ["government-ids", "Government-issued IDs", "Keep identification documents protected and accessible.", "▣"],
        ["blood-type-id", "ID with blood type and emergency contact information", "Make blood type and emergency contact information easy to find.", "▣"],
        ["emergency-documents", "Important documents, including passports, birth and marriage certificates, property and insurance documents, medical records, and more", "Store important documents in a waterproof container.", "▣"]
      ]
    }
  ];
  var STORE_KEY = "ahonta-gobag";
  var LEGACY_ITEM_IDS = [
    "drinking-water", "ready-food", "flashlight", "first-aid-medicine",
    "emergency-documents", "power-bank", "whistle", "rain-gear", "cash",
    "soap-toothbrush"
  ];
  var saved = {};
  var checklistLoadFailed = false;
  try {
    var stored = JSON.parse(localStorage.getItem(STORE_KEY));
    if (Array.isArray(stored)) {
      stored.forEach(function (checked, index) {
        if (checked && LEGACY_ITEM_IDS[index]) saved[LEGACY_ITEM_IDS[index]] = true;
      });
      if (stored[5]) saved["portable-radio"] = true;
      if (stored[9]) {
        saved["hygiene-masks"] = true;
        saved["sanitary-pads"] = true;
      }
    } else if (stored && typeof stored === "object") {
      saved = stored;
    }
  } catch (error) {
    saved = {};
    checklistLoadFailed = true;
    console.error("Could not load saved go-bag progress:", error);
  }
  if (saved["soap-toothbrush"]) saved["toothbrush-toothpaste"] = true;
  if (saved["hygiene-masks"]) saved["covid-safety-kit"] = true;
  if (saved["sanitary-pads"]) saved["menstrual-pads"] = true;
  if (saved["diapers-wipes"]) saved["diapers-baby-wipes"] = true;

  var list = document.getElementById("checklist-items");
  var countEl = document.getElementById("check-count");
  var percentEl = document.getElementById("check-percent");
  var bar = document.getElementById("check-bar");
  var progress = bar.parentElement;
  var checklistBox = document.querySelector(".checklist-box");
  var completeMessage = document.getElementById("check-complete");
  var saveStatus = document.getElementById("check-save-status");
  var completionDialog = document.getElementById("check-complete-dialog");
  var checklistWasComplete = false;
  var allItems = [];

  function renderChecklist() {
    allItems = [];
    list.innerHTML = CATEGORIES.map(function (category) {
      var items = category.items.map(function (item) {
        allItems.push(item[0]);
        return '<li class="checklist-card"><label for="gobag-' + item[0] + '">' +
          '<span class="checklist-icon" aria-hidden="true">' + item[3] + '</span>' +
          '<span class="item-text">' + translate(item[1]) + '<small>' + translate(item[2]) + '</small></span>' +
          '<input id="gobag-' + item[0] + '" type="checkbox" data-id="' + item[0] + '"' + (saved[item[0]] ? " checked" : "") + '>' +
          '<span class="box" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M6 17l7 7L27 8"/></svg></span>' +
          '</label></li>';
      }).join("");
      return '<section class="checklist-category category-' + category.id + '" aria-labelledby="category-' + category.id + '">' +
        '<h3 id="category-' + category.id + '"><span class="checklist-category-icon" aria-hidden="true">' + category.icon + '</span><span>' + translate(category.title) + '</span></h3>' +
        '<ul class="checklist">' + items + '</ul>' +
        '</section>';
    }).join("");
  }
  renderChecklist();

  function updateChecklist(showCompletion) {
    var boxes = list.querySelectorAll("input");
    var state = {};
    var done = 0;
    boxes.forEach(function (box) {
      state[box.dataset.id] = box.checked;
      if (box.checked) done++;
    });
    saved = state;
    var percent = allItems.length ? Math.round(done / allItems.length * 100) : 0;
    countEl.textContent = translate("Emergency kit readiness");
    if (percentEl) percentEl.textContent = percent + "% " + translate("complete");
    bar.style.width = percent + "%";
    progress.setAttribute("aria-valuemax", String(allItems.length));
    progress.setAttribute("aria-valuenow", String(done));
    var complete = done === allItems.length;
    checklistBox.classList.toggle("is-complete", complete);
    completeMessage.hidden = !complete;
    completeMessage.textContent = translate("Assessment complete! Your go bag checklist is done.");
    if (complete && !checklistWasComplete && showCompletion && !completionDialog.open) {
      completionDialog.showModal();
    }
    checklistWasComplete = complete;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      saveStatus.hidden = !checklistLoadFailed;
      saveStatus.textContent = checklistLoadFailed
        ? translate("Previous checklist progress could not be loaded. Current progress is saved here.")
        : "";
    } catch (error) {
      console.error("Could not save go-bag progress:", error);
      saveStatus.hidden = false;
      saveStatus.textContent = translate("Checklist progress could not be saved in this browser.");
    }
  }
  function resetChecklist() {
    list.querySelectorAll("input").forEach(function (box) { box.checked = false; });
    updateChecklist();
  }
  list.addEventListener("change", function () { updateChecklist(true); });
  document.getElementById("completion-close").addEventListener("click", function () {
    completionDialog.close();
  });
  completionDialog.addEventListener("close", function () {
    if (checklistWasComplete) resetChecklist();
  });
  completionDialog.addEventListener("click", function (event) {
    if (event.target === completionDialog) completionDialog.close();
  });
  document.getElementById("check-reset").addEventListener("click", function () {
    resetChecklist();
  });
  updateChecklist();

  document.getElementById("language-toggle").addEventListener("click", function () {
    currentLanguage = currentLanguage === "en" ? "ceb" : "en";
    try { localStorage.setItem(LANGUAGE_KEY, currentLanguage); } catch (e) {}
    translatePage();
    renderChecklist();
    updateChecklist();
    loadVisitorCount();
  });
  translatePage();
  loadVisitorCount();
  window.setInterval(function () {
    if (document.visibilityState === "visible") loadVisitorCount();
  }, 30 * 1000);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") loadVisitorCount();
  });
  updateChecklist();
})();