// ============================================================
// 📝 100 سوالات (کمپیوٹر، جنرل نالج، پاکستان سٹڈیز، اسلامیاات)
// ============================================================
const masterQuestions = [
  // ===== کمپیوٹر اور آپریٹر (1-25) =====
  { q: "ایک بائٹ میں کتنے بٹس ہوتے ہیں؟", options: ["4", "8", "16", "1024"], answer: 1, explain: "1 بائٹ = 8 بٹس", cat: "computer" },
  { q: "1 KB میں کتنے بائٹس ہوتے ہیں؟", options: ["1000", "1024", "2048", "512"], answer: 1, explain: "1 KB = 1024 بائٹس", cat: "computer" },
  { q: "1 MB میں کتنے KB ہوتے ہیں؟", options: ["1000", "1024", "512", "2048"], answer: 1, explain: "1 MB = 1024 KB", cat: "computer" },
  { q: "1 GB میں کتنے MB ہوتے ہیں؟", options: ["1000", "1024", "2048", "512"], answer: 1, explain: "1 GB = 1024 MB", cat: "computer" },
  { q: "کمپیوٹر کا دماغ کیا ہے؟", options: ["RAM", "CPU", "Hard Disk", "Monitor"], answer: 1, explain: "CPU کمپیوٹر کا دماغ ہے", cat: "computer" },
  { q: "RAM اور ROM میں کیا فرق ہے؟", options: ["دونوں مستقل", "RAM عارضی، ROM مستقل", "RAM مستقل، ROM عارضی", "کوئی فرق نہیں"], answer: 1, explain: "RAM عارضی، ROM مستقل", cat: "computer" },
  { q: "DNS کا مطلب کیا ہے؟", options: ["Domain Name Server", "Digital Network System", "Data Node Service", "Direct Network Setup"], answer: 0, explain: "DNS = Domain Name Server", cat: "computer" },
  { q: "DHCP کس لیے استعمال ہوتا ہے؟", options: ["فائل شیئرنگ", "خودکار IP ایڈریس", "پرنٹنگ", "ویڈیو ایڈیٹنگ"], answer: 1, explain: "DHCP خودکار IP ایڈریس دیتا ہے", cat: "computer" },
  { q: "Excel میں آخری عمل دہرانے کی کلید؟", options: ["F2", "F4", "F5", "F9"], answer: 1, explain: "F4", cat: "computer" },
  { q: "Excel میں زیادہ سے زیادہ قطاریں؟", options: ["65,536", "1,048,576", "10,000", "1,000,000"], answer: 1, explain: "1,048,576 قطاریں", cat: "computer" },
  { q: "PowerPoint میں نئی سلائیڈ کی کلید؟", options: ["Ctrl + N", "Ctrl + M", "Ctrl + S", "Ctrl + P"], answer: 1, explain: "Ctrl + M", cat: "computer" },
  { q: "Firewall کس لیے استعمال ہوتا ہے؟", options: ["ڈیٹا اسٹور", "غیر مجاز رسائی روکنے", "پرنٹنگ", "ویڈیو ریکارڈنگ"], answer: 1, explain: "حفاظت کے لیے", cat: "computer" },
  { q: "Bluetooth کس قسم کا نیٹ ورک ہے؟", options: ["LAN", "WAN", "PAN", "MAN"], answer: 2, explain: "Bluetooth = PAN", cat: "computer" },
  { q: "IP ایڈریس 192.168.0.1 کس کلاس سے تعلق رکھتا ہے؟", options: ["Class A", "Class B", "Class C", "Class D"], answer: 2, explain: "192.x = Class C", cat: "computer" },
  { q: "LAN کا مطلب کیا ہے؟", options: ["Local Area Network", "Large Area Network", "Long Area Network", "Link Area Network"], answer: 0, explain: "Local Area Network", cat: "computer" },
  { q: "HTTP کا مطلب کیا ہے؟", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "Home Transfer Protocol"], answer: 0, explain: "HyperText Transfer Protocol", cat: "computer" },
  { q: "ای میل بھیجنے کے لیے کون سا پروٹوکول استعمال ہوتا ہے؟", options: ["POP3", "SMTP", "FTP", "HTTP"], answer: 1, explain: "SMTP", cat: "computer" },
  { q: "FTP کس لیے استعمال ہوتا ہے؟", options: ["ای میل", "فائل ٹرانسفر", "ویب براؤزنگ", "چیٹنگ"], answer: 1, explain: "File Transfer Protocol", cat: "computer" },
  { q: "Word میں Header اور Footer کہاں دکھتے ہیں؟", options: ["Normal View", "Print Layout View", "Web View", "Draft View"], answer: 1, explain: "Print Layout", cat: "computer" },
  { q: "Subscript اور Superscript کیا ہیں؟", options: ["بڑا/چھوٹا متن", "نیچے/اوپر لکھا متن", "بولڈ/اٹالک", "انڈر لائن/اوور لائن"], answer: 1, explain: "نیچے/اوپر", cat: "computer" },
  { q: "Excel میں قطار اور کالم کا ملاپ کیا کہلاتا ہے؟", options: ["Cell", "Row", "Column", "Range"], answer: 0, explain: "Cell", cat: "computer" },
  { q: "BIOS کا مطلب کیا ہے؟", options: ["Basic Input Output System", "Binary Input Output System", "Basic Internal Operating System", "Boot Input Output Service"], answer: 0, explain: "Basic Input Output System", cat: "computer" },
  { q: "کون سی میموری سب سے تیز ہے؟", options: ["RAM", "Hard Disk", "Cache", "DVD"], answer: 2, explain: "Cache", cat: "computer" },
  { q: "Hard Disk کس قسم کی میموری ہے؟", options: ["Volatile", "Non-volatile", "Cache", "RAM"], answer: 1, explain: "Non-volatile", cat: "computer" },
  { q: "1 GB میں کتنے بٹس ہوتے ہیں؟", options: ["1,048,576", "1,073,741,824", "8,589,934,592", "1024"], answer: 2, explain: "8,589,934,592 بٹس", cat: "computer" },

  // ===== پاکستان سٹڈیز (26-50) =====
  { q: "پاکستان کا قومی دن کون سا ہے؟", options: ["14 اگست", "23 مارچ", "6 ستمبر", "25 دسمبر"], answer: 0, explain: "14 اگست یوم آزادی", cat: "pakistan" },
  { q: "پاکستان کا دارالحکومت کیا ہے؟", options: ["کراچی", "لاہور", "اسلام آباد", "پشاور"], answer: 2, explain: "اسلام آباد", cat: "pakistan" },
  { q: "پاکستان کے پہلے گورنر جنرل کون تھے؟", options: ["قائد اعظم", "لیاقت علی خان", "اسکندر مرزا", "ایوب خان"], answer: 0, explain: "قائد اعظم محمد علی جناح", cat: "pakistan" },
  { q: "پاکستان کا قومی پھول کون سا ہے؟", options: ["گلاب", "چنبیلی", "سورج مکھی", "لالہ"], answer: 1, explain: "چنبیلی", cat: "pakistan" },
  { q: "پاکستان کا قومی درخت کون سا ہے؟", options: ["دیودار", "آم", "نیم", "بیر"], answer: 0, explain: "دیودار", cat: "pakistan" },
  { q: "پاکستان کا قومی پرندہ کون سا ہے؟", options: ["طوطا", "کبوتر", "چکور", "باز"], answer: 2, explain: "چکور", cat: "pakistan" },
  { q: "پاکستان میں کل کتنے صوبے ہیں؟", options: ["3", "4", "5", "6"], answer: 1, explain: "4 صوبے", cat: "pakistan" },
  { q: "سب سے بڑا صوبہ رقبے کے لحاظ سے کون سا ہے؟", options: ["پنجاب", "سندھ", "بلوچستان", "خیبر پختونخوا"], answer: 2, explain: "بلوچستان", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا شہر کون سا ہے؟", options: ["لاہور", "کراچی", "اسلام آباد", "فیصل آباد"], answer: 1, explain: "کراچی", cat: "pakistan" },
  { q: "پاکستان کا قومی ترانہ کس نے لکھا؟", options: ["علامہ اقبال", "حفیظ جالندھری", "فیض احمد فیض", "احمد فراز"], answer: 1, explain: "حفیظ جالندھری", cat: "pakistan" },
  { q: "قائد اعظم کی تاریخ پیدائش کیا ہے؟", options: ["25 دسمبر 1876", "14 اگست 1947", "23 مارچ 1940", "6 ستمبر 1965"], answer: 0, explain: "25 دسمبر 1876", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا ڈیم کون سا ہے؟", options: ["منگلا ڈیم", "تربیلا ڈیم", "وارسک ڈیم", "دائرہ خوش"], answer: 1, explain: "تربیلا ڈیم", cat: "pakistan" },
  { q: "پاکستان کا سب سے اونچا پہاڑ کون سا ہے؟", options: ["K-2", "Nanga Parbat", "Rakaposhi", "Tirich Mir"], answer: 0, explain: "K-2", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا صحرا کون سا ہے؟", options: ["صحرائے تھر", "صحرائے چولستان", "صحرائے خاران", "صحرائے بلوچستان"], answer: 0, explain: "صحرائے تھر", cat: "pakistan" },
  { q: "پاکستان کا قومی کھیل کون سا ہے؟", options: ["کرکٹ", "ہاکی", "فٹبال", "سکواش"], answer: 1, explain: "ہاکی", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا ہوائی اڈہ کون سا ہے؟", options: ["لاہور", "کراچی", "اسلام آباد", "پشاور"], answer: 1, explain: "کراچی", cat: "pakistan" },
  { q: "پاکستان کا سب سے لمبا دریا کون سا ہے؟", options: ["دریائے سندھ", "دریائے جہلم", "دریائے چناب", "دریائے راوی"], answer: 0, explain: "دریائے سندھ", cat: "pakistan" },
  { q: "پاکستان کا قومی پہاڑ کون سا ہے؟", options: ["K-2", "Nanga Parbat", "Rakaposhi", "Tirich Mir"], answer: 1, explain: "Nanga Parbat", cat: "pakistan" },
  { q: "پاکستان کی قومی زبان کون سی ہے؟", options: ["پنجابی", "سندھی", "اردو", "بلوچی"], answer: 2, explain: "اردو", cat: "pakistan" },
  { q: "پاکستان کا قومی جانور کون سا ہے؟", options: ["شیر", "مارخور", "ہرن", "چیتا"], answer: 1, explain: "مارخور", cat: "pakistan" },
  { q: "پاکستان میں سب سے زیادہ آبادی والا صوبہ کون سا ہے؟", options: ["پنجاب", "سندھ", "بلوچستان", "خیبر پختونخوا"], answer: 0, explain: "پنجاب", cat: "pakistan" },
  { q: "پاکستان کا قومی مشروب کون سا ہے؟", options: ["چائے", "لال شربت", "دودھ", "کافی"], answer: 1, explain: "لال شربت", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا جنگل کون سا ہے؟", options: ["چھانگا مانگا", "لال سہانرا", "کالا چٹا", "جھنگ"], answer: 0, explain: "چھانگا مانگا", cat: "pakistan" },
  { q: "پاکستان کا قومی پھل کون سا ہے؟", options: ["آم", "سیب", "کیلا", "انار"], answer: 0, explain: "آم", cat: "pakistan" },
  { q: "پاکستان کا قومی رنگ کون سا ہے؟", options: ["سبز", "سفید", "نیلا", "سرخ"], answer: 0, explain: "سبز", cat: "pakistan" },

  // ===== اسلامیاات (51-75) =====
  { q: "اسلام کے کتنے ارکان ہیں؟", options: ["3", "4", "5", "6"], answer: 2, explain: "5 ارکان", cat: "islamiat" },
  { q: "قرآن پاک میں کتنی سورتیں ہیں؟", options: ["100", "114", "120", "130"], answer: 1, explain: "114 سورتیں", cat: "islamiat" },
  { q: "قرآن پاک میں کتنے پارے ہیں؟", options: ["28", "30", "32", "35"], answer: 1, explain: "30 پارے", cat: "islamiat" },
  { q: "ہمارے نبی حضرت محمد ﷺ کی پیدائش کب ہوئی؟", options: ["571 عیسوی", "610 عیسوی", "632 عیسوی", "500 عیسوی"], answer: 0, explain: "571 عیسوی", cat: "islamiat" },
  { q: "نماز میں کتنی رکعتیں فرض ہیں؟", options: ["2", "3", "4", "5"], answer: 3, explain: "5 نمازیں", cat: "islamiat" },
  { q: "زکوٰۃ کی شرح کیا ہے؟", options: ["2.5%", "5%", "10%", "20%"], answer: 0, explain: "2.5%", cat: "islamiat" },
  { q: "روزے کس مہینے میں رکھے جاتے ہیں؟", options: ["شعبان", "رمضان", "شوال", "رجب"], answer: 1, explain: "رمضان", cat: "islamiat" },
  { q: "حج کس مہینے میں ادا کیا جاتا ہے؟", options: ["رمضان", "شوال", "ذی الحج", "محرم"], answer: 2, explain: "ذی الحج", cat: "islamiat" },
  { q: "قرآن پاک کی سب سے لمبی سورت کون سی ہے؟", options: ["سورۃ البقرہ", "سورۃ آل عمران", "سورۃ النساء", "سورۃ المائدہ"], answer: 0, explain: "سورۃ البقرہ", cat: "islamiat" },
  { q: "قرآن پاک کی سب سے چھوٹی سورت کون سی ہے؟", options: ["سورۃ الکوثر", "سورۃ الاخلاص", "سورۃ الفلق", "سورۃ الناس"], answer: 0, explain: "سورۃ الکوثر", cat: "islamiat" },
  { q: "پہلی وحی کس غار میں نازل ہوئی؟", options: ["غار ثور", "غار حرا", "غار کہف", "غار صفا"], answer: 1, explain: "غار حرا", cat: "islamiat" },
  { q: "اسلام میں کتنے آسمانی صحیفے ہیں؟", options: ["3", "4", "5", "6"], answer: 2, explain: "5 صحیفے", cat: "islamiat" },
  { q: "حضرت محمد ﷺ کی وفات کب ہوئی؟", options: ["610 عیسوی", "632 عیسوی", "571 عیسوی", "600 عیسوی"], answer: 1, explain: "632 عیسوی", cat: "islamiat" },
  { q: "نماز میں کتنی رکعتیں سنت ہیں؟", options: ["2", "3", "4", "5"], answer: 3, explain: "5 نمازیں", cat: "islamiat" },
  { q: "قبلہ کی سمت کیا ہے؟", options: ["مدینہ", "مکہ", "بیت المقدس", "طائف"], answer: 1, explain: "مکہ", cat: "islamiat" },
  { q: "قرآن پاک کس زبان میں نازل ہوا؟", options: ["عربی", "فارسی", "اردو", "عبرانی"], answer: 0, explain: "عربی", cat: "islamiat" },
  { q: "اسلام میں کتنے فرشتے ہیں؟", options: ["3", "4", "5", "6"], answer: 1, explain: "4 فرشتے", cat: "islamiat" },
  { q: "پہلے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 1, explain: "حضرت ابوبکر", cat: "islamiat" },
  { q: "دوسرے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 0, explain: "حضرت عمر", cat: "islamiat" },
  { q: "تیسرے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 2, explain: "حضرت عثمان", cat: "islamiat" },
  { q: "چوتھے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 3, explain: "حضرت علی", cat: "islamiat" },
  { q: "اسلام میں کتنے مہینے ہیں؟", options: ["10", "11", "12", "13"], answer: 2, explain: "12 مہینے", cat: "islamiat" },
  { q: "عید الفطر کس مہینے میں آتی ہے؟", options: ["رمضان", "شوال", "ذی الحج", "محرم"], answer: 1, explain: "شوال", cat: "islamiat" },
  { q: "عید الاضحیٰ کس مہینے میں آتی ہے؟", options: ["رمضان", "شوال", "ذی الحج", "محرم"], answer: 2, explain: "ذی الحج", cat: "islamiat" },
  { q: "قرآن پاک میں کتنے رکوع ہیں؟", options: ["500", "540", "558", "600"], answer: 2, explain: "558 رکوع", cat: "islamiat" },

  // ===== جنرل نالج (76-100) =====
  { q: "دنیا کا سب سے بڑا سمندر کون سا ہے؟", options: ["بحر ہند", "بحر اوقیانوس", "بحر الکاہل", "بحر منجمد"], answer: 2, explain: "بحر الکاہل", cat: "gk" },
  { q: "دنیا کا سب سے بڑا ملک کون سا ہے؟", options: ["چین", "روس", "امریکہ", "کینیڈا"], answer: 1, explain: "روس", cat: "gk" },
  { q: "دنیا کا سب سے اونچا پہاڑ کون سا ہے؟", options: ["K-2", "ماؤنٹ ایورسٹ", "Nanga Parbat", "Rakaposhi"], answer: 1, explain: "ماؤنٹ ایورسٹ", cat: "gk" },
  { q: "دنیا کا سب سے لمبا دریا کون سا ہے؟", options: ["دریائے نیل", "دریائے ایمازون", "دریائے سندھ", "دریائے گنگا"], answer: 0, explain: "دریائے نیل", cat: "gk" },
  { q: "سورج کس کے گرد گھومتا ہے؟", options: ["زمین", "چاند", "مریخ", "کوئی نہیں"], answer: 3, explain: "سورج نہیں گھومتا", cat: "gk" },
  { q: "زمین کتنے دنوں میں سورج کا چکر لگاتی ہے؟", options: ["30 دن", "365 دن", "100 دن", "200 دن"], answer: 1, explain: "365 دن", cat: "gk" },
  { q: "پانی کا کیمیائی فارمولا کیا ہے؟", options: ["CO2", "H2O", "O2", "NaCl"], answer: 1, explain: "H2O", cat: "gk" },
  { q: "انسانی جسم میں کتنی ہڈیاں ہیں؟", options: ["200", "206", "210", "220"], answer: 1, explain: "206", cat: "gk" },
  { q: "دودھ کا سفید رنگ کس وجہ سے ہوتا ہے؟", options: ["کیسین", "لیکٹوز", "وٹامن", "پروٹین"], answer: 0, explain: "کیسین", cat: "gk" },
  { q: "دنیا کا سب سے بڑا صحرا کون سا ہے؟", options: ["صحرائے صحارا", "صحرائے گوبی", "صحرائے تھر", "صحرائے عرب"], answer: 0, explain: "صحارا", cat: "gk" },
  { q: "دنیا کی سب سے بڑی عمارت کون سی ہے؟", options: ["برج خلیفہ", "ٹائمز اسکوائر", "ایفل ٹاور", "سٹیٹ آف لبرٹی"], answer: 0, explain: "برج خلیفہ", cat: "gk" },
  { q: "دنیا کا سب سے بڑا جانور کون سا ہے؟", options: ["ہاتھی", "نیلی وہیل", "شیر", "زرافہ"], answer: 1, explain: "نیلی وہیل", cat: "gk" },
  { q: "دنیا کی سب سے تیز رفتار پرندہ کون سا ہے؟", options: ["شکرا", "باز", "عقاب", "طوطا"], answer: 2, explain: "عقاب", cat: "gk" },
  { q: "انسانی جسم کا سب سے بڑا عضو کون سا ہے؟", options: ["جگر", "دماغ", "جلد", "دل"], answer: 2, explain: "جلد", cat: "gk" },
  { q: "انسانی جسم کا سب سے چھوٹا عضو کون سا ہے؟", options: ["کان", "ناک", "آنکھ", "گردن"], answer: 2, explain: "آنکھ", cat: "gk" },
  { q: "دنیا کا سب سے بڑا براعظم کون سا ہے؟", options: ["ایشیا", "افریقہ", "یورپ", "آسٹریلیا"], answer: 0, explain: "ایشیا", cat: "gk" },
  { q: "دنیا کا سب سے چھوٹا براعظم کون سا ہے؟", options: ["ایشیا", "افریقہ", "یورپ", "آسٹریلیا"], answer: 3, explain: "آسٹریلیا", cat: "gk" },
  { q: "دنیا کی سب سے بڑی آبادی والا ملک کون سا ہے؟", options: ["بھارت", "چین", "امریکہ", "روس"], answer: 0, explain: "بھارت", cat: "gk" },
  { q: "دنیا کا سب سے امیر ملک کون سا ہے؟", options: ["امریکہ", "چین", "سعودی عرب", "متحدہ عرب امارات"], answer: 1, explain: "چین", cat: "gk" },
  { q: "دنیا کا سب سے غریب ملک کون سا ہے؟", options: ["افغانستان", "صومالیہ", "یمن", "برونڈی"], answer: 3, explain: "برونڈی", cat: "gk" },
  { q: "دنیا کا سب سے بڑا جزیرہ کون سا ہے؟", options: ["گرین لینڈ", "آسٹریلیا", "انڈونیشیا", "جاپان"], answer: 0, explain: "گرین لینڈ", cat: "gk" },
  { q: "دنیا کی سب سے بڑی جھیل کون سی ہے؟", options: ["جھیل سپیریئر", "جھیل وکٹوریہ", "جھیل قزوین", "بحیرہ قزوین"], answer: 3, explain: "بحیرہ قزوین", cat: "gk" },
  { q: "دنیا کا سب سے بڑا شہر کون سا ہے؟", options: ["ٹوکیو", "نیو یارک", "لندن", "کراچی"], answer: 0, explain: "ٹوکیو", cat: "gk" },
  { q: "دنیا کا سب سے خشک صحرا کون سا ہے؟", options: ["صحرائے صحارا", "صحرائے اٹاکاما", "صحرائے گوبی", "صحرائے تھر"], answer: 1, explain: "اٹاکاما", cat: "gk" },
  { q: "دنیا کا سب سے بڑا پھول کون سا ہے؟", options: ["رافلیزیا", "سورج مکھی", "گلاب", "کنول"], answer: 0, explain: "رافلیزیا", cat: "gk" }
];

// ============================================================
// ⬇️ نیچے کا کوڈ نہ چھیڑیں — خود بخود کام کرے گا
// ============================================================

const STORAGE_KEY = 'quiz_questions_100';

function loadQuestions() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {}
  }
  return [...masterQuestions];
}

let allQuestions = loadQuestions();
let questions = []; // یہ فلٹر شدہ سوالات ہوں گے جو اس وقت چل رہے ہوں گے
let currentQ = 0, correctCount = 0, wrongCount = 0, answered = false, userAnswers = [];

// ===== عناصر =====
const qNum = document.getElementById('qNum');
const qText = document.getElementById('qText');
const optionsEl = document.getElementById('options');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const statQ = document.getElementById('statQ');
const statCorrect = document.getElementById('statCorrect');
const statWrong = document.getElementById('statWrong');
const quizArea = document.getElementById('quizArea');
const resultScreen = document.getElementById('resultScreen');
const totalCount = document.getElementById('totalCount');

// ===== کیٹیگری اور شفل کے مطابق سوالات لوڈ کریں =====
function loadCategoryQuestions() {
  const cat = document.getElementById('categorySelect').value;
  const shuffle = document.getElementById('shuffleSelect').value === 'yes';

  // 1. کیٹیگری کے مطابق فلٹر کریں
  if (cat === 'all') {
    questions = [...allQuestions];
  } else {
    questions = allQuestions.filter(q => q.cat === cat);
  }

  // 2. اگر شفل آن ہے تو ترتیب بدلیں
  if (shuffle) {
    questions.sort(() => Math.random() - 0.5);
  }

  // 3. کوئز کو ری سیٹ کریں
  currentQ = 0; correctCount = 0; wrongCount = 0; userAnswers = [];
  statCorrect.textContent = 0; statWrong.textContent = 0;
  progressFill.style.width = '0%';
  resultScreen.classList.remove('show');
  quizArea.classList.remove('hidden');
  
  if (totalCount) totalCount.textContent = questions.length;
  
  loadQuestion();
}

// ===== سوال لوڈ =====
function loadQuestion() {
  answered = false;

  if (questions.length === 0) {
    qText.textContent = 'اس کیٹیگری میں کوئی سوال موجود نہیں ہے۔';
    optionsEl.innerHTML = '';
    nextBtn.disabled = true;
    return;
  }

  const q = questions[currentQ];
  qNum.textContent = `سوال ${currentQ + 1} / ${questions.length}`;
  qText.textContent = q.q;
  feedback.className = 'feedback';
  nextBtn.disabled = true;
  nextBtn.textContent = currentQ === questions.length - 1 ? 'نتیجہ دیکھیں 🎯' : 'اگلا سوال →';

  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = `${i + 1}. ${opt}`;
    div.onclick = () => selectAnswer(i, div);
    optionsEl.appendChild(div);
  });

  progressFill.style.width = `${(currentQ / questions.length) * 100}%`;
  statQ.textContent = currentQ + 1;
}

// ===== جواب =====
function selectAnswer(index, el) {
  if (answered) return;
  answered = true;
  const q = questions[currentQ];
  const allOptions = optionsEl.querySelectorAll('.option');
  allOptions.forEach(o => o.classList.add('disabled'));
  userAnswers.push({ qIndex: currentQ, selected: index });

  if (index === q.answer) {
    el.classList.add('correct');
    correctCount++;
    feedback.className = 'feedback correct show';
    feedback.innerHTML = `✅ <strong>درست!</strong> ${q.explain || ''}`;
  } else {
    el.classList.add('wrong');
    allOptions[q.answer].classList.add('correct');
    wrongCount++;
    feedback.className = 'feedback wrong show';
    feedback.innerHTML = `❌ <strong>غلط!</strong> صحیح: <strong>${q.options[q.answer]}</strong><br>${q.explain || ''}`;
  }
  statCorrect.textContent = correctCount;
  statWrong.textContent = wrongCount;
  nextBtn.disabled = false;
}

// ===== اگلا =====
nextBtn.onclick = () => {
  currentQ++;
  if (currentQ < questions.length) loadQuestion();
  else showResult();
};

// ===== نتیجہ =====
function showResult() {
  quizArea.classList.add('hidden');
  resultScreen.classList.add('show');
  progressFill.style.width = '100%';
  document.getElementById('finalScore').textContent = correctCount;
  document.getElementById('totalLabel').textContent = `/ ${questions.length}`;
  const pct = (correctCount / questions.length) * 100;
  let msg = pct >= 90 ? '🏆 شاندار! آپ بہت اچھی تیاری کر چکے ہیں۔' :
            pct >= 70 ? '👍 اچھا! تھوڑی مزید مشق کریں۔' :
            pct >= 50 ? '📖 ٹھیک ہے، مشق جاری رکھیں۔' :
            '💪 ہمت نہ ہاریں! دوبارہ کوشش کریں۔';
  document.getElementById('resultMessage').textContent = msg;

  const reviewList = document.getElementById('reviewList');
  reviewList.innerHTML = '<h3 style="margin-bottom:15px;">📋 جائزہ:</h3>';
  userAnswers.forEach((ua, i) => {
    const q = questions[ua.qIndex];
    const isCorrect = ua.selected === q.answer;
    const div = document.createElement('div');
    div.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
    div.innerHTML = `<strong>${i + 1}. ${q.q}</strong><br>آپ کا جواب: ${q.options[ua.selected]} ${isCorrect ? '✅' : '❌'}<br>${!isCorrect ? `صحیح: <strong>${q.options[q.answer]}</strong>` : ''}`;
    reviewList.appendChild(div);
  });
}

// ===== دوبارہ =====
function restartQuiz() {
  loadCategoryQuestions(); // یہ خود ہی سوالات کو شفل اور ری سیٹ کر دے گا
}

// ===== پورا JS پیسٹ (اپڈیٹ شدہ) =====
function replaceAllQuestions() {
  const input = document.getElementById('jsPasteBox').value.trim();
  const msg = document.getElementById('pasteMsg');

  if (!input) {
    msg.textContent = '⚠️ پہلے کوڈ پیسٹ کریں!';
    msg.className = 'form-message show error';
    return;
  }

  try {
    let arr = null;
    if (input.startsWith('[')) {
      arr = eval(input);
    } else {
      const match = input.match(/const\s+(questions|defaultQuestions|masterQuestions)\s*=\s*(\[[\s\S]*?\]);/);
      if (match) arr = eval(match[2]);
    }

    if (!Array.isArray(arr) || arr.length === 0) {
      msg.textContent = '❌ کوئی درست array نہیں ملا۔';
      msg.className = 'form-message show error';
      return;
    }

    // چیک کریں کہ سوالات میں cat موجود ہے یا نہیں، اگر نہیں تو "general" کر دیں
    for (let i = 0; i < arr.length; i++) {
      const q = arr[i];
      if (!q.q || !Array.isArray(q.options) || q.options.length < 2 || typeof q.answer !== 'number') {
        msg.textContent = `❌ سوال ${i + 1} میں خرابی (q, options, answer ضروری)`;
        msg.className = 'form-message show error';
        return;
      }
      if (!q.cat) q.cat = 'general'; // ڈیفالٹ کیٹیگری
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    allQuestions = arr;
    loadCategoryQuestions(); // نیا ڈیٹا لوڈ کر کے کوئز چلائیں

    msg.textContent = `✅ ${arr.length} سوالات کامیابی سے لوڈ ہو گئے!`;
    msg.className = 'form-message show success';
    document.getElementById('jsPasteBox').value = '';
  } catch (err) {
    msg.textContent = '❌ کوڈ میں غلطی: ' + err.message;
    msg.className = 'form-message show error';
  }
}

// ===== ڈیفالٹ بحال =====
function resetToDefault() {
  localStorage.removeItem(STORAGE_KEY);
  allQuestions = [...masterQuestions];
  loadCategoryQuestions();
  const msg = document.getElementById('pasteMsg');
  msg.textContent = '🔄 ڈیفالٹ 100 سوالات بحال ہو گئے';
  msg.className = 'form-message show success';
}

// ===== ایک سوال شامل =====
function addNewQuestion() {
  const qTextVal = document.getElementById('newQuestion').value.trim();
  const opt1 = document.getElementById('opt1').value.trim();
  const opt2 = document.getElementById('opt2').value.trim();
  const opt3 = document.getElementById('opt3').value.trim();
  const opt4 = document.getElementById('opt4').value.trim();
  const correct = parseInt(document.getElementById('correctAnswer').value);
  const explain = document.getElementById('explanation').value.trim();
  const msg = document.getElementById('formMessage');

  if (!qTextVal || !opt1 || !opt2 || !opt3 || !opt4) {
    msg.textContent = 'تمام سوال اور آپشنز بھرنا ضروری ہے!';
    msg.className = 'form-message show error';
    return;
  }
  if (!correct || correct < 1 || correct > 4) {
    msg.textContent = 'صحیح جواب 1 سے 4 کے درمیان ہو!';
    msg.className = 'form-message show error';
    return;
  }

  // نیا سوال "general" کیٹیگری میں شامل کریں
  allQuestions.push({ q: qTextVal, options: [opt1, opt2, opt3, opt4], answer: correct - 1, explain: explain || 'کوئی وضاحت نہیں', cat: 'general' });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allQuestions));
  loadCategoryQuestions();

  msg.textContent = '✅ سوال شامل ہو گیا! ٹیسٹ دوبارہ شروع کریں۔';
  msg.className = 'form-message show success';
  setTimeout(() => { msg.className = 'form-message'; }, 4000);

  ['newQuestion','opt1','opt2','opt3','opt4','correctAnswer','explanation'].forEach(id => document.getElementById(id).value = '');
}

// ===== بٹن =====
document.getElementById('addBtn').onclick = () => {
  const area = document.getElementById('addQuestionArea');
  area.classList.toggle('show');
  if (area.classList.contains('show')) area.scrollIntoView({ behavior: 'smooth' });
};
// ===== واپسی کا فنکشن (فارم بند کر کے کوئز پر واپس لے جائے) =====
function closeQuestionForm() {
  const area = document.getElementById('addQuestionArea');
  area.classList.remove('show'); // فارم بند کریں
  window.scrollTo({ top: 1, behavior: 'smooth' }); // صفحے کو اوپر لے جائیں
}
// ===== شروع میں ڈراپ ڈاؤن کو لوڈ کرنے کا فنکشن =====
window.onload = function() {
  // اگر ڈراپ ڈاؤن موجود ہے تو اسے لوڈ کریں
  if (document.getElementById('categorySelect')) {
    document.getElementById('categorySelect').addEventListener('change', loadCategoryQuestions);
    document.getElementById('shuffleSelect').addEventListener('change', loadCategoryQuestions);
  }
  loadCategoryQuestions(); // پہلی بار کوئز چلائیں
};