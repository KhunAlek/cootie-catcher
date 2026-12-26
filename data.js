// Presets are themes, not a dated holiday calendar. Teachers choose what fits their school.
window.CATCHER_DATA = (() => {
  const icon = (en, th, svg) => ({en, th, svg});
  const icons = {
    star:icon('star','ดาว','<path d="M20 3 25 14 37 15 28 23 31 35 20 29 9 35 12 23 3 15 15 14Z"/>'),
    spark:icon('spark','ประกายไฟ','<path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32"/><circle cx="20" cy="20" r="5"/>'),
    sun:icon('sun','ดวงอาทิตย์','<circle cx="20" cy="20" r="10"/><path d="M20 2v6m0 24v6M2 20h6m24 0h6M7 7l4 4m18 18 4 4M33 7l-4 4M11 29l-4 4"/>'),
    moon:icon('moon','ดวงจันทร์','<path d="M29 5A16 16 0 1 0 35 29 14 14 0 0 1 29 5Z"/><circle cx="11" cy="10" r="1"/><circle cx="36" cy="11" r="1"/>'),
    heart:icon('heart','หัวใจ','<path d="M20 35 5 20C-1 12 10 3 20 13 30 3 41 12 35 20Z"/>'),
    flower:icon('flower','ดอกไม้','<circle cx="20" cy="20" r="5"/><circle cx="20" cy="8" r="7"/><circle cx="32" cy="20" r="7"/><circle cx="20" cy="32" r="7"/><circle cx="8" cy="20" r="7"/>'),
    leaf:icon('leaf','ใบไม้','<path d="M5 32C4 14 18 4 36 5c1 18-9 32-27 31M9 35C18 22 23 18 35 7"/>'),
    tree:icon('tree','ต้นไม้','<path d="M20 37V25M8 27h24l-7-9h5L20 4 10 18h5Z"/>'),
    gift:icon('gift','ของขวัญ','<rect x="5" y="16" width="30" height="20" rx="2"/><path d="M3 15h34M20 15v21M20 15C8 15 7 6 13 6c4 0 7 5 7 9Zm0 0c12 0 13-9 7-9-4 0-7 5-7 9Z"/>'),
    bell:icon('bell','ระฆัง','<path d="M9 29h22l-4-5V15a7 7 0 0 0-14 0v9ZM17 34a3 3 0 0 0 6 0"/>'),
    candle:icon('candle','เทียน','<path d="M14 20h12v17H14ZM20 18c-6-5-2-10 1-14 4 5 5 10-1 14Z"/>'),
    lantern:icon('lantern','โคมไฟ','<path d="M13 10h14l5 6-3 15H11L8 16ZM15 10V6h10v4M13 16h14M20 16v15M15 35h10"/>'),
    flame:icon('flame','เปลวไฟ','<path d="M20 37C9 34 6 27 10 19c1 6 5 7 5 7-1-9 6-13 7-22 10 10 11 17 8 24-2 5-5 8-10 9Z"/>'),
    water:icon('water drop','หยดน้ำ','<path d="M20 3C16 11 7 20 7 27a13 13 0 0 0 26 0C33 20 24 11 20 3Z"/><path d="M12 27c0 5 3 8 8 8"/>'),
    wave:icon('wave','คลื่น','<path d="M2 16c5 0 5 6 10 6s5-6 10-6 5 6 10 6 5-6 6-6M2 27c5 0 5 6 10 6s5-6 10-6 5 6 10 6 5-6 6-6"/>'),
    boat:icon('boat','เรือ','<path d="M4 24h32l-5 10H9ZM20 5v19M20 7l12 14H20ZM20 9 9 21h11Z"/>'),
    lotus:icon('lotus','ดอกบัว','<path d="M20 32C11 28 9 20 20 7c11 13 9 21 0 25ZM20 32C7 32 3 25 4 16c8 1 13 6 16 16Zm0 0c13 0 17-7 16-16-8 1-13 6-16 16ZM5 35h30"/>'),
    book:icon('book','หนังสือ','<path d="M20 9C14 5 8 5 3 8v24c5-3 11-3 17 1 6-4 12-4 17-1V8c-5-3-11-3-17 1Zm0 0v24"/>'),
    pencil:icon('pencil','ดินสอ','<path d="M8 31 29 6l6 6-21 25-9 2ZM26 9l6 6M8 31l6 6"/>'),
    flag:icon('flag','ธง','<path d="M8 37V5m0 2c9-6 15 6 25 0v17c-10 6-16-6-25 0"/>'),
    ribbon:icon('ribbon','ริบบิ้น','<circle cx="20" cy="12" r="9"/><path d="m14 19-4 18 10-6 10 6-4-18"/>'),
    globe:icon('globe','ลูกโลก','<circle cx="20" cy="20" r="17"/><path d="M3 20h34M20 3c-10 9-10 25 0 34M20 3c10 9 10 25 0 34M6 11h28M6 29h28"/>'),
    hand:icon('hand','มือ','<path d="M12 36 5 27c-3-4 2-7 5-4l3 3V9c0-4 5-4 5 0v12-15c0-4 5-4 5 0v15-12c0-4 5-4 5 0v12-7c0-4 5-4 5 0v13c0 5-2 8-5 9Z"/>'),
    snow:icon('snowflake','เกล็ดหิมะ','<path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33M16 7l4 4 4-4M16 33l4-4 4 4"/>'),
    pumpkin:icon('pumpkin','ฟักทอง','<path d="M20 11V5l6-3M20 11C5 5 2 17 5 27c2 8 8 10 15 8 7 2 13 0 15-8 3-10 0-22-15-16Zm0 0c-8 0-10 24 0 24 10 0 8-24 0-24Z"/>'),
    drum:icon('drum','กลอง','<ellipse cx="20" cy="13" rx="14" ry="5"/><path d="M6 13v17c0 7 28 7 28 0V13M7 28l26-11M7 17l26 11"/>'),
    kite:icon('kite','ว่าว','<path d="M20 3 36 20 20 37 4 20ZM20 3v34M4 20h32"/>'),
    crown:icon('crown','มงกุฎ','<path d="M5 31 3 10l10 9 7-15 7 15 10-9-2 21ZM7 35h26"/>'),
    cake:icon('cake','เค้ก','<path d="M5 22h30v14H5ZM8 17h24v5H8ZM13 11v6m7-9v9m7-6v6M13 9c-2-3 2-4 0-6m7 3c-2-3 2-4 0-6m7 9c-2-3 2-4 0-6"/>'),
    dove:icon('dove','นก','<path d="M5 28c4-2 7-2 10 0 3-11 10-18 20-19-2 8-7 12-13 15 4 2 7 5 9 10-8-4-16-5-26-6Zm18-10 8 1"/>'),
    balloon:icon('balloon','ลูกโป่ง','<path d="M20 27c-8 0-13-6-13-13S12 2 20 2s13 5 13 12-5 13-13 13Zm-3 2h6l-3 4Zm3 4c5 3-4 5 1 7"/>'),
    poppy:icon('poppy','ดอกป๊อปปี้','<circle cx="20" cy="20" r="4"/><path d="M18 16C9 3 1 14 8 20c-7 6 1 17 10 4m4-8C31 3 39 14 32 20c7 6-1 17-10 4M20 24v13"/>')
  };
  // country codes: us, uk, th. Shared festivals appear in all three filters.
  const rows = [
    ['new-year','New Year','ปีใหม่','us uk th','spark star gift balloon'],
    ['lunar-new-year','Lunar New Year','ตรุษจีน','us uk th','lantern drum flower spark'],
    ['valentines','Valentine’s Day','วันวาเลนไทน์','us uk th','heart flower gift ribbon'],
    ['eid-fitr','Eid al-Fitr','อีดิลฟิตรี','us uk th','moon lantern star gift'],
    ['eid-adha','Eid al-Adha','อีดิลอัฎฮา','us uk th','moon star lantern heart'],
    ['easter','Easter','อีสเตอร์','us uk th','flower sun ribbon gift'],
    ['earth-day','Earth Day','วันคุ้มครองโลก','us uk th','globe leaf tree water'],
    ['vesak','Vesak / Visakha Bucha','วิสาขบูชา','us uk th','lotus candle moon flower'],
    ['diwali','Diwali','ดิวาลี','us uk th','candle lantern spark flower'],
    ['hanukkah','Hanukkah','ฮานุกกะห์','us uk th','candle star gift spark'],
    ['halloween','Halloween','ฮาโลวีน','us uk th','pumpkin moon star spark'],
    ['christmas','Christmas','คริสต์มาส','us uk th','tree gift bell star'],
    ['end-term','End of term','ปิดภาคเรียน','us uk th','book pencil ribbon balloon'],
    ['school-fair','School fair','งานโรงเรียน','us uk th','balloon cake star ribbon'],
    ['mlk','Martin Luther King Jr. Day','วันมาร์ติน ลูเธอร์ คิง จูเนียร์','us','dove heart book star','calm'],
    ['presidents','Presidents’ Day','วันประธานาธิบดี','us','flag book star ribbon'],
    ['memorial','Memorial Day','วันรำลึกทหาร','us','flag poppy dove ribbon','calm'],
    ['juneteenth','Juneteenth','จูนทีนธ์','us','flag spark ribbon star'],
    ['us-independence','Independence Day (US)','วันชาติสหรัฐฯ','us','flag star spark balloon'],
    ['us-labor','Labor Day (US)','วันแรงงานสหรัฐฯ','us','hand ribbon star book'],
    ['indigenous','Indigenous Peoples’ Day','วันชนพื้นเมือง','us','leaf sun globe hand','calm'],
    ['veterans','Veterans Day','วันทหารผ่านศึก','us','flag poppy dove star','calm'],
    ['thanksgiving','Thanksgiving','วันขอบคุณพระเจ้า','us','leaf heart gift flower'],
    ['kwanzaa','Kwanzaa','ควานซา','us','candle gift drum star'],
    ['burns','Burns Night','คืนเบิร์นส์','uk','book candle star flower'],
    ['pancake','Pancake Day','วันแพนเค้ก','uk','cake sun spark ribbon'],
    ['st-david','St David’s Day','วันเซนต์เดวิด','uk','flower flag ribbon sun'],
    ['st-patrick','St Patrick’s Day','วันเซนต์แพทริก','uk','leaf flag ribbon star'],
    ['st-george','St George’s Day','วันเซนต์จอร์จ','uk','flag ribbon star book'],
    ['may-day','May Day','วันเมย์เดย์','uk','flower sun ribbon leaf'],
    ['bonfire','Bonfire Night','คืนกองไฟ','uk','flame spark star moon'],
    ['remembrance','Remembrance Day','วันรำลึก','uk','poppy dove candle ribbon','calm'],
    ['boxing','Boxing Day','บ็อกซิงเดย์','uk','gift bell star ribbon'],
    ['childrens-th','Children’s Day (Thailand)','วันเด็กแห่งชาติ','th','balloon kite star gift'],
    ['teachers-th','Teachers’ Day (Thailand)','วันครู','th','book flower hand star','calm'],
    ['makha','Makha Bucha','มาฆบูชา','th','lotus candle moon flower','calm'],
    ['chakri','Chakri Day','วันจักรี','th','flag ribbon book flower','calm'],
    ['songkran','Songkran','สงกรานต์','th','water flower sun wave'],
    ['asalha','Asalha Bucha','อาสาฬหบูชา','th','lotus candle moon star','calm'],
    ['buddhist-lent','Buddhist Lent','วันเข้าพรรษา','th','candle lotus moon flower','calm'],
    ['mothers-th','Mother’s Day (Thailand)','วันแม่แห่งชาติ','th','heart flower gift ribbon'],
    ['fathers-th','Father’s Day (Thailand)','วันพ่อแห่งชาติ','th','heart gift hand ribbon'],
    ['loy-krathong','Loy Krathong','ลอยกระทง','th','lotus wave candle moon'],
    ['th-national','National Day (Thailand)','วันชาติไทย','th','flag flower ribbon star']
  ];
  const themes = rows.map(([id,en,th,countries,symbols,mood])=>({id,en,th,countries:countries.split(' '),icons:symbols.split(' '),mood:mood||'play'}));
  themes.push({id:'custom',en:'My own occasion',th:'โอกาสอื่น ๆ',countries:['us','uk','th'],icons:['star','balloon','flower','gift'],mood:'play'});
  const ui = {
    en:{title:'Class Cootie Catchers',subtitle:'Holiday and festival activities, ready to fold',language:'Language',occasion:'Choose an occasion',country:'Country',theme:'Holiday or festival',customEvent:'Your occasion',occasionNote:'Choose a classroom theme; dates and local observance vary.',people:'Add your class',studentNames:'Student names',namesHint:'Paste names separated by lines, commas, or tabs.',adultCount:'Adults who can join',makePrint:'Make and print',paper:'Paper',generateClass:'Generate class set',generateAgain:'Regenerate selected',newRound:'New round',printCurrent:'Print selected',printClass:'Print class',printHint:'Print at 100% / Actual Size, with browser headers and footers off.',preview:'Preview',selectedStudent:'Selected student',empty:'Add names and generate a class set to see the printable page.',editChallenges:'Edit challenges',editHint:'Edits update the preview. Keep challenges short enough to fit.',privacy:'Names and edits stay in this browser. No account needed.',clearData:'Clear saved data',adultName:'Adult',all:'All three',us:'United States',uk:'United Kingdom',th:'Thailand',namesPlaceholder:'One name per line, or paste a list',customPlaceholder:'e.g. School fair',noNames:'Add at least one student name.',tooMany:'Use up to 60 student names.',nameTooLong:'Use first names or names of 32 characters or fewer.',adultMissing:'Enter a name for every adult.',adultTooMany:'Choose no more adults than students.',adultTooLong:'Use shorter adult names so they fit on the page.',customMissing:'Enter a name for your occasion.',ready:'Class set ready.',updated:'Selected page regenerated.',round:'New round ready.',cleared:'Saved names and catchers cleared.',confirmClear:'Clear saved names, catchers and history?',noFit:'Some text is too long for the printed space.',none:'None',howToTitle:'After printing: make and play',howToMake:'Make each catcher',howToMake1:'Print one catcher for each student. Let them color the four corner pictures, then cut out the square along the solid outer line.',howToMake2:'Place the printed side down. Fold along both diagonals and unfold. Fold all four corners to the center. Turn it over, fold the corners to the center again, then fold in half. Slide thumbs and forefingers into the four pockets.',howToPlay:'Play in pairs',howToPlay1:'One student holds the catcher; the other picks a picture. Open and close the catcher four times.',howToPlay2:'The partner picks a visible number. Open and close the catcher that many times.',howToPlay3:'The partner picks one final number. Lift its flap, read the challenge, and do it. Swap roles and play again. Invite anyone named in a challenge to join if they want to.'},
    th:{title:'คูตี้แคตเชอร์สำหรับชั้นเรียน',subtitle:'กิจกรรมวันสำคัญและเทศกาล พร้อมพับเล่น',language:'ภาษา',occasion:'เลือกโอกาส',country:'ประเทศ',theme:'วันสำคัญหรือเทศกาล',customEvent:'ชื่อโอกาส',occasionNote:'เลือกธีมที่เหมาะกับชั้นเรียน วันที่และรูปแบบการจัดงานอาจต่างกัน',people:'ใส่รายชื่อในชั้นเรียน',studentNames:'ชื่อนักเรียน',namesHint:'วางรายชื่อแยกด้วยบรรทัด จุลภาค หรือแท็บ',adultCount:'จำนวนผู้ใหญ่ที่ร่วมเล่น',makePrint:'สร้างและพิมพ์',paper:'ขนาดกระดาษ',generateClass:'สร้างทั้งชั้นเรียน',generateAgain:'สร้างใหม่ให้คนที่เลือก',newRound:'เริ่มรอบใหม่',printCurrent:'พิมพ์คนที่เลือก',printClass:'พิมพ์ทั้งชั้นเรียน',printHint:'พิมพ์ที่ 100% / ขนาดจริง และปิดหัวกระดาษกับท้ายกระดาษ',preview:'ตัวอย่างก่อนพิมพ์',selectedStudent:'นักเรียนที่เลือก',empty:'ใส่รายชื่อแล้วสร้างชุดกิจกรรมเพื่อดูหน้าพิมพ์',editChallenges:'แก้ไขกิจกรรม',editHint:'ข้อความที่แก้จะปรากฏในตัวอย่าง ควรใช้คำสั้น ๆ',privacy:'รายชื่อและข้อความเก็บไว้ในเบราว์เซอร์นี้ ไม่ต้องมีบัญชี',clearData:'ลบข้อมูลที่บันทึก',adultName:'ผู้ใหญ่',all:'ทั้งสามประเทศ',us:'สหรัฐอเมริกา',uk:'สหราชอาณาจักร',th:'ประเทศไทย',namesPlaceholder:'หนึ่งชื่อต่อบรรทัด หรือวางรายชื่อ',customPlaceholder:'เช่น งานโรงเรียน',noNames:'กรุณาใส่ชื่อนักเรียนอย่างน้อยหนึ่งคน',tooMany:'ใส่ชื่อนักเรียนได้ไม่เกิน 60 คน',nameTooLong:'กรุณาใช้ชื่อที่ยาวไม่เกิน 32 ตัวอักษร',adultMissing:'กรุณาใส่ชื่อผู้ใหญ่ให้ครบ',adultTooMany:'จำนวนผู้ใหญ่ต้องไม่เกินจำนวนนักเรียน',adultTooLong:'กรุณาใช้ชื่อผู้ใหญ่ที่สั้นลงเพื่อให้พิมพ์ได้',customMissing:'กรุณาใส่ชื่อโอกาส',ready:'สร้างกิจกรรมทั้งชั้นเรียนแล้ว',updated:'สร้างหน้าใหม่ให้คนที่เลือกแล้ว',round:'เริ่มรอบใหม่แล้ว',cleared:'ลบรายชื่อและกิจกรรมที่บันทึกแล้ว',confirmClear:'ลบรายชื่อ กิจกรรม และประวัติที่บันทึกไว้?',noFit:'บางข้อความยาวเกินพื้นที่พิมพ์',none:'ไม่มี',howToTitle:'หลังพิมพ์: พับและเล่น',howToMake:'เตรียมกระดาษพับ',howToMake1:'พิมพ์ให้นักเรียนคนละหนึ่งแผ่น ให้ระบายสีรูปทั้งสี่มุม แล้วตัดตามเส้นทึบรอบสี่เหลี่ยม',howToMake2:'คว่ำด้านที่พิมพ์ลง พับตามแนวทแยงทั้งสองแล้วคลี่ออก พับมุมทั้งสี่เข้าจุดกึ่งกลาง พลิกกลับแล้วพับมุมทั้งสี่เข้ากลางอีกครั้ง พับครึ่ง แล้วสอดนิ้วโป้งกับนิ้วชี้เข้าใต้ช่องทั้งสี่',howToPlay:'เล่นเป็นคู่',howToPlay1:'คนหนึ่งถือกระดาษพับ อีกคนเลือกรูปหนึ่งรูป ผู้ถือเปิด–ปิดกระดาษพับ 4 ครั้ง',howToPlay2:'ให้เพื่อนเลือกตัวเลขที่มองเห็น แล้วเปิด–ปิดตามจำนวนนั้น',howToPlay3:'ให้เพื่อนเลือกตัวเลขอีกครั้ง เปิดแผ่นพับใต้ตัวเลขนั้น อ่านและทำกิจกรรม แล้วสลับหน้าที่กัน หากกิจกรรมระบุชื่อคนอื่น ให้ชวนเขาร่วมเล่นถ้าเขาอยากร่วม'}
  };
  const generic = [
    ['stretch','Stretch up like a tree','ยืดตัวเหมือนต้นไม้'],['freeze','Freeze in a funny pose','หยุดนิ่งในท่าตลก'],['tiptoe','Tiptoe five steps','เขย่งเดินห้าก้าว'],['robot','Walk like a robot','เดินเหมือนหุ่นยนต์'],['mirror','Copy a friend’s pose','ทำท่าตามเพื่อน'],['wave','Wave to the class','โบกมือให้เพื่อนทั้งห้อง'],['bow','Bow to the class','โค้งคำนับให้ทั้งห้อง'],['spin','Turn around once','หมุนตัวหนึ่งรอบ'],['hop','Hop three times','กระโดดสามครั้ง'],['balance','Balance on one foot','ยืนขาเดียว'],['tiny','Take five tiny steps','ก้าวสั้น ๆ ห้าก้าว'],['giant','Take three giant steps','ก้าวยาว ๆ สามก้าว'],['dance','Dance for five seconds','เต้นห้าวินาที'],['airdrum','Play invisible drums','ตีกลองในจินตนาการ'],['airpiano','Play invisible piano','เล่นเปียโนในจินตนาการ'],['airguitar','Play invisible guitar','เล่นกีตาร์ในจินตนาการ'],['statue','Become a statue','ทำตัวเป็นรูปปั้น'],['butterfly','Flutter like a butterfly','กระพือปีกเหมือนผีเสื้อ'],['penguin','Walk like a penguin','เดินเหมือนเพนกวิน'],['owl','Turn like an owl','หันหน้าเหมือนนกฮูก'],['telescope','Look through an imaginary telescope','ส่องกล้องในจินตนาการ'],['camera','Take an invisible photo','ถ่ายรูปในจินตนาการ'],['umbrella','Open an imaginary umbrella','กางร่มในจินตนาการ'],['soup','Stir imaginary soup','คนซุปในจินตนาการ'],['kite','Fly an imaginary kite','ชักว่าวในจินตนาการ'],['boat','Row an imaginary boat','พายเรือในจินตนาการ'],['balloon','Pop an imaginary balloon','เจาะลูกโป่งในจินตนาการ'],['book','Balance a book briefly','ทรงตัวหนังสือสักครู่'],['pencil','Spin a pencil once','หมุนดินสอหนึ่งครั้ง'],['star','Make a star pose','ทำท่ารูปดาว'],['smile','Give someone a smile','ส่งยิ้มให้เพื่อน'],['thumb','Give a thumbs-up','ชูนิ้วโป้งให้เพื่อน'],['march','March in place','เดินย่ำเท้าอยู่กับที่'],['wiggle','Wiggle your fingers','ขยับนิ้วมือไปมา'],['shoulder','Roll your shoulders','หมุนไหล่เบา ๆ'],['clap','Clap a short rhythm','ปรบมือเป็นจังหวะสั้น ๆ'],['snap','Snap a rhythm','ดีดนิ้วเป็นจังหวะ'],['hum','Hum a short tune','ฮัมเพลงสั้น ๆ'],['sillyface','Make a silly face','ทำหน้าตลก'],['slow','Walk in slow motion','เดินแบบภาพช้า'],['invisible','Push an invisible wall','ดันกำแพงในจินตนาการ'],['jelly','Wobble like jelly','ขยับเหมือนเยลลี่'],['giant','Stretch like a giant','ยืดตัวเหมือนยักษ์'],['snail','Move like a snail','เคลื่อนที่เหมือนหอยทาก'],['rocket','Count down from five','นับถอยหลังจากห้า'],['cheer','Do a quiet cheer','เชียร์เบา ๆ'],['highfive','Air-high-five a friend','ไฮไฟฟ์กลางอากาศกับเพื่อน'],['handheart','Make a hand heart','ทำมือเป็นรูปหัวใจ'],['smile2','Smile at three friends','ยิ้มให้เพื่อนสามคน']
  ].map(([id,en,th])=>({id:'g-'+id,en,th,family:id,type:'generic'}));
  const calm = [
    ['breathe','Take one slow breath','หายใจเข้าช้า ๆ หนึ่งครั้ง'],['kind','Think of one kind act','นึกถึงความดีหนึ่งอย่าง'],['thank','Thank a classmate','ขอบคุณเพื่อนหนึ่งคน'],['listen','Listen quietly for five seconds','ฟังอย่างเงียบ ๆ ห้าวินาที'],['peace','Make a peace sign','ชูสองนิ้วสื่อถึงสันติภาพ'],['heart','Make a hand heart','ทำมือเป็นรูปหัวใจ'],['reflect','Pause and look around','หยุดพักแล้วมองรอบตัว'],['help','Offer someone help','เสนอความช่วยเหลือให้เพื่อน'],['note','Write one kind word','เขียนคำดี ๆ หนึ่งคำ'],['wave','Wave gently to a friend','โบกมือเบา ๆ ให้เพื่อน'],['smile','Smile at a friend','ยิ้มให้เพื่อน'],['stand','Stand tall for a moment','ยืนตัวตรงสักครู่'],['point','Point to something hopeful','ชี้สิ่งที่ให้ความหวัง'],['draw','Draw a tiny heart','วาดรูปหัวใจเล็ก ๆ'],['share','Share one good wish','บอกคำอวยพรหนึ่งอย่าง'],['bow','Bow to a friend','โค้งคำนับให้เพื่อน'],['thumb','Give a quiet thumbs-up','ชูนิ้วโป้งเบา ๆ'],['hands','Place hands over heart','วางมือบนหัวใจ']
  ].map(([id,en,th])=>({id:'c-'+id,en,th,family:'calm-'+id,type:'generic'}));
  return {icons,themes,ui,generic,calm};
})();
