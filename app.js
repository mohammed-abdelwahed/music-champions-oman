(function(){
'use strict';
var $app=document.getElementById('app');
var AC=null;
function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C();}if(AC&&AC.state==='suspended')AC.resume();return AC;}
var NOTES={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25};
var SOL={C4:'دو',D4:'ري',E4:'مي',F4:'فا',G4:'صول',A4:'لا',B4:'سي',C5:'دو (عالي)'};
var POS={C4:-2,D4:-1,E4:0,F4:1,G4:2,A4:3,B4:4,C5:5};
function tone(f,t,d,v,type){var a=ac();if(!a)return;var o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.value=f;var s=a.currentTime+(t||0);g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(v||0.25,s+0.02);g.gain.exponentialRampToValueAtTime(0.0001,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+0.05);}
function drum(t,v){var a=ac();if(!a)return;var o=a.createOscillator(),g=a.createGain();var s=a.currentTime+(t||0);o.frequency.setValueAtTime(180,s);o.frequency.exponentialRampToValueAtTime(60,s+0.15);g.gain.setValueAtTime(v||0.6,s);g.gain.exponentialRampToValueAtTime(0.0001,s+0.2);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+0.25);}
function note(n,t,d,v){tone(NOTES[n],t||0,d||0.5,v);}
function fan(){['C4','E4','G4','C5'].forEach(function(n,i){note(n,i*0.14,0.4,0.25);});}
function buzz(){tone(140,0,0.25,0.2,'sawtooth');}
function say(txt){try{if(!window.speechSynthesis)return;var u=new SpeechSynthesisUtterance(txt);u.lang='ar-SA';u.rate=0.85;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function q(){var a=[].slice.call(arguments);return{t:'mcq',q:a[0],o:a.slice(1)};}

/* ===== content ===== */
var GRADES=[
{n:1,name:'الصف الأول',guide:'🐦',gname:'لحن البلبل',units:[
 {t:'النشيد الوطني والنوار',e:'🇴🇲',lesson:[
  {i:'🇴🇲',h:'النشيد الوطني',p:'نشيد السلام السلطاني هو النشيد الوطني لسلطنة عمان. نغنّيه بطريقة صحيحة ونعتز بوطننا.'},
  {i:'♩',h:'الوحدة الإيقاعية: النوار',p:'النوار (♩) هو الوحدة الإيقاعية الأولى، ويأخذ نبضة واحدة. نؤدّيه بالتصفيق: تَق، تَق.'},
  {i:'🤫',h:'السكتة',p:'لكل نوار سكتة تقابله. السكتة صمت بقدر زمن النوار، نعدّها في عقلنا ولا نصفّق.'}],
  qs:[q('اسم النشيد الوطني لسلطنة عمان…','السلام السلطاني','الشمس الجميلة','وطني الغالي فقط','لحن الصباح'),q('الوحدة الإيقاعية الأولى تسمّى…','النوار','الروند','البلانش','المازورة'),q('النوار يؤدّى بـ…','التصفيق','الركض','النوم','الكتابة فقط'),q('السكتة تعني…','صمت بزمن النوار','صوت قوي','نغمة عالية','تصفيقتين'),q('كم نبضة يأخذ النوار؟','نبضة واحدة','نبضتين','أربع نبضات','لا شيء')],
  gen:['count','tap'],pairs:[['♩','نوار'],['🤫','سكتة'],['🇴🇲','السلام السلطاني'],['👏','تصفيق']]},
 {t:'استماع وتذوق',e:'👂',lesson:[
  {i:'🐦',h:'الحدّة والغلظ',p:'الصوت الحادّ رفيع وعالٍ، والصوت الغليظ منخفض وثقيل.'},
  {i:'🐇',h:'السرعة والبطء',p:'الموسيقى قد تكون سريعة أو بطيئة، وهذا يغيّر إحساسنا بها.'},
  {i:'📢',h:'القوة والضعف',p:'الصوت الشديد اسمه فورتي (Forte)، والصوت الخافت اسمه بيانو (Piano).'},
  {i:'🔗',h:'متصل ومتقطع',p:'الصوت المتصل اسمه ليجاتو (Legato)، والصوت المتقطع اسمه ستاكاتو (Staccato).'}],
  qs:[q('الصوت الشديد اسمه…','فورتي','بيانو','ليجاتو','ستاكاتو'),q('الصوت الخافت اسمه…','بيانو','فورتي','ستاكاتو','نوار'),q('الصوت المتصل اسمه…','ليجاتو','ستاكاتو','فورتي','بيانو'),q('الصوت المتقطع اسمه…','ستاكاتو','ليجاتو','بيانو','فورتي'),q('الصوت الرفيع العالي يسمّى…','حادّ','غليظ','بطيء','متصل')],
  gen:['pitch','dyn','tempo','leg','order']},
 {t:'المازورة والنبر القوي',e:'📏',lesson:[
  {i:'📏',h:'المازورة والخط الفاصل',p:'نقسّم الموسيقى إلى أجزاء متساوية اسمها المازورة، ونفصل بينها بخط فاصل رأسي.'},
  {i:'💥',h:'النبر القوي',p:'في بداية كل مازورة نبضة قوية اسمها النبر القوي. نشعر بها ونصفّق عليها بقوة: دُم، تَق، دُم، تَق.'}],
  qs:[q('الجزء الذي بين خطين فاصلين يسمّى…','المازورة','المدرج','النشيد','السلم'),q('الخط الذي يفصل بين المازورات يسمّى…','الخط الفاصل','المفتاح','السكتة','الوتر'),q('النبر القوي يكون في…','بداية المازورة','نهاية النشيد','كل مكان','لا يوجد'),q('عند النبر القوي نصفّق…','بقوة','بهدوء','لا نصفّق','بصمت')],
  gen:['count','tap']},
 {t:'آلات الباند',e:'🥁',lesson:[
  {i:'🥁',h:'آلات الباند',p:'آلات الباند آلات إيقاعية نضرب عليها فيصدر صوت. لكل آلة طريقة عزف وصوت مختلف.'},
  {i:'👂',h:'نميّز الصوت',p:'نستمع جيداً لنعرف صوت كل آلة، ونؤدي مقطوعة بالنقر والتصفيق.'}],
  qs:[q('آلات الباند هي آلات…','إيقاعية','نفخ فقط','وترية فقط','للكتابة'),q('كيف نؤدي مقطوعة الباند في الصف؟','بالنقر والتصفيق','بالصراخ','بالركض','بالنوم'),q('لتمييز آلة نستمع إلى…','صوتها','لونها','حجمها فقط','اسمها فقط')],
  gen:['count','tap'],pairs:[['🥁','طبل'],['🔔','جرس'],['🪘','آلة إيقاعية'],['🎵','باند']]},
 {t:'الكروش',e:'♪',lesson:[
  {i:'♪',h:'علامة الكروش',p:'الكروش (♪) علامة إيقاعية أسرع من النوار. نغمتا كروش معاً تساويان نوار واحداً.'},
  {i:'⏱️',h:'القيمة الزمنية',p:'النوار نبضة كاملة، والكروش نصف نبضة. ولكل كروش سكتة تقابله.'}],
  qs:[q('نغمتا كروش معاً تساويان…','نوار واحد','بلانش','روند','سكتتين'),q('الكروش يأخذ…','نصف نبضة','نبضة','نبضتين','4 نبضات'),q('علامة ♪ اسمها…','كروش','نوار','روند','بلانش'),q('أي علامة أسرع؟','الكروش','النوار','كلاهما سواء','لا شيء')],
  gen:['count','tap'],pairs:[['♩','نوار: نبضة'],['♪','كروش: نصف نبضة'],['🤫','سكتة'],['♫','كروشان = نوار']]},
 {t:'المدرج ومفتاح صول',e:'🎼',lesson:[
  {i:'🎼',h:'المدرج الموسيقي',p:'المدرج خمسة خطوط أفقية وأربع مسافات بينها. نكتب عليه النغمات، ونعدّ الخطوط والمسافات من الأسفل إلى الأعلى.'},
  {i:'𝄞',h:'مفتاح صول',p:'نرسم مفتاح صول في بداية المدرج، وسمّي بهذا الاسم لأنه يحدد مكان نغمة صول على الخط الثاني.'},
  {i:'🎵',h:'مسافة الخامسة',p:'من «دو» إلى «صول» اسمها مسافة الخامسة. نغنّيها صعوداً وهبوطاً.'}],
  qs:[q('كم خطاً في المدرج؟','5','4','3','7'),q('كم مسافة بين خطوط المدرج؟','4','5','3','6'),q('المفتاح الذي نرسمه في بداية المدرج…','مفتاح صول','مفتاح الباب','مفتاح فا','مفتاح النوار'),q('مسافة الخامسة هي من «دو» إلى…','صول','ري','سي','فا')],
  gen:['pitch','order']}
]},
{n:2,name:'الصف الثاني',guide:'🐘',gname:'الفيل دندن',units:[
 {t:'البلانش والنشيد الوطني',e:'🇴🇲',lesson:[
  {i:'🇴🇲',h:'النشيد الوطني',p:'نغنّي النشيد الوطني غناءً سليماً، ونعرف معاني مفرداته، ونعتز بوطننا وولائنا لقائدنا.'},
  {i:'𝅗𝅥',h:'البلانش',p:'البلانش علامة إيقاعية تأخذ نبضتين، أي ضعف النوار. ولها سكتة تقابلها.'},
  {i:'👏',h:'نصفّق الإيقاع',p:'نصفّق تمريناً فيه نوار وبلانش وسكتة، ونحسّ بالقيمة الزمنية لكل علامة.'}],
  qs:[q('البلانش يأخذ…','نبضتين','نبضة','نصف نبضة','أربع نبضات'),q('البلانش يساوي…','نوارين','نوار واحد','كروش','روند'),q('نشيد السلام السلطاني هو…','النشيد الوطني','نشيد المدرسة','أغنية شعبية','لعبة'),q('لكل علامة إيقاعية…','سكتة تقابلها','مفتاح فا','ثلاثة خطوط','لا شيء')],
  gen:['count','tap'],pairs:[['♩','نوار: نبضة'],['𝅗𝅥','بلانش: نبضتان'],['♪','كروش: نصف نبضة'],['🤫','سكتة']]},
 {t:'المدرج ومفتاح صول',e:'🎼',lesson:[
  {i:'🎼',h:'أسماء الخطوط والمسافات',p:'للمدرج خمسة خطوط وأربع مسافات. نسمّي كل خط وكل مسافة بترتيبها من الأسفل: الأول، الثاني، …'},
  {i:'𝄞',h:'نرسم مفتاح صول',p:'نرسم مفتاح صول بطريقة صحيحة على المدرج، وهو مهم لأنه يحدد أسماء النغمات.'}],
  qs:[q('نعدّ خطوط المدرج من…','الأسفل إلى الأعلى','الأعلى إلى الأسفل','اليمين فقط','لا نعدّها'),q('كم خطاً وكم مسافة في المدرج؟','5 خطوط و4 مسافات','4 خطوط و5 مسافات','5 خطوط و5 مسافات','3 خطوط و3 مسافات'),q('نغمة «صول» يحددها…','مفتاح صول','مفتاح فا','الكروش','النبر')],
  gen:['staff']},
 {t:'الكاسر والرحماني',e:'🥁',lesson:[
  {i:'🥁',h:'الكاسر والرحماني',p:'آلتان إيقاعيتان شعبيتان عمانيتان. نتعرّف عليهما ونقدّر أهميتهما في تراثنا.'},
  {i:'👏',h:'إيقاع حركي',p:'نؤدي تمريناً إيقاعياً بالتصفيق والحركة، ونحدد مكان النبر القوي. (ننقر أو نصفّق، ولا نستخدم الآلات الحقيقية في الصف).'}],
  qs:[q('الكاسر والرحماني آلتان…','إيقاعيتان شعبيتان','وتريتان','للنفخ','إلكترونيتان'),q('الكاسر والرحماني من…','التراث العماني','أوروبا فقط','الفضاء','لا أحد يعرف'),q('نؤدي الإيقاع الحركي بـ…','التصفيق والحركة','الصراخ','الجلوس فقط','النوم')],
  gen:['count','tap'],pairs:[['🥁','كاسر'],['🥁','رحماني'],['🇴🇲','تراث عماني'],['👏','إيقاع']]},
 {t:'السلم الموسيقي',e:'🎹',lesson:[
  {i:'🎵',h:'السلم الموسيقي ودرجاته',p:'السلم الموسيقي نغمات مرتبة: دو، ري، مي، فا، صول، لا، سي. نغنّيها صعوداً وهبوطاً ونكتبها على المدرج.'},
  {i:'🙌',h:'إشارات الأثر النفسي',p:'نستخدم إشارات اليد لدرجات السلم لنؤدي النغمات بشكل صحيح.'},
  {i:'📢',h:'القوة والضعف',p:'القوة (فورتي) والضعف (بيانو): نميّزهما ونحن نستمع.'}],
  qs:[q('أول درجة في السلم…','دو','سي','لا','فا'),q('نغنّي السلم الموسيقي…','صعوداً وهبوطاً','صعوداً فقط','بلا صوت','بسرعة فقط'),q('الصوت القوي اسمه…','فورتي','بيانو','ستاكاتو','نوار'),q('الصوت الضعيف اسمه…','بيانو','فورتي','ليجاتو','روند')],
  gen:['staff','staff','order','dyn']},
 {t:'الرابعة والخامسة',e:'🎵',lesson:[
  {i:'🎶',h:'مسافة الرابعة',p:'من «دو» إلى «فا» اسمها مسافة الرابعة اللحنية. نغنّيها صعوداً وهبوطاً.'},
  {i:'👂',h:'نميّز بالاستماع',p:'نستمع ونميّز المسافة الصاعدة من الهابطة، ونعتاد الإنصات إلى الألحان.'},
  {i:'🎼',h:'قراءة إيقاعية ونغمية',p:'نقرأ التمرين الغنائي إيقاعياً بالتصفيق، ثم نؤديه مع إشارات اليد.'}],
  qs:[q('مسافة الرابعة هي من «دو» إلى…','فا','صول','مي','سي'),q('مسافة الخامسة هي من «دو» إلى…','صول','فا','ري','لا'),q('نغمات تصعد من الغليظ إلى…','الحاد','الصامت','البطيء','القوي')],
  gen:['pitch','pitch','order']},
 {t:'آلة الإكسيليفون',e:'🎼',lesson:[
  {i:'🎼',h:'الإكسيليفون المعدني',p:'آلة إيقاعية لحنية من شرائح معدنية. نضرب الشرائح بمطرقتين صغيرتين فتعطي نغمات.'},
  {i:'🐾',h:'الأناشيد والقيم',p:'تعلّمنا أناشيد عن النظافة والصيام والرفق بالحيوان، ونغنّيها بطريقة صحيحة.'}],
  qs:[q('الإكسيليفون المعدني يُعزف بـ…','الضرب بمطرقتين','النفخ','فرك الأوتار','الضغط على مفاتيح'),q('الإكسيليفون آلة…','إيقاعية لحنية','وترية','نفخ','للكتابة')],
  gen:['pitch','tempo'],pairs:[['🎼','إكسيليفون'],['🥁','كاسر'],['🥁','رحماني'],['♩','نوار']]}
]},
{n:3,name:'الصف الثالث',guide:'🦊',gname:'الثعلب نغم',units:[
 {t:'علم بلادي والميزان الثلاثي',e:'🇴🇲',lesson:[
  {i:'🚩',h:'نشيد علم بلادي',p:'نتعرّف على ألوان علم سلطنة عمان والشعار وما يرمز له، ونغنّي النشيد غناءً صحيحاً.'},
  {i:'3️⃣',h:'الميزان الثلاثي',p:'في الميزان الثلاثي ثلاث نبضات في كل مازورة، والأولى قوية. نؤدي إشارات اليد الخاصة به ونقرأ تمريناً إيقاعياً.'}],
  qs:[q('في الميزان الثلاثي كم نبضة في المازورة؟','3','2','4','6'),q('النبضة القوية في المازورة تكون…','الأولى','الأخيرة','الوسطى فقط','لا توجد'),q('نشيد علم بلادي يتحدث عن…','علم السلطنة وشعارها','الفصول الأربعة','النظافة','السلامة')],
  gen:['count','tap','tap']},
 {t:'الخط الإضافي ودو الوسطى',e:'🎼',lesson:[
  {i:'🎼',h:'الخطوط والمسافات',p:'نذكر أسماء خطوط المدرج ومسافاته من الأسفل إلى الأعلى.'},
  {i:'➖',h:'الخط الإضافي الأول',p:'خط صغير تحت المدرج. نكتب عليه نغمة «دو الوسطى».'}],
  qs:[q('نغمة «دو الوسطى» تُكتب على…','الخط الإضافي الأول أسفل المدرج','الخط الخامس','فوق المدرج','لا تُكتب'),q('الخط الإضافي الأول يكون…','أسفل المدرج','فوق المدرج','داخل المسافة الثانية','وسط المدرج')],
  gen:['staff','staff','staff']},
 {t:'الأورج وأربيج دو الكبير',e:'🎹',lesson:[
  {i:'🎹',h:'آلة الأورج',p:'آلة لوحة مفاتيح كهربائية. نتعرّف على مكوناتها ونغنّي سلم دو الكبير عليها.'},
  {i:'🎵',h:'أربيج دو الكبير',p:'الأربيج هو أن نغنّي درجات السلم متقطعة: دو، مي، صول. ندوّنها على المدرج.'}],
  qs:[q('أربيج سلم دو الكبير درجاته…','دو مي صول','دو ري مي','فا لا سي','ري فا لا'),q('الأورج آلة…','لوحة مفاتيح','وترية فقط','إيقاعية بدون نغم','للنفخ')],
  gen:['staff','order','pitch'],pairs:[['🎹','أورج'],['🎵','أربيج'],['🎼','سلم دو الكبير'],['🚩','علم بلادي']]},
 {t:'الشكل الإيقاعي وتا تي في',e:'⏱️',lesson:[
  {i:'⏱️',h:'الأشكال الإيقاعية',p:'نتعرّف على شكل إيقاعي جديد ونصفّقه وندوّنه، ونفهم قيمته الزمنية بالنسبة للوحدة الأساسية النوار.'},
  {i:'🗣️',h:'تا تي في',p:'نقرأ الإيقاع بأسماء مقاطع (تا، تي، في) ونميّزه بين العلامات الأخرى.'}],
  qs:[q('نقيس القيمة الزمنية بالنسبة إلى…','الوحدة الأساسية (النوار)','لون الورقة','حجم الآلة','اسم الطالب'),q('نقرأ الإيقاع بمقاطع مثل…','تا، تي','دو، ري فقط','فورتي فقط','أ ب ت')],
  gen:['count','tap','tap']},
 {t:'كريشيندو وديمنويندو',e:'🎚️',lesson:[
  {i:'📈',h:'كريشيندو',p:'كريشيندو يعني أن يزداد الصوت قوةً تدريجياً.'},
  {i:'📉',h:'ديمنويندو',p:'ديمنويندو يعني أن يقلّ الصوت تدريجياً.'},
  {i:'🧭',h:'نعبّر بالحركة',p:'نعبّر عن الكريشيندو والديمنويندو بحركة اليد: نرفعها ونخفضها مع الصوت.'}],
  qs:[q('كريشيندو تعني…','يزداد الصوت تدريجياً','يقلّ الصوت تدريجياً','صمت','يتوقف'),q('ديمنويندو تعني…','يقلّ الصوت تدريجياً','يزداد الصوت','يبدأ بسرعة','يتكرر'),q('نعبّر عن كريشيندو بيدنا بـ…','رفعها تدريجياً','ثباتها','خفضها','إخفائها')],
  gen:['dyn','dyn','tempo']},
 {t:'أنا أغني',e:'🎤',lesson:[
  {i:'🎤',h:'صولفيج غنائي',p:'نقرأ أسماء النغمات والعلامات الإيقاعية في التمرين الغنائي، ونؤدي العلامات بالتصفيق أو النقر.'},
  {i:'🌦️',h:'أناشيد وأغانٍ',p:'نغني عن صفات رسولنا الكريم، وعن السلامة، وعن الفصول الأربعة (بالإنجليزية أيضاً).'}],
  qs:[q('الصولفيج الغنائي معناه…','نقرأ أسماء النغمات والإيقاع','نرسم فقط','نلعب فقط','ننام'),q('نؤدي العلامات الإيقاعية بـ…','التصفيق أو النقر','الجري','الكتابة فقط','الصمت')],
  gen:['staff','tap','order']}
]},
{n:4,name:'الصف الرابع',guide:'🦉',gname:'البومة نوتة',units:[
 {t:'تدريبات صوتية وتظليلات',e:'🎚️',lesson:[
  {i:'🎚️',h:'المصطلحات التعبيرية',p:'نتعلم مصطلحات تغيّر شدة الصوت وطابعه، ونغني تدريبات صوتية بالتظليلات اللحنية.'},
  {i:'📢',h:'القوة والضعف',p:'فورتي = قوي، بيانو = هادئ، كريشيندو = يعلو تدريجياً، ديمنويندو = يخفت تدريجياً.'}],
  qs:[q('فورتي تعني…','قوي','هادئ','سريع','بطيء'),q('بيانو تعني…','هادئ','قوي','سريع','متصل'),q('كريشيندو تعني…','يعلو تدريجياً','يخفت تدريجياً','يتوقف','يتكرر'),q('ديمنويندو تعني…','يخفت تدريجياً','يعلو تدريجياً','يسرع','يتوقف')],
  gen:['dyn','dyn','leg','tempo']},
 {t:'حِرف الأجداد والشكل الإيقاعي',e:'⚒️',lesson:[
  {i:'⚒️',h:'نشيد حرف الأجداد',p:'نتعرّف على الحرف التقليدية العمانية ونحترم العاملين فيها ودورهم في المجتمع.'},
  {i:'⏱️',h:'الشكل الإيقاعي',p:'نتعرف على شكل إيقاعي جديد ونحدد قيمته الزمنية وتقسيمه الداخلي بالنسبة للوحدة الأساسية، وندوّنه.'}],
  qs:[q('نشيد (حرف الأجداد) يتحدث عن…','الحرف التقليدية','الفضاء','الرياضة','الطبخ فقط'),q('نقدّر العاملين في الحرف لأنهم…','يخدمون المجتمع ويحفظون التراث','لا يعملون','يلعبون فقط','لا نعرفهم')],
  gen:['count','tap','tap'],pairs:[['⚒️','حرف الأجداد'],['♩','نوار'],['♪','كروش'],['𝅗𝅥','بلانش']]},
 {t:'السلم والأكورديون',e:'🪗',lesson:[
  {i:'🎼',h:'نشيد السلم الموسيقي',p:'نغني نشيد السلم الموسيقي ونعرف معناه ونقدّر أداءنا.'},
  {i:'🪗',h:'آلة الأكورديون',p:'آلة لها مفاتيح ومنفاخ. نعرف مكوناتها وكيف تُعزف، ونميّز صوتها من بين الآلات.'}],
  qs:[q('آلة الأكورديون لها…','منفاخ ومفاتيح','أوتار فقط','طبل فقط','لا شيء'),q('نميّز صوت الأكورديون من بين الآلات بـ…','الاستماع','اللون','الحجم فقط','الاسم فقط')],
  gen:['staff','staff','order','pitch'],pairs:[['🪗','أكورديون'],['🎹','أورج'],['🎼','السلم'],['🎵','نغمات']]},
 {t:'الميزان الرباعي والبسيط',e:'4️⃣',lesson:[
  {i:'4️⃣',h:'الميزان الرباعي',p:'في الميزان الرباعي أربع نبضات في كل مازورة. نقرأ ونؤدي تمريناً إيقاعياً مع إشارات اليد.'},
  {i:'💥',h:'النبر القوي والضعيف',p:'في الموازين البسيطة نعرف أماكن النبر القوي والضعيف، ونميّز بينها بالسماع.'},
  {i:'✍️',h:'الإملاء الإيقاعي',p:'نستمع إلى إيقاع ثم ندوّنه، فننمّي التركيز السمعي والبصري.'}],
  qs:[q('الميزان الرباعي فيه…','4 نبضات','3 نبضات','2 نبضتان','6 نبضات'),q('الميزان الثلاثي فيه…','3 نبضات','4 نبضات','نبضتان','5 نبضات'),q('الميزان الثنائي فيه…','نبضتان','3 نبضات','4 نبضات','8 نبضات'),q('الإملاء الإيقاعي معناه…','أستمع ثم أدوّن الإيقاع','أرسم فقط','أقرأ فقط','أنام'),q('النبر القوي يكون في…','بداية المازورة','نهاية المازورة','كل نبضة','لا يوجد')],
  gen:['count','tap','tap']},
 {t:'الروند وإيقاع الرزحة',e:'🇴🇲',lesson:[
  {i:'⭕',h:'العلامة الإيقاعية الروند',p:'الروند أطول علامة نتعلمها، ويأخذ أربع نبضات. وله سكتة تقابله. ندوّنه ونؤديه.'},
  {i:'🗡️',h:'إيقاع الرزحة',p:'الرزحة فن شعبي عماني تقليدي، نتعرف على إيقاعه ونستمع إليه ونتذوقه.'},
  {i:'🏃',h:'إيقاع حركي',p:'نؤدي العلامات الإيقاعية حركياً.'}],
  qs:[q('الروند يأخذ…','4 نبضات','نبضتين','نبضة','نصف نبضة'),q('الروند يساوي…','4 نوارات','نوارين','بلانش','كروش'),q('الرزحة فن…','شعبي عماني','أوروبي','للأطفال فقط','صامت'),q('أطول علامة: الروند أم النوار؟','الروند','النوار','متساويان','لا أحد')],
  gen:['count','tap'],pairs:[['⭕','روند: 4 نبضات'],['𝅗𝅥','بلانش: نبضتان'],['♩','نوار: نبضة'],['♪','كروش: نصف']]}
]}];

/* ===== extra questions and games (kept inside curriculum terms) ===== */
var EXTRA={
 1:[[q('عندما نغنّي النشيد الوطني نشعر بـ…','الاعتزاز بالوطن','الخوف','الملل','النعاس'),q('نغنّي النشيد الوطني بصوت…','واضح وبطريقة صحيحة','مهموس جداً','مزعج','لا نغنّيه'),q('التصفيق على النوار: كم تصفيقة في 3 نوارات؟','3','2','6','1'),q('السكتة مكانها في الإيقاع…','نصمت فيها بقدر النوار','نصفق بقوة','نغني أعلى','نقفز')],
  [q('صوت العصفور غالباً…','حاد','غليظ','قوي جداً فقط','صامت'),q('صوت الأسد غالباً…','غليظ','حاد','هادئ دائماً','متقطع'),q('عندما نركض الموسيقى تكون…','سريعة','بطيئة جداً','صامتة','هادئة فقط'),q('الصوت الخافت يناسب…','التهويدة','المسيرة','صفارة الإنذار','الرعد')],
  [q('النبر القوي نسمعه في…','أول المازورة','آخر المازورة','نهاية الأغنية فقط','لا نسمعه'),q('نصفق على النبر القوي بـ…','قوة','همس','لا نصفق','ضعف'),q('كل مازورة تبدأ بـ…','نبر قوي','سكتة دائماً','مفتاح','وتر')],
  [q('تمثّل آلات الباند مجموعة من…','الآلات الإيقاعية','الآلات الوترية','الألعاب الرياضية','الكتب'),q('نؤدي مقطوعة الباند مع…','زملائنا','أنفسنا فقط بصمت','لا أحد','الحيوانات')],
  [q('كروش واحد يأخذ…','نصف نبضة','نبضتين','نبضة كاملة','أربع نبضات'),q('نوار = كروش + …','كروش','بلانش','روند','سكتة نوار'),q('نصفّق كروشين في…','نبضة واحدة','أربع نبضات','نبضتين','لا شيء')],
  [q('نكتب النغمات على…','المدرج الموسيقي','الورقة الفارغة فقط','الجدار','الباب'),q('مفتاح صول يُرسم في…','بداية المدرج','نهاية المدرج','وسط الورقة','لا يُرسم'),q('نبدأ عدّ خطوط المدرج من…','الأسفل','الأعلى','اليمين','اليسار')]],
 2:[[q('البلانش يساوي كم نوار؟','2','1','4','نصف'),q('نصفّق البلانش…','بنبضتين','بنبضة','بنصف نبضة','لا نصفّق'),q('أي علامة أطول؟','البلانش','النوار','الكروش','كلها سواء')],
  [q('نحدد نغمة صول بـ…','مفتاح صول','مفتاح الباب','فورتي','الروند'),q('أسفل خط في المدرج هو…','الخط الأول','الخط الخامس','المسافة الرابعة','لا يوجد'),q('عدد مسافات المدرج…','4','5','3','10')],
  [q('نتعلم أن الكاسر والرحماني من التراث…','العماني','الياباني','الأوروبي','البحري فقط'),q('نستخدم الكاسر والرحماني في…','الفنون الشعبية','الأوركسترا الكبيرة فقط','الألعاب الإلكترونية','لا نستخدمهما'),q('في الصف نؤدي إيقاع الكاسر والرحماني بـ…','التصفيق والنقر','العزف الحقيقي','الركض','الرسم')],
  [q('ثاني درجة في السلم…','ري','دو','مي','سي'),q('ما الدرجة بعد «مي»؟','فا','ري','سي','دو'),q('ما الدرجة قبل «لا»؟','صول','سي','فا','دو')],
  [q('من دو إلى فا مسافة…','الرابعة','الخامسة','الثالثة','الثامنة'),q('من دو إلى صول مسافة…','الخامسة','الرابعة','الثانية','الثامنة'),q('المسافة الصاعدة تنتقل من الغليظ إلى…','الحاد','الغليظ','الصمت','الهدوء')],
  [q('الإكسيليفون المعدني شرائحه من…','المعدن','الورق','القماش','الماء'),q('نغنّي نشيد نظافتي لنتعلم…','أهمية النظافة','أهمية النوم فقط','أهمية السرعة','لا شيء'),q('نشيد الرفق بالحيوان يعلّمنا…','عدم إيذاء الحيوان','إيذاءه','تجاهله','صيده')]],
 3:[[q('علم السلطنة فيه ألوان…','الأحمر والأبيض والأخضر','الأزرق فقط','الأسود فقط','الأصفر فقط'),q('ميزان ثلاثي: عدد النبضات…','3','2','4','5'),q('عند أداء إشارات الميزان نحترم…','النظام والدقة','الفوضى','الصمت دائماً','السرعة فقط')],
  [q('«دو الوسطى» تُكتب…','تحت المدرج على خط إضافي','فوق المدرج','على الخط الخامس','لا تُكتب'),q('الخط الإضافي خط…','صغير خارج المدرج','كبير جداً','عمودي','لا مكان له'),q('أسماء خطوط المدرج نعدّها من…','الأسفل','الأعلى','أي مكان','لا نعدّها')],
  [q('أربيج دو الكبير ثلاث نغمات هي…','دو مي صول','ري فا لا','فا لا سي','دو ري مي'),q('الأورج يُعزف بالضغط على…','المفاتيح','الأوتار','الطبل','الأنبوب'),q('أول نغمة في أربيج دو الكبير…','دو','صول','مي','سي')],
  [q('نقيس القيمة الزمنية بالنسبة إلى…','النوار','الألوان','الأشكال','الأرقام فقط'),q('نصفّق الشكل الإيقاعي ثم…','ندوّنه','نمحوه','نهمله','نرميه')],
  [q('ديمنويندو معناه الصوت…','يقلّ','يزداد','يتوقف','لا يتغير'),q('كريشيندو معناه الصوت…','يزداد','يقلّ','يتوقف','لا يتغير'),q('نعبّر عن الديمنويندو بيدنا بـ…','خفضها','رفعها','ثباتها','إخفائها')],
  [q('نؤدي العلامات الإيقاعية بالتصفيق أو…','النقر','القفز','الصراخ','النوم'),q('الصولفيج هو قراءة…','أسماء النغمات','الصور','الأرقام فقط','الحروف فقط'),q('نغنّي عن السلامة لـ…','نحافظ على أنفسنا','نخاف','نهمل','نجري')]],
 4:[[q('الصوت الخافت اسمه…','بيانو','فورتي','كريشيندو','ستاكاتو'),q('الصوت المتقطع…','ستاكاتو','ليجاتو','فورتي','كريشيندو'),q('التظليلات اللحنية تساعد على…','الأداء التعبيري','الصمت','الكتابة فقط','النوم')],
  [q('نحترم العاملين في الحرف التقليدية لأنهم…','يحفظون التراث','لا قيمة لهم','يلعبون','يسرعون')],
  [q('الأكورديون له…','منفاخ','أنبوب فقط','وتر واحد','جلد طبل'),q('نغنّي نشيد السلم الموسيقي لنحفظ…','درجات السلم','الأرقام','الحروف','الألوان'),q('نميّز صوت الأكورديون عن غيره بـ…','الاستماع','الشم','اللمس','الذوق')],
  [q('نصفّق وحدات الميزان…','بانتظام','عشوائياً','لا نصفّق','بصمت'),q('في الميزان الرباعي النبر القوي في…','أول النبضات','آخر نبضة فقط','كل نبضة','لا يوجد'),q('الميزان الثنائي أبسط من…','الرباعي','الصفر','النوار','الروند')],
  [q('الروند يساوي…','بلانشين','نواراً واحداً','كروشاً واحداً','نصف بلانش')]]
};
var ADDG={
 1:[['simon'],['meter2'],['meter','rmatch'],['rmatch','measure'],['measure','rmatch'],['simon']],
 2:[['measure','rmatch'],['simon'],['rmatch'],['simon','measure'],['simon'],['rmatch']],
 3:[['meter','measure'],['simon'],['simon'],['rmatch','measure'],['rmatch'],['meter','simon']],
 4:[['rmatch'],['rmatch','measure'],['simon'],['meter','measure'],['measure','rmatch']]
};
GRADES.forEach(function(g){g.units.forEach(function(u,i){
 if(EXTRA[g.n]&&EXTRA[g.n][i])u.qs=u.qs.concat(EXTRA[g.n][i]);
 if(ADDG[g.n]&&ADDG[g.n][i])u.gen=u.gen.concat(ADDG[g.n][i]);
});
 g.units.forEach(function(u,i){if(g.n<3&&i===0)u.anthem=1;});
});

/* ===== state ===== */
var KEY='music_champions_oman_v1';
var S={name:'',grade:0,stars:{},tricky:[]};
try{var raw=localStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function skey(g,u){return g+'-'+u;}
var selGrade=0,nameVal=S.name||'';

function confetti(){var d=document.createElement('div');d.className='conf';var s='';for(var i=0;i<30;i++)s+='<span style="position:absolute;left:'+Math.random()*100+'%;top:-30px;animation:fall '+(1.5+Math.random()*2)+'s linear forwards">'+pick(['🎵','🎶','⭐','🎉','🎼'])+'</span>';d.innerHTML=s;document.body.appendChild(d);setTimeout(function(){d.remove();},3800);}
var st=document.createElement('style');st.textContent='@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}';document.head.appendChild(st);

function foot(){return '<div class="foot">صُنعت بحب للطلاب · الأستاذة سونيا حافظ<br>برمجة: محمد عبد الواحد · <a href="https://wa.me/96871787129" target="_blank" rel="noopener">واتساب</a></div>';}

/* ===== screens ===== */
function start(){
 var h='<div class="hero"><div class="big">🎶</div><h1>أبطال الموسيقى</h1><p>مادة المهارات الموسيقية · سلطنة عمان · الصفوف 1 إلى 4</p></div><div class="card"><h3>اسم الطالب</h3><input id="nm" placeholder="اكتب اسمك" value="'+esc(nameVal)+'"><h3>اختر صفك</h3><div class="grades">';
 GRADES.forEach(function(g){h+='<button data-g="'+g.n+'" class="'+(selGrade===g.n?'sel':'')+'">'+g.name+'</button>';});
 h+='</div><button class="alt" id="go" style="width:100%;margin-top:14px" '+((nameVal.trim()&&selGrade)?'':'disabled')+'>ابدأ المغامرة 🚀</button></div>'+foot();
 $app.innerHTML=h;
 var nm=document.getElementById('nm'),go=document.getElementById('go');
 nm.oninput=function(){nameVal=nm.value;go.disabled=!(nameVal.trim()&&selGrade);};
 [].forEach.call($app.querySelectorAll('[data-g]'),function(b){b.onclick=function(){selGrade=+b.dataset.g;nameVal=nm.value;start();};});
 go.onclick=function(){ac();S.name=nameVal.trim();S.grade=selGrade;save();map();};
}
function G(){return GRADES[S.grade-1];}
function map(){
 var g=G(),h='<div class="card guide"><div class="face">'+g.guide+'</div><div class="bubble" style="flex:1">أهلاً يا '+esc(S.name)+'! أنا '+g.gname+'، مرشدك في '+g.name+'. هيا نصعد المحطات!</div></div>';
 var total=0;g.units.forEach(function(u,i){total+=S.stars[skey(g.n,i)]||0;});
 h+='<div class="card"><b>النجوم: '+total+' / '+g.units.length*3+' ⭐</b><div class="bar"><i style="width:'+total/(g.units.length*3)*100+'%"></i></div></div><div class="card"><b>🇴🇲 النشيد الوطني: السلام السلطاني</b><br><audio controls preload="none" src="anthem.mp3" style="width:100%"></audio><div class="small">نقف باحترام ونغنّي معاً. التسجيل: عزف فرقة موسيقى البحرية الأمريكية، مصدره ويكيميديا كومنز (ملكية عامة).</div></div><div class="path">';
 g.units.forEach(function(u,i){var prev=i===0||(S.stars[skey(g.n,i-1)]||0)>0;var s=S.stars[skey(g.n,i)]||0;
  h+='<div class="st '+(prev?'':'locked')+'"><div class="n">'+u.e+'</div><div class="t">المحطة '+(i+1)+': '+u.t+'<div>'+'⭐'.repeat(s)+'☆'.repeat(3-s)+'</div></div><button '+(prev?'':'disabled')+' data-u="'+i+'">'+(prev?'ابدأ':'🔒')+'</button></div>';});
 h+='</div><div class="card"><button class="alt" id="rv">راجع الكلمات الصعبة ('+S.tricky.filter(function(t){return t.g===g.n;}).length+')</button><button id="cert" '+(total>=g.units.length*3-5?'':'disabled')+'>🏅 الشهادة</button><button id="chg">تغيير الطالب</button></div>'+foot();
 $app.innerHTML=h;
 [].forEach.call($app.querySelectorAll('[data-u]'),function(b){b.onclick=function(){lesson(+b.dataset.u,0);};});
 document.getElementById('chg').onclick=function(){S.name='';S.grade=0;save();selGrade=0;nameVal='';start();};
 document.getElementById('cert').onclick=certificate;
 document.getElementById('rv').onclick=review;
}
function anthemBtn(){return '<div class="bubble">🇴🇲 استمع إلى نشيد السلام السلطاني. نقف باحترام أثناء النشيد.<br><audio controls preload="none" src="anthem.mp3" style="width:100%"></audio></div>';}
function lesson(u,i){
 var un=G().units[u],l=un.lesson[i],last=i===un.lesson.length-1;
 $app.innerHTML='<div class="card guide"><div class="face">'+G().guide+'</div><div class="bubble" style="flex:1">'+G().gname+': تعلّم معي ('+(i+1)+'/'+un.lesson.length+')</div></div><div class="card lesson"><div class="ic">'+l.i+'</div><h2>'+l.h+'</h2><p>'+l.p+'</p><button id="sy">🔊 اسمعها</button>'+(un.anthem?anthemBtn():'')+'</div><div class="card"><button class="ok" id="nx">'+(last?'إلى التدريب 🎮':'التالي ➡️')+'</button><button id="sk">تخطّي إلى التدريب</button></div>'+foot();
 document.getElementById('sy').onclick=function(){say(l.h+'. '+l.p);};
 document.getElementById('nx').onclick=function(){last?play(u):lesson(u,i+1);};
 document.getElementById('sk').onclick=function(){play(u);};
}

/* ===== challenge builders ===== */
function mk(type,u){
 var g=G();
 if(type==='pitch'){var k=Object.keys(NOTES),a=pick(k),b=pick(k);while(a===b)b=pick(k);return{t:'listen',q:'اسمع الصوتين. أيهما أحدّ (أعلى)؟',play:function(){note(a,0,0.6);note(b,0.8,0.6);},o:['الأول','الثاني'],a:NOTES[a]>NOTES[b]?'الأول':'الثاني'};}
 if(type==='dyn'){var soft=Math.random()<.5;return{t:'listen',q:'اسمع الصوت. هل هو قوي أم هادئ؟',play:function(){note('A4',0,0.9,soft?0.04:0.6);},o:['قوي','هادئ'],a:soft?'هادئ':'قوي'};}
 if(type==='tempo'){var fast=Math.random()<.5;return{t:'listen',q:'اسمع الإيقاع. هل هو سريع أم بطيء؟',play:function(){for(var i=0;i<6;i++)drum(i*(fast?0.22:0.7),0.5);},o:['سريع','بطيء'],a:fast?'سريع':'بطيء'};}
 if(type==='rmatch'){var P=[['n','n','k','n'],['k','n','n','n'],['n','k','k','n'],['n','n','n','k'],['k','k','n','n']];var pat=pick(P);function sym(p){return p.map(function(x){return x==='n'?'♩':'♫';}).join(' ');}var opts=shuffle(P.filter(function(p){return p!==pat;})).slice(0,2).map(sym);opts.push(sym(pat));return{t:'listen',q:'اسمع الإيقاع (♩ نوار، ♫ كروشان). أي كتابة تطابقه؟',play:function(){var t=0;pat.forEach(function(x){if(x==='n'){drum(t,0.6);t+=0.6;}else{drum(t,0.5);drum(t+0.3,0.5);t+=0.6;}});},o:opts,a:sym(pat)};}
 if(type==='meter'||type==='meter2'){var ms=type==='meter2'?2:pick([2,3,4]);var nm={2:'ثنائي',3:'ثلاثي',4:'رباعي'};return{t:'listen',q:'اسمع النبضات. في كل مازورة نبر قوي واحد في الأول. ما الميزان؟',play:function(){for(var m=0;m<3;m++)for(var b=0;b<ms;b++){drum((m*ms+b)*0.6,b===0?0.9:0.35);}},o:['ثنائي','ثلاثي','رباعي'],a:nm[ms]};}
 if(type==='measure'){var tg=g.n===1?2:(g.n===3?3:4);var syms=[{s:'♩',v:1,n:'نوار'},{s:'♫',v:1,n:'كروشان'},{s:'𝅗𝅥',v:2,n:'بلانش'}];if(g.n===4)syms.push({s:'⭕',v:4,n:'روند'});if(g.n===1)syms=syms.slice(0,2);return{t:'measure',q:'كوّن مازورة مجموع نبضاتها '+tg+': اضغط العلامات',target:tg,syms:syms};}
 if(type==='simon'){var keys=g.n<3?['C4','D4','E4','F4','G4']:['C4','D4','E4','F4','G4','A4','B4','C5'];var len=g.n<3?3:4;var seq=[];for(var z=0;z<len;z++)seq.push(pick(keys));return{t:'simon',q:'كرّر اللحن: استمع ثم اضغط الأزرار بنفس الترتيب',keys:keys,seq:seq};}
 if(type==='leg'){var lg=Math.random()<.5;return{t:'listen',q:'اسمع النغمات. هل هي متصلة (ليجاتو) أم متقطعة (ستاكاتو)؟',play:function(){['C4','D4','E4','F4'].forEach(function(n,i){note(n,i*0.45,lg?0.5:0.12);});},o:['متصلة (ليجاتو)','متقطعة (ستاكاتو)'],a:lg?'متصلة (ليجاتو)':'متقطعة (ستاكاتو)'};}
 if(type==='count'){var n=2+Math.floor(Math.random()*(g.n>2?5:3));var o=[];for(var i=1;i<=7;i++)if(i!==n)o.push(i);o=shuffle(o).slice(0,3);o.push(n);return{t:'listen',q:'اسمع الطرقات. كم طرقة سمعت؟',play:function(){for(var i=0;i<n;i++)drum(i*0.55,0.6);},o:o.map(String),a:String(n)};}
 if(type==='staff'){var pool=g.n<4?['C4','E4','G4','B4','D4','F4','A4']:Object.keys(NOTES);var nn=pick(pool);var wrong=shuffle(Object.keys(SOL).filter(function(x){return x!==nn;})).slice(0,3).map(function(x){return SOL[x];});wrong.push(SOL[nn]);return{t:'staff',q:'ما اسم هذه النغمة؟',n:nn,play:function(){note(nn,0,0.8);},o:wrong,a:SOL[nn]};}
 if(type==='order'){var ns=shuffle(Object.keys(NOTES)).slice(0,3);return{t:'order',q:'اضغط الأصوات من الأغلظ إلى الأحدّ',ns:ns};}
 if(type==='tap'){var n2=2+Math.floor(Math.random()*3);return{t:'tap',q:'اسمع الإيقاع ثم اطرق نفس عدد الطرقات',n:n2};}
}
function build(u){
 var un=G().units[u],list=[];
 shuffle(un.qs).forEach(function(x){list.push(x);});
 list=list.slice(0,9);
 un.gen.forEach(function(t){list.push(mk(t,u));});
 if(un.pairs)list.push({t:'memory',pairs:un.pairs});
 // fill listening if short
 var tries=0;while(list.length<9&&tries++<10){list.push(mk(pick(['pitch','dyn','tempo','count']),u));}
 return shuffle(list.filter(Boolean));
}
function bossQ(u){var un=G().units[u];var pool=un.qs.length?un.qs:[q('أي هذه موسيقى؟','نغمات منظمة','ضجيج','صمت','صراخ')];var x=pick(pool);return Object.assign({},x,{boss:true});}

var cur=null;
function play(u){var items=build(u);items.push(bossQ(u));cur={u:u,items:items,i:0,wrong:0};show();}
function show(){
 var it=cur.items[cur.i];if(!it){return end();}
 var head='<div class="card guide"><div class="face">'+G().guide+'</div><div class="bubble" style="flex:1">'+(it.boss?'⚔️ سؤال الزعيم! ':'')+'سؤال '+(cur.i+1)+' من '+cur.items.length+'<div class="bar"><i style="width:'+cur.i/cur.items.length*100+'%"></i></div></div></div>';
 if(it.t==='mcq')return mcq(head,it,null);
 if(it.t==='listen')return mcq(head,it,it.play);
 if(it.t==='staff')return staffQ(head,it);
 if(it.t==='order')return orderQ(head,it);
 if(it.t==='tap')return tapQ(head,it);
 if(it.t==='memory')return memQ(head,it);
 if(it.t==='measure')return measureQ(head,it);
 if(it.t==='simon')return simonQ(head,it);
}
function result(ok,key){
 if(ok){fan();}else{buzz();cur.wrong++;if(key&&!S.tricky.some(function(t){return t.k===key;})){S.tricky.push({g:G().n,k:key,item:key});save();}}
}
function nextBtn(){var d=document.getElementById('fb');d.innerHTML='<button class="ok" id="nx2">التالي ➡️</button>';document.getElementById('nx2').onclick=function(){cur.i++;show();};}
function mcq(head,it,playFn){
 var correct=it.t==='mcq'?it.o[0]:it.a;
 var opts=it.t==='mcq'?shuffle(it.o):it.o;
 var h=head+'<div class="card"><h2>'+it.q+'</h2>'+(playFn?'<button class="alt" id="pl">🔊 اسمع</button>':'')+'<div class="opts">';
 opts.forEach(function(o,i){h+='<button data-i="'+i+'">'+esc(o)+'</button>';});
 h+='</div><div id="fb"></div></div>';$app.innerHTML=h;
 if(playFn){document.getElementById('pl').onclick=function(){ac();playFn();};setTimeout(function(){ac();playFn();},300);}
 var done=false;
 [].forEach.call($app.querySelectorAll('.opts button'),function(b){b.onclick=function(){if(done)return;var v=opts[+b.dataset.i];var ok=v===correct;
  if(ok){done=true;b.className='ok';result(true);nextBtn();}else{b.className='bad';if(!it._w){it._w=1;result(false,it.t==='mcq'?it.q:null);}}
 };});
}
function staffSVG(n){
 var p=POS[n],y0=100,gap=12,svg='<svg viewBox="0 0 240 190" width="100%" style="max-width:340px;direction:ltr">';
 for(var i=0;i<5;i++)svg+='<line x1="10" x2="230" y1="'+(y0-i*gap)+'" y2="'+(y0-i*gap)+'" stroke="#333" stroke-width="2"/>';
 svg+='<text x="14" y="'+(y0+4)+'" font-size="70" font-family="Noto Music,Segoe UI Symbol,serif">𝄞</text>';
 var cy=y0-p*gap/2,cx=140;
 if(p<=-2)svg+='<line x1="'+(cx-18)+'" x2="'+(cx+18)+'" y1="'+cy+'" y2="'+cy+'" stroke="#333" stroke-width="2"/>';
 svg+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="10" ry="7" fill="#3a1c71" transform="rotate(-15 '+cx+' '+cy+')"/>';
 svg+='<line x1="'+(cx+9)+'" x2="'+(cx+9)+'" y1="'+cy+'" y2="'+(cy-36)+'" stroke="#3a1c71" stroke-width="2.5"/></svg>';
 return svg;
}
function staffQ(head,it){
 var h=head+'<div class="card"><h2>'+it.q+'</h2><div style="text-align:center">'+staffSVG(it.n)+'</div><button class="alt" id="pl">🔊 اسمع النغمة</button><div class="opts">';
 it.o=shuffle(it.o);it.o.forEach(function(o,i){h+='<button data-i="'+i+'">'+o+'</button>';});h+='</div><div id="fb"></div></div>';
 $app.innerHTML=h;document.getElementById('pl').onclick=function(){ac();it.play();};
 var done=false;[].forEach.call($app.querySelectorAll('.opts button'),function(b){b.onclick=function(){if(done)return;if(it.o[+b.dataset.i]===it.a){done=true;b.className='ok';result(true);nextBtn();}else{b.className='bad';if(!it._w){it._w=1;result(false,'نغمة '+it.a);}}};});
}
function orderQ(head,it){
 var h=head+'<div class="card"><h2>'+it.q+'</h2><p class="small">اضغط كل زر لتسمعه، ثم رتّبها.</p><div class="opts" id="ob">';
 shuffle(it.ns).forEach(function(n){h+='<button data-n="'+n+'">🔊</button>';});
 h+='</div><p id="seq" class="stars">&nbsp;</p><div id="fb"></div></div>';$app.innerHTML=h;
 var sorted=it.ns.slice().sort(function(a,b){return NOTES[a]-NOTES[b];}),got=[],bad=false;
 [].forEach.call($app.querySelectorAll('#ob button'),function(b){b.onclick=function(){ac();var n=b.dataset.n;note(n,0,0.6);if(b.dataset.used||document.getElementById('nx2'))return;
  if(n===sorted[got.length]){got.push(n);b.dataset.used=1;b.className='ok';b.textContent=got.length;document.getElementById('seq').textContent='✔'.repeat(got.length);
   if(got.length===sorted.length){result(true);nextBtn();}}
  else{b.className='bad';buzz();if(!bad){bad=true;result(false,'ترتيب الأصوات');}setTimeout(function(){if(!b.dataset.used)b.className='';},500);}
 };});
}
function tapQ(head,it){
 var h=head+'<div class="card"><h2>'+it.q+'</h2><button class="alt" id="pl">🔊 اسمع الإيقاع</button><div class="blocks">'+'<i></i>'.repeat(it.n)+'</div><button class="tap" id="tp">🥁 اطرق</button><p id="cnt" class="stars">0</p><button id="chk" class="ok">تحقّق</button><button id="rs">إعادة</button><div id="fb"></div></div>';
 $app.innerHTML=h;var c=0,done=false;
 function pl(){ac();for(var i=0;i<it.n;i++)drum(i*0.55,0.6);}
 document.getElementById('pl').onclick=pl;setTimeout(pl,300);
 document.getElementById('tp').onclick=function(){ac();drum(0,0.6);c++;document.getElementById('cnt').textContent=c;};
 document.getElementById('rs').onclick=function(){c=0;document.getElementById('cnt').textContent=0;};
 document.getElementById('chk').onclick=function(){if(done)return;if(c===it.n){done=true;result(true);document.getElementById('cnt').textContent='✔ '+c;nextBtn();}else{if(!it._w){it._w=1;result(false,'نقر الإيقاع');}document.getElementById('cnt').textContent='✖ حاول مرة أخرى';c=0;}};
}
function memQ(head,it){
 var cards=[];it.pairs.forEach(function(p,i){cards.push({id:i,txt:p[0]});cards.push({id:i,txt:p[1]});});cards=shuffle(cards);
 var h=head+'<div class="card"><h2>🃏 كروت الذاكرة: طابق الصورة مع الاسم</h2><div class="mem">';
 cards.forEach(function(c,i){h+='<button data-i="'+i+'">❓</button>';});h+='</div><div id="fb"></div></div>';$app.innerHTML=h;
 var open=[],matched=0,lock=false,miss=0;
 [].forEach.call($app.querySelectorAll('.mem button'),function(b){b.onclick=function(){if(lock||b.classList.contains('done')||open.indexOf(b)>=0)return;var c=cards[+b.dataset.i];b.textContent=c.txt;b.className='up';open.push(b);
  if(open.length===2){var a=cards[+open[0].dataset.i],d=cards[+open[1].dataset.i];
   if(a.id===d.id){tone(660,0,0.2,0.2);open.forEach(function(x){x.className='done';});open=[];matched++;if(matched===it.pairs.length){result(miss<4);nextBtn();}}
   else{miss++;lock=true;buzz();setTimeout(function(){open.forEach(function(x){x.textContent='❓';x.className='';});open=[];lock=false;},800);}}
 };});
}
function measureQ(head,it){
 var h=head+'<div class="card"><h2>'+it.q+'</h2><div class="opts" id="sy2">';
 it.syms.forEach(function(x,i){h+='<button data-i="'+i+'">'+x.s+'<br><small>'+x.n+' ('+(x.v)+')</small></button>';});
 h+='</div><p class="stars" id="mz">| |</p><p id="tot" class="small">المجموع: 0</p><button id="ck" class="ok">تحقّق</button><button id="rz">إعادة</button><div id="fb"></div></div>';$app.innerHTML=h;
 var sum=0,arr=[],done=false;
 function ref(){document.getElementById('mz').textContent='| '+arr.join(' ')+' |';document.getElementById('tot').textContent='المجموع: '+sum;}
 [].forEach.call($app.querySelectorAll('#sy2 button'),function(b){b.onclick=function(){if(done)return;var x=it.syms[+b.dataset.i];sum+=x.v;arr.push(x.s);tone(500,0,0.12,0.2);ref();};});
 document.getElementById('rz').onclick=function(){sum=0;arr=[];ref();};
 document.getElementById('ck').onclick=function(){if(done)return;if(sum===it.target){done=true;result(true);nextBtn();}else{if(!it._w){it._w=1;result(false,'ملء المازورة');}document.getElementById('tot').textContent='المجموع '+sum+' وليس '+it.target+'. جرّب مرة أخرى';sum=0;arr=[];document.getElementById('mz').textContent='| |';}};
}
function simonQ(head,it){
 var h=head+'<div class="card"><h2>'+it.q+'</h2><button class="alt" id="pl">🔊 استمع</button><div class="opts" id="kb">';
 it.keys.forEach(function(k){h+='<button data-n="'+k+'">'+SOL[k]+'</button>';});
 h+='</div><p id="seq" class="stars">&nbsp;</p><div id="fb"></div></div>';$app.innerHTML=h;
 var pos=0,done=false,bad=false;
 function pl(){ac();it.seq.forEach(function(n,i){note(n,i*0.55,0.45);});}
 document.getElementById('pl').onclick=pl;setTimeout(pl,300);
 [].forEach.call($app.querySelectorAll('#kb button'),function(b){b.onclick=function(){if(done)return;var n=b.dataset.n;note(n,0,0.4);
  if(n===it.seq[pos]){pos++;document.getElementById('seq').textContent='✔'.repeat(pos);if(pos===it.seq.length){done=true;result(true);nextBtn();}}
  else{buzz();pos=0;document.getElementById('seq').textContent='✖ من البداية';if(!bad){bad=true;result(false,'تكرار اللحن');}}
 };});
}
function end(){
 var u=cur.u,s=cur.wrong===0?3:cur.wrong<=3?2:1;var k=skey(G().n,u);if((S.stars[k]||0)<s)S.stars[k]=s;save();
 var g=G(),h='<div class="card"><div class="big">'+g.guide+'</div><h2 style="text-align:center">أحسنت يا '+esc(S.name)+'! 🎉</h2><div class="stars">'+'⭐'.repeat(s)+'☆'.repeat(3-s)+'</div><p style="text-align:center">عدد الأخطاء: '+cur.wrong+'</p><button class="ok" id="mp" style="width:100%">العودة للخريطة</button><button id="ag" style="width:100%">أعد المحطة</button></div>'+foot();
 $app.innerHTML=h;confetti();fan();setTimeout(function(){['E4','G4','C5'].forEach(function(n,i){note(n,i*0.15,0.5);});},700);
 document.getElementById('mp').onclick=map;document.getElementById('ag').onclick=function(){play(u);};
}
function review(){
 var list=S.tricky.filter(function(t){return t.g===G().n;});
 if(!list.length){$app.innerHTML='<div class="card"><h2>لا توجد كلمات صعبة 👏</h2><button id="b">رجوع</button></div>'+foot();document.getElementById('b').onclick=map;return;}
 var qs=[];G().units.forEach(function(un){un.qs.forEach(function(x){if(list.some(function(t){return t.k===x.q;}))qs.push(x);});});
 if(!qs.length){S.tricky=S.tricky.filter(function(t){return t.g!==G().n;});save();return map();}
 cur={u:0,items:shuffle(qs).slice(0,8),i:0,wrong:0,rev:true};
 var origEnd=end;end=function(){end=origEnd;S.tricky=S.tricky.filter(function(t){return t.g!==G().n||!cur.items.some(function(x){return x.q===t.k&&!x._w;});});save();map();};
 show();
}
function certificate(){
 $app.innerHTML='<div class="card cert"><div class="big">🏅</div><h1>شهادة تقدير</h1><p style="font-size:22px">تُمنح هذه الشهادة للطالب/ة</p><h1>'+esc(S.name)+'</h1><p style="font-size:20px">لإتمامه محطات التربية الموسيقية ('+G().name+')</p><p>الأستاذة سونيا حافظ</p></div><div class="card"><button onclick="window.print()">🖨️ طباعة</button><button id="b">رجوع</button></div>'+foot();
 document.getElementById('b').onclick=map;
}
if(S.name&&S.grade)map();else start();
})();
