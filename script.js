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
  { q: "Excel میں فارمولا اور فنکشن میں بنیادی فرق کیا ہے؟", options: ["فارمولا صارف بناتا ہے، فنکشن Excel میں پہلے سے موجود ہوتا ہے", "فنکشن صارف بناتا ہے، فارمولا Excel میں پہلے سے موجود ہوتا ہے", "دونوں ایک ہی چیز ہیں", "فارمولا صرف ریاضی کے لیے، فنکشن صرف متن کے لیے"], answer: 0, explain: "فارمولا صارف خود لکھتا ہے (جیسے =A1+A2)، جبکہ فنکشن Excel میں پہلے سے موجود تیار فارمولا ہوتا ہے (جیسے =SUM(A1:A2))۔", cat: "computer" },
  { q: "PowerPoint میں نئی سلائیڈ کی کلید؟", options: ["Ctrl + N", "Ctrl + M", "Ctrl + S", "Ctrl + P"], answer: 1, explain: "Ctrl + M", cat: "computer" },
  { q: "Firewall کس لیے استعمال ہوتا ہے؟", options: ["ڈیٹا اسٹور", "غیر مجاز رسائی روکنے", "پرنٹنگ", "ویڈیو ریکارڈنگ"], answer: 1, explain: "حفاظت کے لیے", cat: "computer" },
  { q: "Bluetooth کس قسم کا نیٹ ورک ہے؟", options: ["LAN", "WAN", "PAN", "MAN"], answer: 2, explain: "Bluetooth = PAN", cat: "computer" },
  { q: "IP ایڈریس 192.168.0.1 کس کلاس سے تعلق رکھتا ہے؟", options: ["Class A", "Class B", "Class C", "Class D"], answer: 2, explain: "192.x = Class C", cat: "computer" },
  { q: "LAN کا مطلب کیا ہے؟", options: ["Local Area Network", "Large Area Network", "Long Area Network", "Link Area Network"], answer: 0, explain: "Local Area Network", cat: "computer" },
  { q: "HTTP کا مطلب کیا ہے؟", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "Home Transfer Protocol"], answer: 0, explain: "HyperText Transfer Protocol", cat: "computer" },
  { q: "ای میل بھیجنے کے لیے کون سا پروٹوکول استعمال ہوتا ہے؟", options: ["POP3", "SMTP", "FTP", "HTTP"], answer: 1, explain: "SMTP", cat: "computer" },
  { q: "FTP کس لیے استعمال ہوتا ہے؟", options: ["ای میل", "فائل ٹرانسفر", "ویب براؤزنگ", "چیٹنگ"], answer: 1, explain: "File Transfer Protocol", cat: "computer" },
  { q: "MS Word میں Find and Replace کھولنے کی شارٹ کٹ کی (Shortcut Key) کیا ہے؟", options: ["Ctrl + F", "Ctrl + H", "Ctrl + R", "Ctrl + G"], answer: 1, explain: "Ctrl + H سے Find and Replace ڈائیلاگ باکس کھلتا ہے", cat: "computer" },
  { q: "Subscript اور Superscript کیا ہیں؟", options: ["بڑا/چھوٹا متن", "نیچے/اوپر لکھا متن", "بولڈ/اٹالک", "انڈر لائن/اوور لائن"], answer: 1, explain: "نیچے/اوپر", cat: "computer" },
  { q: "Excel میں قطار اور کالم کا ملاپ کیا کہلاتا ہے؟", options: ["Cell", "Row", "Column", "Range"], answer: 0, explain: "Cell", cat: "computer" },
  { q: "BIOS کا مطلب کیا ہے؟", options: ["Basic Input Output System", "Binary Input Output System", "Basic Internal Operating System", "Boot Input Output Service"], answer: 0, explain: "Basic Input Output System", cat: "computer" },
  { q: "کون سی میموری سب سے تیز ہے؟", options: ["RAM", "Hard Disk", "Cache", "DVD"], answer: 2, explain: "Cache", cat: "computer" },
  { q: "Hard Disk کس قسم کی میموری ہے؟", options: ["Volatile", "Non-volatile", "Cache", "RAM"], answer: 1, explain: "Non-volatile", cat: "computer" },
  { q: "4 بٹس (Bits) مل کر کتنے کے برابر ہوتے ہیں؟", options: ["1 Byte", "1 Nibble", "1 KB", "2 Bytes"], answer: 1, explain: "4 بٹس = 1 Nibble (اور 8 بٹس = 1 Byte)", cat: "computer" },

    { q: "پاکستان کا دارالحکومت کیا ہے؟", options: ["کراچی", "لاہور", "اسلام آباد", "پشاور"], answer: 2, explain: "اسلام آباد", cat: "pakistan" },
  { q: "پاکستان کے پہلے گورنر جنرل کون تھے؟", options: ["قائد اعظم", "قائد اعظم محمد علی جناح", "اسکندر مرزا", "ایوب خان"], answer: 0, explain: "قائد اعظم محمد علی جناح پاکستان کے پہلے گورنر جنرل تھے", cat: "pakistan" },
  { q: "پاکستان کا قومی پھول کون سا ہے؟", options: ["گلاب", "چنبیلی", "سورج مکھی", "لالہ"], answer: 1, explain: "چنبیلی", cat: "pakistan" },
  { q: "پاکستان کا قومی درخت کون سا ہے؟", options: ["دیودار", "آم", "نیم", "بیر"], answer: 0, explain: "دیودار", cat: "pakistan" },
  { q: "پاکستان کا قومی پرندہ کون سا ہے؟", options: ["طوطا", "کبوتر", "چکور", "باز"], answer: 2, explain: "چکور", cat: "pakistan" },
  { q: "زیارت ریذیڈنسی پاکستان کے کس صوبے میں واقع ہے؟", options: ["پنجاب", "سندھ", "بلوچستان", "خیبر پختونخوا"], answer: 2, explain: "زیارت ریذیڈنسی صوبہ بلوچستان میں واقع ہے جہاں قائداعظم نے زندگی کے آخری ایام گزارے", cat: "pakistan" },
  { q: "سب سے بڑا صوبہ رقبے کے لحاظ سے کون سا ہے؟", options: ["پنجاب", "سندھ", "بلوچستان", "خیبر پختونخوا"], answer: 2, explain: "بلوچستان", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا شہر کون سا ہے؟", options: ["لاہور", "کراچی", "اسلام آباد", "فیصل آباد"], answer: 1, explain: "کراچی", cat: "pakistan" },
  { q: "پاکستان کا قومی ترانہ کس نے لکھا؟", options: ["علامہ اقبال", "حفیظ جالندھری", "فیض احمد فیض", "احمد فراز"], answer: 1, explain: "حفیظ جالندھری", cat: "pakistan" },
  { q: "قائد اعظم کی تاریخ پیدائش کیا ہے؟", options: ["25 دسمبر 1876", "14 اگست 1947", "23 مارچ 1940", "6 ستمبر 1965"], answer: 0, explain: "25 دسمبر 1876", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا ڈیم کون سا ہے؟", options: ["منگلا ڈیم", "تربیلا ڈیم", "وارسک ڈیم", "میرانی ڈیم"], answer: 1, explain: "تربیلا ڈیم دریائے سندھ پر واقع پاکستان کا سب سے بڑا ڈیم ہے", cat: "pakistan" },
  { q: "پاکستان کا سب سے اونچا پہاڑ کون سا ہے؟", options: ["K-2", "Nanga Parbat", "Rakaposhi", "Tirich Mir"], answer: 0, explain: "K-2", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا صحرا کون سا ہے؟", options: ["صحرائے تھر", "صحرائے چولستان", "صحرائے خاران", "صحرائے بلوچستان"], answer: 0, explain: "صحرائے تھر", cat: "pakistan" },
  { q: "پاکستان کا قومی کھیل کون سا ہے؟", options: ["کرکٹ", "ہاکی", "فٹبال", "سکواش"], answer: 1, explain: "ہاکی", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا ہوائی اڈہ کون سا ہے؟", options: ["لاہور", "کراچی", "اسلام آباد", "پشاور"], answer: 1, explain: "کراچی", cat: "pakistan" },
  { q: "پاکستان کا سب سے لمبا دریا کون سا ہے؟", options: ["دریائے سندھ", "دریائے جہلم", "دریائے چناب", "دریائے راوی"], answer: 0, explain: "دریائے سندھ", cat: "pakistan" },
  { q: "پاکستان کے پہلے وزیراعظم کون تھے؟", options: ["قائد اعظم", "لیاقت علی خان", "خواجہ ناظم الدین", "محمد علی بوگرہ"], answer: 1, explain: "لیاقت علی خان پاکستان کے پہلے وزیراعظم تھے", cat: "pakistan" },
  { q: "پاکستان کی قومی زبان کون سی ہے؟", options: ["پنجابی", "سندھی", "اردو", "بلوچی"], answer: 2, explain: "اردو", cat: "pakistan" },
  { q: "پاکستان کا قومی جانور کون سا ہے؟", options: ["شیر", "مارخور", "ہرن", "چیتا"], answer: 1, explain: "مارخور", cat: "pakistan" },
  { q: "پاکستان میں سب سے زیادہ آبادی والا صوبہ کون سا ہے؟", options: ["پنجاب", "سندھ", "بلوچستان", "خیبر پختونخوا"], answer: 0, explain: "پنجاب", cat: "pakistan" },
  { q: "پاکستان کا قومی شاعر کسے کہا جاتا ہے؟", options: ["فیض احمد فیض", "علامہ محمد اقبال", "احمد فراز", "حفیظ جالندھری"], answer: 1, explain: "علامہ محمد اقبال کو شاعرِ مشرق اور پاکستان کا قومی شاعر کہا جاتا ہے", cat: "pakistan" },
  { q: "پاکستان کا سب سے بڑا جنگل کون سا ہے؟", options: ["چھانگا مانگا", "لال سہانرا", "کالا چٹا", "جھنگ"], answer: 0, explain: "چھانگا مانگا", cat: "pakistan" },
  { q: "پاکستان کا قومی پھل کون سا ہے؟", options: ["آم", "سیب", "کیلا", "انار"], answer: 0, explain: "آم", cat: "pakistan" },
  { q: "پاکستان کا قومی رنگ کون سا ہے؟", options: ["سبز", "سفید", "نیلا", "سرخ"], answer: 0, explain: "سبز", cat: "pakistan" },

  // ===== اسلامیاات (51-75) =====
  { q: "اسلام کے کتنے ارکان ہیں؟", options: ["3", "4", "5", "6"], answer: 2, explain: "5 ارکان", cat: "islamiat" },
  { q: "قرآن پاک میں کتنی سورتیں ہیں؟", options: ["100", "114", "120", "130"], answer: 1, explain: "114 سورتیں", cat: "islamiat" },
  { q: "قرآن پاک میں کتنے پارے ہیں؟", options: ["28", "30", "32", "35"], answer: 1, explain: "30 پارے", cat: "islamiat" },
  { q: "ہمارے نبی حضرت محمد ﷺ کی پیدائش کب ہوئی؟", options: ["571 عیسوی", "610 عیسوی", "632 عیسوی", "500 عیسوی"], answer: 0, explain: "571 عیسوی", cat: "islamiat" },
  { q: "عشاء کی نماز میں کل کتنی رکعتیں ہوتی ہیں؟", options: ["13", "15", "17", "19"], answer: 2, explain: "عشاء کی کل 17 رکعتیں ہیں (4 فرض، 2 سنت مؤکدہ، 2 نفل، 3 وتر، 2 نفل)", cat: "islamiat" },
  { q: "زکوٰۃ کی شرح کیا ہے؟", options: ["2.5%", "5%", "10%", "20%"], answer: 0, explain: "2.5%", cat: "islamiat" },
  { q: "روزے کس مہینے میں رکھے جاتے ہیں؟", options: ["شعبان", "رمضان", "شوال", "رجب"], answer: 1, explain: "رمضان", cat: "islamiat" },
  { q: "حج کس مہینے میں ادا کیا جاتا ہے؟", options: ["رمضان", "شوال", "ذی الحج", "محرم"], answer: 2, explain: "ذی الحج", cat: "islamiat" },
  { q: "قرآن پاک کی سب سے لمبی سورت کون سی ہے؟", options: ["سورۃ البقرہ", "سورۃ آل عمران", "سورۃ النساء", "سورۃ المائدہ"], answer: 0, explain: "سورۃ البقرہ", cat: "islamiat" },
  { q: "قرآن پاک کی سب سے چھوٹی سورت کون سی ہے؟", options: ["سورۃ الکوثر", "سورۃ الاخلاص", "سورۃ الفلق", "سورۃ الناس"], answer: 0, explain: "سورۃ الکوثر", cat: "islamiat" },
  { q: "پہلی وحی کس غار میں نازل ہوئی؟", options: ["غار ثور", "غار حرا", "غار کہف", "غار صفا"], answer: 1, explain: "غار حرا", cat: "islamiat" },
  { q: "غزوہ بدر کس ہجری میں پیش آیا؟", options: ["1 ہجری", "2 ہجری", "3 ہجری", "5 ہجری"], answer: 1, explain: "غزوہ بدر 2 ہجری (رمضان المبارک) میں پیش آیا", cat: "islamiat" },
  { q: "حضرت محمد ﷺ کی وفات کب ہوئی؟", options: ["610 عیسوی", "632 عیسوی", "571 عیسوی", "600 عیسوی"], answer: 1, explain: "632 عیسوی", cat: "islamiat" },
  { q: "فجر کی نماز میں کل کتنی رکعتیں ہوتی ہیں؟", options: ["2", "4", "6", "8"], answer: 1, explain: "فجر کی کل 4 رکعتیں ہوتی ہیں (2 سنت، 2 فرض)", cat: "islamiat" },
  { q: "قبلہ کی سمت کیا ہے؟", options: ["مدینہ", "مکہ", "بیت المقدس", "طائف"], answer: 1, explain: "مکہ", cat: "islamiat" },
  { q: "قرآن پاک کس زبان میں نازل ہوا؟", options: ["عربی", "فارسی", "اردو", "عبرانی"], answer: 0, explain: "عربی", cat: "islamiat" },
  { q: "قرآن مجید کی کس سورت میں بسم اللہ دو بار آئی ہے؟", options: ["سورۃ الفاتحہ", "سورۃ النمل", "سورۃ البقرہ", "سورۃ یٰسین"], answer: 1, explain: "سورۃ النمل میں بسم اللہ دو بار آئی ہے — ایک سورت کے آغاز میں، اور دوسری آیت 30 میں حضرت سلیمان علیہ السلام کے خط میں۔", cat: "islamiat" },
  { q: "پہلے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 1, explain: "حضرت ابوبکر", cat: "islamiat" },
  { q: "دوسرے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 0, explain: "حضرت عمر", cat: "islamiat" },
  { q: "تیسرے خلیفہ کون تھے؟", options: ["حضرت عمر", "حضرت ابوبکر", "حضرت عثمان", "حضرت علی"], answer: 2, explain: "حضرت عثمان", cat: "islamiat" },
  { q: "قرآنِ مجید کو کتابی شکل میں جمع کرنے کا حکم کس خلیفہ نے دیا؟", options: ["حضرت ابوبکر صدیقؓ", "حضرت عمر فاروقؓ", "حضرت عثمان غنیؓ", "حضرت علی المرتضیٰؓ"], answer: 0, explain: "حضرت ابوبکر صدیقؓ کے دورِ خلافت میں حضرت زید بن ثابتؓ کی نگرانی میں قرآنِ مجید جمع کیا گیا", cat: "islamiat" },
  { q: "چار مشہور آسمانی کتابیں کون سی ہیں؟", options: ["تورات، زبور، انجیل، قرآنِ مجید", "زبور، صحیفے، انجیل، قرآنِ مجید", "تورات، زبور، حدیث، قرآنِ مجید", "انجیل، فرقان، زبور، فقہ"], answer: 0, explain: "چار مشہور آسمانی کتابیں تورات، زبور، انجیل اور قرآنِ مجید ہیں", cat: "islamiat" },
  { q: "عید الفطر کس مہینے میں آتی ہے؟", options: ["رمضان", "شوال", "ذی الحج", "محرم"], answer: 1, explain: "شوال", cat: "islamiat" },
  { q: "نماز کب فرض ہوئی؟", options: ["ہجرت کے وقت", "معراج کے موقع پر", "غزوہ بدر کے بعد", "صلح حدیبیہ کے وقت"], answer: 1, explain: "نماز معراج کے موقع پر فرض ہوئی", cat: "islamiat" },
  { q: "قرآن پاک میں کتنے رکوع ہیں؟", options: ["500", "540", "558", "600"], answer: 2, explain: "558 رکوع", cat: "islamiat" },

  // ===== جنرل نالج (76-100) =====
  { q: "دنیا کا سب سے بڑا سمندر کون سا ہے؟", options: ["بحر ہند", "بحر اوقیانوس", "بحر الکاہل", "بحر منجمد"], answer: 2, explain: "بحر الکاہل", cat: "gk" },
  { q: "کس جنگ میں حضور ﷺ کے دانت مبارک شہید ہوئے؟", options: ["غزوہ بدر", "غزوہ اُحد", "غزوہ خندق", "غزوہ حنین"], answer: 1, explain: "غزوہ اُحد میں حضور ﷺ کے دانت مبارک شہید ہوئے", cat: "islamiat" },
  { q: "دنیا کا سب سے اونچا پہاڑ کون سا ہے؟", options: ["K-2", "ماؤنٹ ایورسٹ", "Nanga Parbat", "Rakaposhi"], answer: 1, explain: "ماؤنٹ ایورسٹ", cat: "gk" },
  { q: "دنیا کا سب سے لمبا دریا کون سا ہے؟", options: ["دریائے نیل", "دریائے ایمازون", "دریائے سندھ", "دریائے گنگا"], answer: 0, explain: "دریائے نیل", cat: "gk" },
  { q: "دنیا کا سب سے گہرا سمندر کون سا ہے؟", options: ["بحر اوقیانوس", "بحر الکاہل", "بحر ہند", "بحر منجمد شمالی"], answer: 1, explain: "بحر الکاہل (Pacific Ocean) دنیا کا سب سے گہرا سمندر ہے، جہاں ماریانا ٹرینچ واقع ہے", cat: "gk" },
  { q: "دنیا کا سب سے بڑا جزیرہ (Island) کون سا ہے؟", options: ["گرین لینڈ (Greenland)", "آسٹریلیا", "مڈغاسکر", "بورنیو"], answer: 0, explain: "گرین لینڈ (Greenland) دنیا کا سب سے بڑا جزیرہ ہے", cat: "gk" },
  { q: "پاکستان کا پہلا آئین کب نافذ ہوا؟", options: ["14 اگست 1947", "23 مارچ 1956", "8 جون 1962", "14 اگست 1973"], answer: 1, explain: "پاکستان کا پہلا آئین 23 مارچ 1956 کو نافذ ہوا", cat: "pakistan" },
  { q: "انسانی جسم میں کتنی ہڈیاں ہیں؟", options: ["200", "206", "210", "220"], answer: 1, explain: "206", cat: "gk" },
  { q: "دودھ کا سفید رنگ کس وجہ سے ہوتا ہے؟", options: ["کیسین", "لیکٹوز", "وٹامن", "پروٹین"], answer: 0, explain: "کیسین", cat: "gk" },
  { q: "دنیا کا سب سے بڑا صحرا کون سا ہے؟", options: ["صحرائے صحارا", "صحرائے گوبی", "صحرائے تھر", "صحرائے عرب"], answer: 0, explain: "صحارا", cat: "gk" },
  { q: "دنیا کی سب سے بڑی عمارت کون سی ہے؟", options: ["برج خلیفہ", "ٹائمز اسکوائر", "ایفل ٹاور", "سٹیٹ آف لبرٹی"], answer: 0, explain: "برج خلیفہ", cat: "gk" },
  { q: "دنیا کا سب سے بڑا جانور کون سا ہے؟", options: ["ہاتھی", "نیلی وہیل", "شیر", "زرافہ"], answer: 1, explain: "نیلی وہیل", cat: "gk" },
  { q: "دنیا کا سب سے تیز رفتار پرندہ کون سا ہے؟", options: ["شکرا (Peregrine Falcon)", "باز", "عقاب", "شتر مرغ"], answer: 0, explain: "شکرہ (Peregrine Falcon) دنیا کا سب سے تیز رفتار پرندہ ہے", cat: "gk" },
  { q: "انسانی جسم کا سب سے بڑا عضو کون سا ہے؟", options: ["جگر", "دماغ", "جلد", "دل"], answer: 2, explain: "جلد", cat: "gk" },
  { q: "انسانی جسم کی سب سے چھوٹی ہڈی کس حصے میں ہوتی ہے؟", options: ["ہاتھ", "پاؤں", "کان", "ریڑھ کی ہڈی"], answer: 2, explain: "انسانی جسم کی سب سے چھوٹی ہڈی (Stapes / رکاب) کان کے اندر ہوتی ہے", cat: "gk" },
  { q: "دنیا کا سب سے بڑا براعظم کون سا ہے؟", options: ["ایشیا", "افریقہ", "یورپ", "آسٹریلیا"], answer: 0, explain: "ایشیا", cat: "gk" },
  { q: "دنیا کا سب سے چھوٹا براعظم کون سا ہے؟", options: ["ایشیا", "افریقہ", "یورپ", "آسٹریلیا"], answer: 3, explain: "آسٹریلیا", cat: "gk" },
  { q: "دنیا کی سب سے بڑی آبادی والا ملک کون سا ہے؟", options: ["بھارت", "چین", "امریکہ", "روس"], answer: 0, explain: "بھارت", cat: "gk" },
  { q: "دنیا کا سب سے زیادہ پانی والا دریا کون سا ہے؟", options: ["دریائے نیل", "دریائے ایمازون", "دریائے سندھ", "دریائے گنگا"], answer: 1, explain: "دریائے ایمازون میں پانی کی مقدار دنیا میں سب سے زیادہ ہے", cat: "gk" },
  { q: "زمین پر آکسیجن کے بعد سب سے زیادہ پایا جانے والا عنصر کون سا ہے؟", options: ["کاربن", "سلیکون", "نائٹروجن", "لوہا"], answer: 1, explain: "زمین کی قشرِ ارض (Crust) میں آکسیجن کے بعد سلیکون سب سے زیادہ پایا جاتا ہے", cat: "gk" },
  { q: "روشنی کی رفتار تقریباً کتنی ہے؟", options: ["3 لاکھ کلومیٹر فی سیکنڈ", "1 لاکھ کلومیٹر فی سیکنڈ", "30 ہزار کلومیٹر فی سیکنڈ", "15 لاکھ کلومیٹر فی سیکنڈ"], answer: 0, explain: "خلا میں روشنی کی رفتار تقریباً 3 × 10^8 میٹر (3 لاکھ کلومیٹر) فی سیکنڈ ہے", cat: "gk" },
 { q: "اسلام میں سب سے پہلے اذان دینے والے کون تھے؟", options: ["حضرت ابوبکر صدیقؓ", "حضرت بلال بن رباحؓ", "حضرت عمر فاروقؓ", "حضرت زید بن حارثہؓ"], answer: 1, explain: "حضرت بلال بن رباحؓ (بلال حبشی) اسلام کے پہلے مؤذن تھے، جنہیں نبی کریم ﷺ نے ان کی خوبصورت آواز کی وجہ سے مقرر کیا۔", cat: "islamiat" },
  { q: "دنیا کا سب سے بڑا شہر کون سا ہے؟", options: ["ٹوکیو", "نیو یارک", "لندن", "کراچی"], answer: 0, explain: "ٹوکیو", cat: "gk" },
  { q: "دنیا کا سب سے خشک صحرا کون سا ہے؟", options: ["صحرائے صحارا", "صحرائے اٹاکاما", "صحرائے گوبی", "صحرائے تھر"], answer: 1, explain: "اٹاکاما", cat: "gk" },
  { q: "دنیا کا سب سے بڑا پھول کون سا ہے؟", options: ["رافلیزیا", "سورج مکھی", "گلاب", "کنول"], answer: 0, explain: "رافلیزیا", cat: "gk" },
 
 // ===== ریاضی (Math) — 15 =====
  { q: "5 + 7 = ?", options: ["10", "11", "12", "13"], answer: 2, explain: "5 + 7 = 12", cat: "math" },
  { q: "12 × 8 = ?", options: ["86", "96", "106", "116"], answer: 1, explain: "12 × 8 = 96", cat: "math" },
  { q: "144 ÷ 12 = ?", options: ["10", "11", "12", "13"], answer: 2, explain: "144 ÷ 12 = 12", cat: "math" },
  { q: "√144 = ?", options: ["10", "11", "12", "14"], answer: 2, explain: "√144 = 12", cat: "math" },
  { q: "2/3 of 90 = ?", options: ["30", "45", "60", "75"], answer: 2, explain: "90 × 2/3 = 60", cat: "math" },
  { q: "15% of 200 = ?", options: ["15", "20", "25", "30"], answer: 3, explain: "200 × 15/100 = 30", cat: "math" },
  { q: "مثلث کے زاویوں کا مجموعہ کتنا ہے؟", options: ["90°", "180°", "270°", "360°"], answer: 1, explain: "مثلث کے تینوں زاویوں کا مجموعہ 180° ہوتا ہے", cat: "math" },
  { q: "دائرے کا رقبہ (Area) کیا ہے؟", options: ["2πr", "πr²", "πd", "r²"], answer: 1, explain: "دائرے کا رقبہ = πr²", cat: "math" },
  { q: "4 اور 6 کا LCM کیا ہے؟", options: ["8", "10", "12", "24"], answer: 2, explain: "LCM of 4 and 6 = 12", cat: "math" },
  { q: "12 اور 18 کا HCF کیا ہے؟", options: ["2", "3", "6", "9"], answer: 2, explain: "HCF of 12 and 18 = 6", cat: "math" },
  { q: "5, 10, 15 کا اوسط کیا ہے؟", options: ["5", "10", "15", "30"], answer: 1, explain: "Average = (5+10+15)/3 = 10", cat: "math" },
  { q: "2⁵ = ?", options: ["10", "25", "32", "64"], answer: 2, explain: "2⁵ = 2×2×2×2×2 = 32", cat: "math" },
  { q: "5! = ?", options: ["25", "60", "120", "720"], answer: 2, explain: "5! = 5×4×3×2×1 = 120", cat: "math" },
  { q: "سادہ سود: P=1000، R=5%، T=2 سال → سود = ?", options: ["50", "100", "150", "200"], answer: 1, explain: "SI = P×R×T/100 = 1000×5×2/100 = 100", cat: "math" },
  { q: "x² - 9 = 0 کے حل کیا ہیں؟", options: ["±2", "±3", "±4", "±9"], answer: 1, explain: "x² = 9 → x = ±3", cat: "math" }
];

// ============================================================
// ⬇️ نیچے کا کوڈ نہ چھیڑیں — خود بخود کام کرے گا
// ============================================================

const STORAGE_KEY = 'quiz_questions_100';

const LABELS = ["A", "B", "C", "D"]; 
const BOOKMARK_KEY = 'quiz_bookmark';

// ===== ڈپلیکیٹ ہٹانے کا فنکشن =====
function removeDuplicates(arr) {
  const seen = new Set();
  return arr.filter(q => {
    if (!q || !q.q) return false;
    const key = q.q.trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ===== سوالات لوڈ کریں =====
function loadQuestions() {
  const abbrev = (typeof abbreviationQuestions !== 'undefined') ? abbreviationQuestions : [];
  
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return removeDuplicates([...parsed, ...abbrev]);
      }
    } catch (e) {}
  }
  return removeDuplicates([...masterQuestions, ...abbrev]);
}
// ===== Firebase سے سوالات لوڈ کریں =====
async function loadFirebaseQuestions() {
  try {
    const { db } = await import('./firebase-init.js');
    const { ref, onValue } = await import("https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js");

    const quizRef = ref(db, 'quiz_questions');
    onValue(quizRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const firebaseQuestions = Object.values(data).map(q => {
    return {
        q: q.question,
        options: q.options,
        answer: q.correctOption - 1,
        explain: q.explain || '',
        cat: q.cat || 'general'
    };
});
        console.log('Firebase سے سوالات:', firebaseQuestions.length);

        const merged = removeDuplicates([...allQuestions, ...firebaseQuestions]);
        allQuestions = merged;
		const catEl = document.getElementById('categorySelect');
		if (catEl) catEl.value = 'all';

		loadCategoryQuestions();
      }
    });
  } catch (err) {
    console.error('Firebase load error:', err);
  }
}
let allQuestions = loadQuestions();
let currentShuffledQ = null;
let questions = [];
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
  const catEl = document.getElementById('categorySelect');
  const shuffleEl = document.getElementById('shuffleSelect');
  const cat = catEl ? catEl.value : 'all';
  const shuffle = shuffleEl ? shuffleEl.value === 'yes' : false;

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
  hideBanner(); 

  if (totalCount) totalCount.textContent = questions.length;

  loadQuestion();
}

// ===== آپشنز کی ترتیب بدلنے کا فنکشن =====
function shuffleQuestion(q) {
  if (!q || !q.options) return q;

  const correctAnswer = q.options[q.answer];
  const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
  const newAnswerIndex = shuffledOptions.indexOf(correctAnswer);

  return {
    ...q,
    options: shuffledOptions,
    answer: newAnswerIndex
  };
}

function loadQuestion() {
  answered = false;

  if (questions.length === 0) {
    qNum.textContent = '';
    qText.textContent = '⚠یہاں آپ کے شامل کردہ سوالات آتے ہیں ! ابھی کوئی سوال نہیں!';
    optionsEl.innerHTML = '';
    feedback.className = 'feedback';
    nextBtn.disabled = true;
    nextBtn.textContent = 'کوئی سوال نہیں';
    progressFill.style.width = '0%';
    statQ.textContent = '0';
    return;
  }

  currentShuffledQ = shuffleQuestion(questions[currentQ]);
  const q = currentShuffledQ;
  qNum.textContent = `سوال ${currentQ + 1} / ${questions.length}`;
  qText.textContent = q.q;
  feedback.className = 'feedback';
  nextBtn.disabled = true;
  nextBtn.textContent = currentQ === questions.length - 1 ? 'نتیجہ دیکھیں 🎯' : 'اگلا سوال →';

  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.innerHTML = `<span class="opt-label">${LABELS[i]}</span><span class="opt-text">${opt}</span>`;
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
  hideBanner();                    // 👈 یہ لائن شامل کریں
  const q = currentShuffledQ;
  const allOptions = optionsEl.querySelectorAll('.option');
  allOptions.forEach(o => o.classList.add('disabled'));
  userAnswers.push({ qIndex: currentQ, selected: index, shuffledOptions: [...q.options], shuffledAnswer: q.answer });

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
  saveBookmark();                  // 👈 یہ لائن شامل کریں
}
// ===== اگلا =====
nextBtn.onclick = () => {
  hideBanner();
  currentQ++;
  if (currentQ < questions.length) loadQuestion();
  else showResult();
};
// ===== نتیجہ =====
function showResult() {
  clearBookmark();              // 👈 یہ لائن شامل کریں
  hideBanner();     
  quizArea.classList.add('hidden');
  resultScreen.classList.add('show');
  progressFill.style.width = '100%';
  document.getElementById('finalScore').textContent = correctCount;
  document.getElementById('totalLabel').textContent = `/ ${questions.length}`;

  if (questions.length === 0) return;

  const pct = (correctCount / questions.length) * 100;
  let msg = pct >= 90 ? '🏆 شاندار! آپ بہت اچھی تیاری کر چکے ہیں۔' :
            pct >= 70 ? '👍 اچھا! تھوڑی مزید مشق کریں۔' :
            pct >= 50 ? '📖 ٹھیک ہے، مشق جاری رکھیں۔' :
            '💪 ہمت نہ ہاریں! دوبارہ کوشش کریں۔';
  document.getElementById('resultMessage').textContent = msg;

  const reviewList = document.getElementById('reviewList');
  reviewList.innerHTML = '<h3 style="margin-bottom:15px;">📋 جائزہ:</h3>';
  userAnswers.forEach((ua, i) => {
    const q = { ...questions[ua.qIndex], options: ua.shuffledOptions, answer: ua.shuffledAnswer };
    const isCorrect = ua.selected === q.answer;
    const div = document.createElement('div');
    div.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
    div.innerHTML = `<strong>${i + 1}. ${q.q}</strong><br>آپ کا جواب: ${q.options[ua.selected]} ${isCorrect ? '✅' : '❌'}<br>${!isCorrect ? `صحیح: <strong>${q.options[q.answer]}</strong>` : ''}`;
    reviewList.appendChild(div);
  });
}

// ===== دوبارہ =====
function restartQuiz() {
  loadCategoryQuestions();
}
// ===== 📌 بک مارک (ریزیوم پوائنٹ) =====

function saveBookmark() {
  if (questions.length === 0) return;
  const nextPos = currentQ + (answered ? 1 : 0);
  if (nextPos >= questions.length) {
    localStorage.removeItem(BOOKMARK_KEY);
    return;
  }
  const state = {
    cat: document.getElementById('categorySelect').value,
    shuffle: document.getElementById('shuffleSelect').value,
    order: questions.map(q => q.q),
    currentQ: nextPos,
    correctCount,
    wrongCount,
    userAnswers,
    timestamp: Date.now()
  };
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify(state));
}

function clearBookmark() {
  localStorage.removeItem(BOOKMARK_KEY);
}

function getBookmark() {
  const saved = localStorage.getItem(BOOKMARK_KEY);
  if (!saved) return null;
  try { return JSON.parse(saved); } catch { return null; }
}

function hideBanner() {
  const b = document.getElementById('resumeBanner');
  if (b) b.classList.remove('show');
}

function showResumeBanner() {
  const state = getBookmark();
  if (!state) return;
  if (!state.currentQ || state.currentQ <= 0) return;
  const b = document.getElementById('resumeBanner');
  const t = document.getElementById('resumeText');
  if (!b || !t) return;
  const catNames = {abbr:'مخففات', computer:'کمپیوٹر', pakistan:'پاکستان', islamiat:'اسلامیات', gk:'جنرل نالج', math:'ریاضی', all:'تمام سوالات', general:'دیگر'};
  t.textContent = `📌 آپ نے پہلے سوال ${state.currentQ + 1} پر چھوڑا تھا (${catNames[state.cat] || state.cat})`;
  b.classList.add('show');
}

function resumeFromBookmark() {
  const state = getBookmark();
  if (!state) return;
  hideBanner();

  document.getElementById('categorySelect').value = state.cat;
  document.getElementById('shuffleSelect').value = state.shuffle;

  const pool = state.cat === 'all' ? allQuestions : allQuestions.filter(q => q.cat === state.cat);
  const byText = new Map(pool.map(q => [q.q, q]));
  questions = state.order.map(text => byText.get(text)).filter(Boolean);

  if (questions.length === 0) { clearBookmark(); return; }
  if (state.currentQ >= questions.length) { clearBookmark(); return; }

  currentQ = state.currentQ;
  correctCount = state.correctCount || 0;
  wrongCount = state.wrongCount || 0;
  userAnswers = state.userAnswers || [];
  statCorrect.textContent = correctCount;
  statWrong.textContent = wrongCount;

  if (totalCount) totalCount.textContent = questions.length;
  resultScreen.classList.remove('show');
  quizArea.classList.remove('hidden');

  loadQuestion();
}

function startFresh() {
  clearBookmark();
  hideBanner();
  loadCategoryQuestions();
}

// ===== پورا JS پیسٹ (محفوظ) =====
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
    let arrayText = null;

    // ===== مرحلہ 1: array کا متن نکالیں =====
    if (input.startsWith('[')) {
      arrayText = input;
    } else {
      const match = input.match(
        /(?:const|let|var)\s+(?:questions|defaultQuestions|masterQuestions|allQuestions)\s*=\s*(\[[\s\S]*?\])\s*;?/
      );
      if (match) {
        arrayText = match[1];
      }
    }

    if (!arrayText) {
      msg.textContent = '❌ کوئی درست array نہیں ملا۔';
      msg.className = 'form-message show error';
      return;
    }

    // ===== مرحلہ 2: صرف JSON.parse (محفوظ، کوئی کوڈ نہیں چلے گا) =====
    arr = JSON.parse(arrayText);

    // ===== مرحلہ 3: array کی جانچ =====
    if (!Array.isArray(arr) || arr.length === 0) {
      msg.textContent = '❌ کوئی درست array نہیں ملا۔';
      msg.className = 'form-message show error';
      return;
    }

    // ===== مرحلہ 4: ہر سوال کی جانچ اور ڈیفالٹ cat =====
    for (let i = 0; i < arr.length; i++) {
      const q = arr[i];
      if (!q || !q.q || !Array.isArray(q.options) || q.options.length < 2 || typeof q.answer !== 'number') {
        msg.textContent = `❌ سوال ${i + 1} میں خرابی (q, options, answer ضروری)`;
        msg.className = 'form-message show error';
        return;
      }
      if (!q.cat) q.cat = 'general';
    }

       // ===== مرحلہ 5: ڈپلیکیٹ ہٹائیں =====
    arr = removeDuplicates(arr);

    // ===== مرحلہ 6: پرانے سوالات میں شامل کریں (بدلنے کے بجائے) =====
    const merged = removeDuplicates([...allQuestions, ...arr]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    allQuestions = merged;

    msg.textContent = `✅ ${arr.length} سوالات شامل ہو گئے! کل سوالات: ${merged.length}`;
    msg.className = 'form-message show success';
    document.getElementById('jsPasteBox').value = '';

  } catch (err) {
    msg.textContent = '❌ صرف درست JSON پیسٹ کریں: ' + err.message;
    msg.className = 'form-message show error';
  }
}

function resetToDefault() {
  localStorage.removeItem(STORAGE_KEY);
  const abbrev = (typeof abbreviationQuestions !== 'undefined') ? abbreviationQuestions : [];
  allQuestions = removeDuplicates([...masterQuestions, ...abbrev]);
  loadCategoryQuestions();
  const msg = document.getElementById('pasteMsg');
  msg.textContent = `🔄 ڈیفالٹ سوالات بحال ہو گئے (کل: ${allQuestions.length})`;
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

// ===== واپسی کا فنکشن =====
function closeQuestionForm() {
  const area = document.getElementById('addQuestionArea');
  area.classList.remove('show');
  window.scrollTo({ top: 1, behavior: 'smooth' });
}

// ===== شروع میں ڈراپ ڈاؤن کو لوڈ کرنے کا فنکشن =====
window.onload = function() {
  const catEl = document.getElementById('categorySelect');
  const shuffleEl = document.getElementById('shuffleSelect');
  if (catEl) catEl.addEventListener('change', loadCategoryQuestions);
  if (shuffleEl) shuffleEl.addEventListener('change', loadCategoryQuestions);
  loadCategoryQuestions();
  showResumeBanner();           // 👈 یہ نئی لائن
  loadFirebaseQuestions();
};
