const T={
name:['Birth of the Electron','تولد الکترون','Geburt des Elektrons','電子の誕生'],
start:['Start from','شروع از','Startzustand','初期状態'],
grid:['Grid','شبکه','Gitter','格子'],
gridNote:['81² is the paper’s grid. Coarser grids run faster and are less exact.','81² شبکهٔ خود مقاله است. شبکه‌های درشت‌تر سریع‌ترند و دقت کمتری دارند.','81² ist das Gitter der Arbeit. Gröbere Gitter rechnen schneller, aber weniger genau.','81² は論文と同じ格子です。粗い格子は速い代わりに精度が下がります。'],
g1:['Free law','قانون آزاد','Freies Gesetz','自由な法則'],g2:['Moving cloud','ابر متحرک','Bewegte Wolke','動く雲'],g3:['Ring acts back','اثر برگشتی حلقه','Rückwirkung des Rings','環の反作用'],g4:['Pulse to a second cloud','پالس به ابر دوم','Puls zur zweiten Wolke','第二の雲へのパルス'],
s1:['Two separate peaks','دو قلهٔ جدا','Zwei getrennte Gipfel','離れた二つの山'],s2:['Algebraic tail, no Gaussian','دم جبری، بدون گاوسی','Algebraischer Ausläufer, ohne Gauß','代数的な裾、ガウスなし'],s3:['Ellipse with twisted spin','بیضی با اسپین پیچیده','Ellipse mit verdrehtem Spin','スピンがねじれた楕円'],s4:['Near equilibrium','نزدیک به تعادل','Nahe am Gleichgewicht','平衡の近く'],s5:['Gaussian, radial kick','گاوسی با ضربهٔ شعاعی','Gauß mit radialem Stoß','動径方向に押したガウス'],s6:['Random cloud','ابر تصادفی','Zufällige Wolke','ランダムな雲'],s7:['Quiet vortex','گرداب خاموش','Stiller Wirbel','静かな渦'],
s8:['Wave fixed to the plane','موج ثابت در صفحه','Welle fest in der Ebene','平面に固定された波'],s9:['Wave carried along','موج همراه ابر','Mitgeführte Welle','雲とともに動く波'],
s10:['Start I','شروع I','Start I','初期条件 I'],s11:['Start II','شروع II','Start II','初期条件 II'],s12:['Start III, no inner pair','شروع III، بدون جفت درونی','Start III, ohne inneres Paar','初期条件 III、内部対なし'],
s13:['First cloud is born','تولد ابر اول','Erste Wolke entsteht','第一の雲が生まれる'],s14:['Weak pulse, parallel spins','پالس ضعیف، اسپین هم‌جهت','Schwacher Puls, parallele Spins','弱いパルス、平行スピン'],s15:['Weak pulse, opposite spins','پالس ضعیف، اسپین مخالف','Schwacher Puls, entgegengesetzte Spins','弱いパルス、反平行スピン'],
h0:['Two peaks, not yet an electron','دو قله، هنوز الکترون نیست','Zwei Gipfel, noch kein Elektron','二つの山、まだ電子ではない'],h1:['The cloud radiates and pulls together','ابر می‌تابد و جمع می‌شود','Die Wolke strahlt und zieht sich zusammen','雲は放射しながらまとまる'],h2:['The ring has closed','حلقه بسته شد','Der Ring hat sich geschlossen','環が閉じた'],h3:['Formed: at rest, its clock turning','شکل گرفت: ساکن، با ساعتی در چرخش','Entstanden: in Ruhe, die Uhr läuft','完成：静止し、時計だけが回る'],
c0:['Two peaks','دو قله','Zwei Gipfel','二つの山'],c1:['Radiating','تابش','Strahlung','放射'],c2:['Ring closed','حلقه بسته','Ring geschlossen','環が閉じる'],c3:['Settled','آرام','Zur Ruhe','静止'],
cloud:['Cloud','ابر','Wolke','雲'],ring:['Current ring','حلقهٔ جریان','Stromring','電流の環'],wave:['Outgoing wave','موج خروجی','Auslaufende Welle','出ていく波'],
cloudN:['Height is density |f|². The line marks radius R.','ارتفاع، چگالی |f|² است. خط، شعاع R را نشان می‌دهد.','Höhe: Dichte |f|². Die Linie markiert den Radius R.','高さは密度 |f|²。線は半径 R。'],ringN:['The same cloud in space, all point pairs on the disk.','همان ابر در فضا، همهٔ جفت‌نقطه‌ها روی دیسک.','Dieselbe Wolke im Raum, alle Punktpaare auf der Scheibe.','同じ雲を空間で見た図。全ての点対を円板に投影。'],waveN:['From λ=0 at the cloud to λ=8. Orange is up, blue is down.','از λ=0 کنار ابر تا λ=8. نارنجی بالا، آبی پایین.','Von λ=0 an der Wolke bis λ=8. Orange: aufwärts, Blau: abwärts.','雲の側 λ=0 から λ=8 まで。橙は上向き、青は下向き。'],
phase:['Phase','فاز','Phase','位相'],spin:['Spin','اسپین','Spin','スピン'],rad:['Radiation','تابش','Strahlung','放射'],cur:['Current','جریان','Strom','電流'],mag:['Magnetization','مغناطش','Magnetisierung','磁化'],
turns:['turns','دور','Umläufe','回転'],big:['Show large','بزرگ نشان بده','Groß zeigen','大きく表示'],play:['Play','پخش','Abspielen','再生'],pause:['Pause','توقف','Pause','一時停止'],kick:['Kick the cloud','ضربه به ابر','Wolke anstoßen','雲を突く'],speed:['Speed','سرعت','Tempo','速度'],theme:['Light or dark','روشن یا تیره','Hell oder dunkel','明るい／暗い'],langL:['Language','زبان','Sprache','言語'],points:['Points','نقطه‌ها','Punkte','点'],
rTitle:['What we read from this cloud','آنچه از این ابر می‌خوانیم','Was wir an dieser Wolke ablesen','この雲から読み取る値'],rNote:['Strong digits agree with the measured value.','رقم‌های پررنگ با مقدار اندازه‌گیری‌شده یکی‌اند.','Kräftige Ziffern stimmen mit dem Messwert überein.','濃い数字は実測値と一致する桁です。'],
meas:['Measured','اندازه‌گیری‌شده','Gemessen','実測値'],inv:['Inverse fine-structure constant α⁻¹','وارون ثابت ساختار ریز α⁻¹','Kehrwert der Feinstrukturkonstante α⁻¹','微細構造定数の逆数 α⁻¹'],ae:['Magnetic anomaly aₑ','ناهنجاری مغناطیسی aₑ','Magnetische Anomalie aₑ','磁気モーメント異常 aₑ'],mass:['Mass, eV','جرم، eV','Masse, eV','質量 (eV)'],need:['needs the clock first','اول ساعت لازم است','braucht zuerst die Uhr','まず時計が必要'],
E:['Energy E','انرژی E','Energie E','エネルギー E'],R:['Radius R','شعاع R','Radius R','半径 R'],W:['Clock ω̂','ساعت ω̂','Uhr ω̂','時計 ω̂'],A:['Spin |a|','اسپین |a|','Spin |a|','スピン |a|'],M:['Disk moment ⟨|Z|²⟩','گشتاور دیسک ⟨|Z|²⟩','Scheibenmoment ⟨|Z|²⟩','円板モーメント ⟨|Z|²⟩'],
k1:['Energy leaves as a wave','انرژی به شکل موج بیرون می‌رود','Energie geht als Welle fort','エネルギーは波として出ていく'],k2:['Radiation dies out','تابش خاموش می‌شود','Die Strahlung klingt ab','放射は消えていく'],k3:['α⁻¹ closes in on the measured value','α⁻¹ به مقدار اندازه‌گیری نزدیک می‌شود','α⁻¹ nähert sich dem Messwert','α⁻¹ が実測値に近づく'],
l1:['cloud','ابر','Wolke','雲'],l2:['cloud + wave','ابر + موج','Wolke + Welle','雲＋波'],l3:['power','توان','Leistung','放射パワー'],l4:['distance from pure rotation','فاصله از چرخش یک‌دست','Abstand von reiner Drehung','一様回転からのずれ'],l5:['distance from CODATA','فاصله از CODATA','Abstand zu CODATA','CODATA との差'],l6:['uniform-disk error','خطای دیسک یکنواخت','Fehler zur Gleichscheibe','一様円板との誤差'],
two:['Two clouds facing each other','دو ابر روبه‌روی هم','Zwei Wolken gegenüber','向かい合う二つの雲'],twoN:['α⁻¹ read three ways at separation L, from the cloud at t = 32: from the force, from the response to motion, and from both with the size error cancelled.','α⁻¹ در فاصلهٔ L به سه روش از ابر در t = 32: از نیرو، از پاسخ به حرکت، و از هر دو با حذف خطای اندازه.','α⁻¹ im Abstand L auf drei Wegen, aus der Wolke bei t = 32: aus der Kraft, aus der Antwort auf Bewegung und aus beiden ohne Größenfehler.','t = 32 の雲から、距離 L で α⁻¹ を三通りに読む：力から、運動への応答から、大きさの誤差を消した両者の組み合わせから。'],
f:['Force','نیرو','Kraft','力'],mo:['Motion','حرکت','Bewegung','運動'],bo:['Both','هر دو','Beide','両方'],
how:['How it is computed','چطور حساب می‌شود','Wie gerechnet wird','計算のしくみ'],
q1:['Law of motion','قانون حرکت','Bewegungsgesetz','運動法則'],a1:['The paper’s equation on its own grid, with 8th-order derivatives, its time step and 64-bit arithmetic. No friction and no confining potential is put in.','معادلهٔ مقاله روی شبکهٔ خودش، با مشتق مرتبهٔ ۸، گام زمانی مقاله و دقت ۶۴ بیتی. اصطکاک و پتانسیل نگه‌دارنده وارد نشده است.','Die Gleichung der Arbeit auf ihrem Gitter, mit Ableitungen 8. Ordnung, ihrem Zeitschritt und 64-Bit-Arithmetik. Weder Reibung noch ein haltendes Potential ist eingebaut.','論文の方程式を論文と同じ格子、8次の微分、同じ時間刻み、64ビット演算で解きます。摩擦も閉じ込めポテンシャルも入れていません。'],
q2:['What goes in','ورودی‌ها','Was hineingeht','入力'],a2:['An initial cloud of unit norm and the paper’s observation rules. The measured α, mass and g are used only for comparison.','یک ابر اولیه با نرم یک و قواعد مشاهدهٔ مقاله. α، جرم و g اندازه‌گیری‌شده فقط برای مقایسه‌اند.','Eine Anfangswolke mit Norm eins und die Beobachtungsregeln der Arbeit. Gemessenes α, Masse und g dienen nur dem Vergleich.','ノルム1の初期の雲と、論文の観測規則です。実測の α、質量、g は比較にだけ使います。'],
q3:['What the rules give and what the cloud gives','سهم قواعد و سهم ابر','Was die Regeln liefern und was die Wolke','規則の寄与と雲の寄与'],a3:['The same rules give 137.0359991635 for a perfectly uniform disk, 136.896 for a point and 137.199 for an empty ring. The value near 137 comes from the rules; the dynamics brings the cloud to the uniform disk.','همین قواعد برای دیسک کاملاً یکنواخت 137.0359991635، برای نقطه 136.896 و برای حلقهٔ خالی 137.199 می‌دهند. مقدار نزدیک ۱۳۷ از قواعد می‌آید و دینامیک، ابر را به دیسک یکنواخت می‌رساند.','Dieselben Regeln geben 137.0359991635 für eine völlig gleichmäßige Scheibe, 136.896 für einen Punkt und 137.199 für einen leeren Ring. Der Wert nahe 137 kommt aus den Regeln; die Dynamik bringt die Wolke zur gleichmäßigen Scheibe.','同じ規則は、完全に一様な円板で 137.0359991635、点で 136.896、中空の環で 137.199 を与えます。137 に近い値は規則から来ており、力学は雲を一様な円板へ導きます。'],
"start_":["Start", "شروع", "Beginn", "開始"],
"restart":["Restart", "از نو", "Neu starten", "最初から"],
"paper":["Paper", "مقاله", "Arbeit", "論文"],
"sent":["Sent", "فرستاده‌شده", "Gesendet", "送った値"],
"close":["Close", "بستن", "Schließen", "閉じる"],
"time":["Time", "زمان", "Zeit", "時間"],
"drag":["Drag to turn, Ctrl + wheel to zoom.", "برای چرخاندن بکشید؛ Ctrl و چرخ ماوس برای بزرگ‌نمایی.", "Ziehen zum Drehen, Strg + Mausrad zum Zoomen.", "ドラッグで回転、Ctrl＋ホイールで拡大。"],
"prep":["Preparing the initial cloud", "ابر اولیه آماده می‌شود", "Die Anfangswolke wird vorbereitet", "初期の雲を準備中"],
"error":["Calculation error", "خطا در محاسبه", "Rechenfehler", "計算エラー"],
"nogl":["This browser has no WebGL2. Open the page in Chrome, Edge or Firefox.", "این مرورگر WebGL2 ندارد. صفحه را در Chrome، Edge یا Firefox باز کنید.", "Dieser Browser hat kein WebGL2. Bitte in Chrome, Edge oder Firefox öffnen.", "このブラウザは WebGL2 に対応していません。Chrome、Edge、Firefox で開いてください。"],
"hs":["Several peaks, not yet an electron", "چند قله، هنوز الکترون نیست", "Mehrere Gipfel, noch kein Elektron", "複数の山、まだ電子ではない"],
"ha":["Almost at rest, only the phase turns", "تقریباً ساکن، فقط فاز می‌چرخد", "Fast in Ruhe, nur die Phase dreht sich", "ほぼ静止、位相だけが回る"],
"hv":["A quiet vortex: it turns and hardly radiates", "گرداب خاموش: می‌چرخد و تقریباً نمی‌تابد", "Stiller Wirbel: Er dreht sich und strahlt kaum", "静かな渦：回るがほとんど放射しない"],
"j0":["Cloud, inner pair and rotor swing together", "ابر، جفت درونی و چرخنده با هم نوسان می‌کنند", "Wolke, inneres Paar und Rotor schwingen gemeinsam", "雲、内部対、回転子がともに振動する"],
"j1":["The excess energy is radiated away", "انرژی اضافه تابیده می‌شود", "Die überschüssige Energie wird abgestrahlt", "余分なエネルギーが放射される"],
"j2":["Joint equilibrium, slightly off the Gaussian", "تعادل مشترک، کمی دور از گاوسی", "Gemeinsames Gleichgewicht, knapp neben der Gaußform", "共同の平衡、ガウス形からわずかにずれる"],
"m0":["The moving cloud radiates and slows down", "ابرِ در حرکت می‌تابد و کند می‌شود", "Die bewegte Wolke strahlt und wird langsamer", "動く雲は放射して減速する"],
"mc":["The cloud moves without radiating, its clock runs slow", "ابر بدون تابش می‌رود و ساعتش کند است", "Die Wolke bewegt sich ohne Strahlung, ihre Uhr geht langsamer", "雲は放射せずに進み、時計は遅れる"],
"p0":["The pulse is on its way", "پالس در راه است", "Der Puls ist unterwegs", "パルスが進んでいる"],
"p1":["The pulse shakes the second cloud", "پالس ابر دوم را تکان می‌دهد", "Der Puls erschüttert die zweite Wolke", "パルスが第二の雲を揺らす"],
"p2":["The second cloud has given the pulse back", "ابر دوم پالس را پس داده است", "Die zweite Wolke hat den Puls zurückgegeben", "第二の雲がパルスを返した"],
"cs":["Several peaks", "چند قله", "Mehrere Gipfel", "複数の山"],
"cv":["Quiet vortex", "گرداب خاموش", "Stiller Wirbel", "静かな渦"],
"cb":["Before the kick", "پیش از ضربه", "Vor dem Stoß", "突く前"],
"cj0":["Swinging", "نوسان", "Schwingung", "振動"],
"cj2":["Equilibrium", "تعادل", "Gleichgewicht", "平衡"],
"cm0":["Slowing down", "کند شدن", "Abbremsen", "減速"],
"cm1":["Stopping", "ایستادن", "Anhalten", "停止へ"],
"cmc":["Moving freely", "حرکت آزاد", "Freie Bewegung", "自由な運動"],
"cp0":["On its way", "در راه", "Unterwegs", "伝播中"],
"cp1":["Shaking", "تکان", "Erschütterung", "揺れ"],
"cp2":["Pulse returned", "پالس پس داده شد", "Puls zurückgegeben", "パルスを返した"],
"v0":["First cloud, sender", "ابر اول، فرستنده", "Erste Wolke, Sender", "第一の雲（送り手）"],
"v1":["Second cloud, receiver", "ابر دوم، گیرنده", "Zweite Wolke, Empfänger", "第二の雲（受け手）"],
"v2":["Pulse on its way", "پالس در راه", "Puls unterwegs", "伝わるパルス"],
"v1N":["The same law, driven by the wave of the first cloud, which arrives 8 time units later.", "همان قانون، با موج ابر اول که ۸ واحد زمان بعد می‌رسد.", "Dasselbe Gesetz, angetrieben von der Welle der ersten Wolke, die 8 Zeiteinheiten später eintrifft.", "同じ法則を、8 時間単位遅れて届く第一の雲の波で駆動する。"],
"v2N":["From the first cloud (λ=0) to the second (λ=8). Orange is up, blue is down.", "از ابر اول (λ=0) تا ابر دوم (λ=8). نارنجی بالا، آبی پایین.", "Von der ersten Wolke (λ=0) zur zweiten (λ=8). Orange: aufwärts, Blau: abwärts.", "第一の雲 (λ=0) から第二の雲 (λ=8) まで。橙は上向き、青は下向き。"],
"jN":["Height is density |f|². The dial shows the rotor angle, the colour is not the overall phase.", "ارتفاع، چگالی |f|² است. عقربه زاویهٔ چرخنده است و رنگ، فاز کلی را نشان نمی‌دهد.", "Höhe: Dichte |f|². Der Zeiger zeigt den Rotorwinkel, die Farbe nicht die Gesamtphase.", "高さは密度 |f|²。針は回転子の角度で、色は全体の位相ではない。"],
"dW":["The points are defined only on a cloud at rest. Wait until it settles.", "نقطه‌ها فقط روی ابر ساکن تعریف شده‌اند. تا آرام شدن ابر صبر کنید.", "Die Punkte sind nur auf einer ruhenden Wolke definiert. Warten Sie, bis sie zur Ruhe kommt.", "点は静止した雲の上でだけ定義されます。落ち着くまで待ってください。"],
"d1":["Spread of the half-turns", "پراکندگی نیم‌چرخش‌ها", "Streuung der Halbdrehungen", "半回転のばらつき"],
"d2":["Clock spread after subtracting area", "پراکندگی ساعت پس از کسر مساحت", "Uhrenstreuung nach Abzug der Fläche", "面積を引いた後の時計のばらつき"],
"DH":["Ring excess D_H", "فزونی حلقه D_H", "Ringüberschuss D_H", "環の超過 D_H"],
"rot":["Rotor rate φ̇", "آهنگ چرخنده φ̇", "Rotorrate φ̇", "回転子の速さ φ̇"],
"vel":["Speed v", "سرعت v", "Geschwindigkeit v", "速さ v"],
"clk":["Clock rate ω", "آهنگ ساعت ω", "Uhrenrate ω", "時計の速さ ω"],
"rat":["Axial ÷ scalar energy returned", "انرژی محوری ÷ عددی در موج برگشتی", "Axiale ÷ skalare Energie, zurückgegeben", "返された軸成分 ÷ スカラー成分"],
"con":["Contrast read by the second cloud", "تضادی که ابر دوم می‌خواند", "Kontrast, gelesen von der zweiten Wolke", "第二の雲が読む対比"],
"inv2":["α⁻¹ from the second cloud", "α⁻¹ از ابر دوم", "α⁻¹ aus der zweiten Wolke", "第二の雲からの α⁻¹"],
"wait":["after the pulse", "بعد از پالس", "nach dem Puls", "パルスの後"],
"out":["Radiated", "تابیده‌شده", "Abgestrahlt", "放射済み"],
"tot":["Cloud + wave", "ابر + موج", "Wolke + Welle", "雲＋波"],
"E1":["First cloud, E₁ − 1", "ابر اول، E₁ − 1", "Erste Wolke, E₁ − 1", "第一の雲 E₁ − 1"],
"E2":["Second cloud, E₂ − 1", "ابر دوم، E₂ − 1", "Zweite Wolke, E₂ − 1", "第二の雲 E₂ − 1"],
"ein":["Received", "دریافتی", "Empfangen", "受け取り"],
"eou":["Given back", "پس‌داده", "Zurückgegeben", "返した量"],
"x1":["Total and cloud radiation die out", "تابش کل و تابش ابر خاموش می‌شوند", "Gesamt- und Wolkenstrahlung klingen ab", "全体と雲の放射が消える"],
"x2":["total", "کل", "gesamt", "全体"],
"x3":["Rotor radius and inner pair", "شعاع چرخنده و جفت درونی", "Rotorradius und inneres Paar", "回転子の半径と内部対"],
"y1":["Speed and clock", "سرعت و ساعت", "Geschwindigkeit und Uhr", "速さと時計"],
"y2":["v² + ω² and radius", "v² + ω² و شعاع", "v² + ω² und Radius", "v² + ω² と半径"],
"z1":["The pulse passes from one cloud to the other", "پالس از یک ابر به دیگری می‌رسد", "Der Puls geht von einer Wolke zur anderen", "パルスは一方の雲から他方へ"],
"z2":["The second cloud takes it and gives it back", "ابر دوم آن را می‌گیرد و پس می‌دهد", "Die zweite Wolke nimmt ihn auf und gibt ihn zurück", "第二の雲が受け取り、返す"],
"z3":["Axial ÷ scalar energy", "انرژی محوری ÷ عددی", "Axiale ÷ skalare Energie", "軸成分 ÷ スカラー成分"],
"z4":["first cloud", "ابر اول", "erste Wolke", "第一の雲"],
"z5":["second cloud", "ابر دوم", "zweite Wolke", "第二の雲"],
"z6":["arriving", "رسیده", "ankommend", "到着"],
"z7":["given back", "پس‌داده", "zurückgegeben", "返却"],
"z8":["returned wave", "موج برگشتی", "zurückgegebene Welle", "返された波"],
"twoW":["The first reading appears once the clock is known.", "اولین عددها بعد از خوانده شدن ساعت می‌آیند.", "Die ersten Werte erscheinen, sobald die Uhr gelesen ist.", "時計が読めると最初の値が表示されます。"],
"twoT":["α⁻¹ read three ways at separation L (in disk radii): from the force, from the response to motion, and from both with the size error cancelled. From the cloud at t =", "α⁻¹ در فاصلهٔ L (به واحد شعاع دیسک) به سه روش: از نیرو، از پاسخ به حرکت، و از هر دو با حذف خطای اندازه. از ابر در t =", "α⁻¹ im Abstand L (in Scheibenradien) auf drei Wegen: aus der Kraft, aus der Antwort auf Bewegung und aus beiden ohne Größenfehler. Aus der Wolke bei t =", "距離 L（円板半径単位）で α⁻¹ を三通りに読む：力から、運動への応答から、大きさの誤差を消した両者から。雲の時刻 t ="],
"hp":["Hopf", "هاپف", "Hopf", "ホップ"],
"hView":["Show on the Hopf fibration", "نمایش روی فیبراسیون هاپف", "Auf der Hopf-Faserung zeigen", "ホップ・ファイブレーションで表示"],
"hT":["The cloud on the Hopf fibration", "ابر روی فیبراسیون هاپف", "Die Wolke auf der Hopf-Faserung", "ホップ・ファイブレーションで見る雲"],
"hI":["At each point the cloud has two complex amplitudes. Scaled to unit length they are a point of S³. The spin direction is a point of the sphere CP¹, at angle θ from the pole. What remains is the phase, and it is a circle. All circles with the same θ form one torus.", "ابر در هر نقطه دو دامنهٔ مختلط دارد. وقتی طولشان را یک کنیم، نقطه‌ای از S³ می‌شوند. جهت اسپین نقطه‌ای از کرهٔ CP¹ با زاویهٔ θ از قطب است. آنچه می‌ماند فاز است که یک دایره است. همهٔ دایره‌های با θ یکسان یک چنبره می‌سازند.", "An jedem Punkt hat die Wolke zwei komplexe Amplituden. Auf Länge eins gebracht sind sie ein Punkt von S³. Die Spinrichtung ist ein Punkt der Sphäre CP¹ im Winkel θ zum Pol. Übrig bleibt die Phase, und sie ist ein Kreis. Alle Kreise mit gleichem θ bilden einen Torus.", "雲は各点で二つの複素振幅をもちます。長さを1にすると S³ の一点になります。スピンの向きは球面 CP¹ の一点で、極からの角度が θ です。残るのは位相で、これは円です。同じ θ の円が集まると一つのトーラスになります。"],
"hc0":["S³: one torus for each θ", "S³: برای هر θ یک چنبره", "S³: ein Torus für jedes θ", "S³：θ ごとに一つのトーラス"],
"hn0":["Orange is the circle over the marked point. The bead is the cloud’s clock, running along it. The view rescales to fit.", "دایرهٔ نارنجی بالای نقطهٔ علامت‌دار است. مهره، ساعت ابر است که روی آن می‌چرخد. اندازهٔ تصویر خودکار تنظیم می‌شود.", "Orange ist der Kreis über dem markierten Punkt. Die Perle ist die Uhr der Wolke, die auf ihm läuft. Die Ansicht passt ihren Maßstab an.", "橙色は印の点の上にある円です。その上を動く玉は雲の時計です。表示の縮尺は自動で変わります。"],
"hc1":["CP¹: spin directions", "CP¹: جهت‌های اسپین", "CP¹: Spinrichtungen", "CP¹：スピンの向き"],
"hn1":["Drag the orange point to change θ. The small points are this cloud, live.", "نقطهٔ نارنجی را بکشید تا θ عوض شود. نقطه‌های ریز همین ابر هستند، زنده.", "Den orangen Punkt ziehen, um θ zu ändern. Die kleinen Punkte sind diese Wolke, live.", "橙色の点を動かすと θ が変わります。小さな点は今の雲です。"],
"hc2":["Eguchi–Hanson: the circle closes", "اگوچی–هانسن: دایره بسته می‌شود", "Eguchi-Hanson: Der Kreis schließt sich", "江口・ハンソン：円が閉じる"],
"hn2":["The fibre circle at each radius y, drawn to scale. It is the same over every point of CP¹.", "دایرهٔ فیبر در هر شعاع y، با مقیاس درست. بالای همهٔ نقطه‌های CP¹ یکسان است.", "Der Faserkreis bei jedem Radius y, maßstäblich. Er ist über jedem Punkt von CP¹ gleich.", "各半径 y でのファイバーの円を正しい縮尺で描いています。CP¹ のどの点の上でも同じです。"],
"hBolt":["bolt", "بولت", "Bolt", "ボルト"],
"hOne":["One θ", "یک θ", "Ein θ", "一つの θ"],
"hMany":["Several θ", "چند θ", "Mehrere θ", "複数の θ"],
"hFol":["Follow the cloud", "دنبال کردن ابر", "Der Wolke folgen", "雲を追う"],
"hTheta":["Angle θ on CP¹", "زاویهٔ θ روی CP¹", "Winkel θ auf CP¹", "CP¹ 上の角度 θ"],
"hAT":["Where the electron sits: A₁", "جای الکترون: A₁", "Der Platz des Elektrons: A₁", "電子の場所：A₁"],
"hA1":["In the paper’s proposal the electron is one occupied cycle of the A₁ geometry, the simplest in the ADE family. It has a single sphere, the bolt, carrying one unit of flux, and this gives the least action. The metric of A₁ is Eguchi–Hanson:", "طبق نظریهٔ مقاله، الکترون یک چرخهٔ اشغال‌شده در هندسهٔ A₁ است که ساده‌ترین عضو خانوادهٔ ADE است. این هندسه فقط یک کره به نام بولت دارد که یک واحد شار از آن می‌گذرد و کمترین کنش را می‌دهد. متریک A₁ همان اگوچی–هانسن است:", "Nach dem Vorschlag der Arbeit ist das Elektron ein besetzter Zyklus der Geometrie A₁, der einfachsten der ADE-Familie. Sie hat eine einzige Sphäre, den Bolt, mit einer Flusseinheit, und das ergibt die kleinste Wirkung. Die Metrik von A₁ ist die von Eguchi und Hanson:", "論文の提案では、電子は ADE 族で最も単純な A₁ 幾何の、占有された一つのサイクルです。球面はボルト一つだけで、一単位の磁束が通り、作用が最小になります。A₁ の計量は江口・ハンソン計量です："],
"hA2":["At a fixed y > 1 the space is S³ with opposite points identified, so the same Hopf circles run through it. At the bolt, y = 1, the circle shrinks to a point and only the sphere CP¹ is left. The orange ring y = ⁴√2 splits the flux action into two equal halves and sets the length used for the mass. The cloud itself moves on the plane.", "در y ثابت و بزرگ‌تر از ۱، فضا همان S³ است که نقطه‌های روبه‌رویش یکی گرفته شده‌اند، پس همان دایره‌های هاپف در آن هستند. روی بولت، یعنی y = 1، دایره به یک نقطه جمع می‌شود و فقط کرهٔ CP¹ می‌ماند. حلقهٔ نارنجی y = ⁴√2 کنش شار را به دو نیمهٔ برابر تقسیم می‌کند و طول لازم برای جرم را می‌دهد. خود ابر روی صفحه حرکت می‌کند.", "Bei festem y > 1 ist der Raum S³ mit identifizierten Gegenpunkten, also laufen dieselben Hopf-Kreise hindurch. Am Bolt, y = 1, schrumpft der Kreis auf einen Punkt, und nur die Sphäre CP¹ bleibt. Der orange Ring y = ⁴√2 teilt die Flusswirkung in zwei gleiche Hälften und legt die Länge für die Masse fest. Die Wolke selbst bewegt sich in der Ebene.", "y > 1 を固定すると、空間は対蹠点を同一視した S³ で、同じホップの円が通っています。ボルト y = 1 では円が一点に縮み、球面 CP¹ だけが残ります。橙色の環 y = ⁴√2 は磁束の作用を半分ずつに分け、質量に使う長さを決めます。雲そのものは平面上を動きます。"]};
const HOW=[
{
"q": [
"Law of motion",
"قانون حرکت",
"Bewegungsgesetz",
"運動法則"
],
"f": "i∂ₜf = δE/δf* + ½𝒥*∂ₜD₀",
"a": [
"The paper’s equation on its own grid, with 8th-order derivatives, its time step and 64-bit arithmetic. No friction and no confining potential is put in.",
"معادلهٔ مقاله روی شبکهٔ خودش، با مشتق مرتبهٔ ۸، گام زمانی مقاله و دقت ۶۴ بیتی. اصطکاک و پتانسیل نگه‌دارنده وارد نشده است.",
"Die Gleichung der Arbeit auf ihrem Gitter, mit Ableitungen 8. Ordnung, ihrem Zeitschritt und 64-Bit-Arithmetik. Weder Reibung noch ein haltendes Potential ist eingebaut.",
"論文の方程式を論文と同じ格子、8次の微分、同じ時間刻み、64ビット演算で解きます。摩擦も閉じ込めポテンシャルも入れていません。"
]
},
{
"q": [
"What goes in",
"ورودی‌ها",
"Was hineingeht",
"入力"
],
"f": "",
"a": [
"An initial cloud of unit norm and the paper’s observation rules: pair map, shell πR, five scalar modes, Eguchi–Hanson length. The measured α, mass and g are used only for comparison. G enters only in the conversion to eV.",
"ابر اولیه با نرم یک و قواعد مشاهدهٔ مقاله: نقشهٔ جفت، پوستهٔ πR، پنج مد عددی، طول اگوچی–هانسن. α، جرم و g اندازه‌گیری‌شده فقط برای مقایسه‌اند. G فقط در تبدیل به eV می‌آید.",
"Eine Anfangswolke mit Norm eins und die Beobachtungsregeln der Arbeit: Paarabbildung, Schale πR, fünf skalare Moden, Eguchi-Hanson-Länge. Gemessenes α, Masse und g dienen nur dem Vergleich. G geht nur in die Umrechnung in eV ein.",
"ノルム1の初期の雲と、論文の観測規則：対の写像、殻 πR、五つのスカラーモード、江口・ハンソン長。実測の α、質量、g は比較にだけ使います。G は eV への換算にだけ入ります。"
]
},
{
"q": [
"What comes out",
"خروجی‌ها",
"Was herauskommt",
"出力"
],
"f": "",
"a": [
"The cloud’s shape, energy, radius, clock ω̂ and disk moments. The observation rules turn these into α, aₑ and the mass. The clock is read from up to the last 21 intervals of length ¼, so the mass keeps changing for about 5 time units after the cloud has settled.",
"شکل ابر، انرژی، شعاع، ساعت ω̂ و گشتاورهای دیسک. قواعد مشاهده این‌ها را به α، aₑ و جرم تبدیل می‌کنند. ساعت از حداکثر ۲۱ بازهٔ آخر به طول ¼ خوانده می‌شود، پس جرم تا حدود ۵ واحد زمان بعد از آرام شدن ابر هنوز تغییر می‌کند.",
"Form, Energie, Radius, Uhr ω̂ und Scheibenmomente der Wolke. Die Beobachtungsregeln machen daraus α, aₑ und die Masse. Die Uhr wird aus höchstens den letzten 21 Intervallen der Länge ¼ gelesen, daher ändert sich die Masse noch etwa 5 Zeiteinheiten, nachdem die Wolke zur Ruhe gekommen ist.",
"雲の形、エネルギー、半径、時計 ω̂、円板モーメント。観測規則がこれらを α、aₑ、質量に変えます。時計は長さ ¼ の区間の最新 21 個までから読むため、雲が落ち着いた後も約 5 時間単位は質量が変わり続けます。"
]
},
{
"q": [
"What the rules give and what the cloud gives",
"سهم قواعد و سهم ابر",
"Was die Regeln liefern und was die Wolke",
"規則の寄与と雲の寄与"
],
"f": "",
"a": [
"The same rules give 137.0359991635 for an exactly uniform disk, 136.896 for a single point and 137.199 for an empty ring. So the value near 137 comes from the rules, and the job of the dynamics is to bring the cloud to the uniform disk.",
"همین قواعد برای دیسک کاملاً یکنواخت 137.0359991635، برای یک نقطه 136.896 و برای حلقهٔ خالی 137.199 می‌دهند. پس مقدار نزدیک ۱۳۷ از قواعد می‌آید و کار دینامیک این است که ابر را به دیسک یکنواخت برساند.",
"Dieselben Regeln geben 137.0359991635 für eine völlig gleichmäßige Scheibe, 136.896 für einen einzelnen Punkt und 137.199 für einen leeren Ring. Der Wert nahe 137 kommt also aus den Regeln; die Dynamik bringt die Wolke zur gleichmäßigen Scheibe.",
"同じ規則は、完全に一様な円板で 137.0359991635、一点で 136.896、中空の環で 137.199 を与えます。137 に近い値は規則から来ており、力学の役割は雲を一様な円板へ導くことです。"
]
},
{
"q": [
"Ring acting back on the cloud",
"اثر برگشتی حلقه روی ابر",
"Rückwirkung des Rings auf die Wolke",
"環から雲への反作用"
],
"f": "",
"a": [
"A radial cloud with an inner pair (u, v), a rotor of radius s₀ and two memories y move together. This model extends the cloud equation and also uses a different scalar response, 100 modes instead of 5. For these two reasons its α⁻¹ is 137.0359991897 and not the free law’s 137.0359991632.",
"ابر شعاعی با جفت درونی (u, v)، یک چرخنده به شعاع s₀ و دو حافظهٔ y با هم حرکت می‌کنند. این مدل معادلهٔ ابر را گسترش می‌دهد و پاسخ عددی دیگری هم به کار می‌برد: ۱۰۰ مد به‌جای ۵. به همین دو علت α⁻¹ آن 137.0359991897 است و با 137.0359991632 قانون آزاد فرق دارد.",
"Eine radiale Wolke mit innerem Paar (u, v), ein Rotor vom Radius s₀ und zwei Gedächtnisse y bewegen sich gemeinsam. Dieses Modell erweitert die Wolkengleichung und benutzt auch eine andere skalare Antwort, 100 Moden statt 5. Aus diesen zwei Gründen ist sein α⁻¹ 137.0359991897 und nicht 137.0359991632 wie beim freien Gesetz.",
"内部対 (u, v) をもつ動径方向の雲、半径 s₀ の回転子、二つの記憶 y がともに動きます。このモデルは雲の方程式を拡張し、スカラー応答にも 5 ではなく 100 のモードを使います。この二つの理由で α⁻¹ は 137.0359991897 となり、自由な法則の 137.0359991632 とは異なります。"
]
},
{
"q": [
"Moving cloud",
"ابر متحرک",
"Bewegte Wolke",
"動く雲"
],
"f": "",
"a": [
"In the law itself the wave is attached to points of the plane, so a moving cloud radiates and stops. If the wave travels with the cloud’s centre, the speed stays constant and the clock runs slow, with v² + ω² = 1. This second assumption changes the action.",
"در خود قانون، موج به نقطه‌های صفحه وصل است، پس ابرِ در حرکت می‌تابد و می‌ایستد. اگر موج همراه مرکز ابر برود، سرعت ثابت می‌ماند و ساعت کند می‌شود، با v² + ω² = 1. این فرض دوم کنش را عوض می‌کند.",
"Im Gesetz selbst hängt die Welle an Punkten der Ebene, deshalb strahlt eine bewegte Wolke und bleibt stehen. Reist die Welle mit dem Zentrum der Wolke, bleibt die Geschwindigkeit konstant und die Uhr geht langsamer, mit v² + ω² = 1. Diese zweite Annahme ändert die Wirkung.",
"法則そのものでは波は平面の点に結びついているため、動く雲は放射して止まります。波が雲の中心とともに動くなら、速さは一定で時計は遅れ、v² + ω² = 1 となります。この二つ目の仮定は作用を変えます。"
]
},
{
"q": [
"Pulse to a second cloud",
"پالس به ابر دوم",
"Puls zu einer zweiten Wolke",
"第二の雲へのパルス"
],
"f": "",
"a": [
"Both ends solve the same law, and the outgoing wave of the first cloud is the incoming wave of the second. The returning wave is not fed into the first cloud. For a weak pulse (amplitude 0.04, contrast sent 0.5) the ratio of axial to scalar energy gives the relative spin direction and the pulse’s contrast. These runs use at most the 53² grid.",
"هر دو سر همان قانون را حل می‌کنند و موج خروجی ابر اول، موج ورودی ابر دوم است. موج بازگشتی وارد ابر اول نمی‌شود. در پالس ضعیف (دامنهٔ 0.04، تضاد فرستاده‌شده 0.5) نسبت انرژی محوری به عددی، جهت نسبی اسپین و تضاد پالس را می‌دهد. این اجراها حداکثر از شبکهٔ 53² استفاده می‌کنند.",
"Beide Enden lösen dasselbe Gesetz, und die auslaufende Welle der ersten Wolke ist die einlaufende der zweiten. Die zurücklaufende Welle wird nicht in die erste Wolke eingespeist. Bei einem schwachen Puls (Amplitude 0.04, gesendeter Kontrast 0.5) liefert das Verhältnis von axialer zu skalarer Energie die relative Spinrichtung und den Kontrast des Pulses. Diese Läufe nutzen höchstens das Gitter 53².",
"両端で同じ法則を解き、第一の雲から出る波が第二の雲に入る波になります。戻る波は第一の雲に入れていません。弱いパルス（振幅 0.04、送った対比 0.5）では、軸成分とスカラー成分のエネルギー比から、スピンの相対的な向きとパルスの対比が分かります。この計算の格子は最大 53² です。"
]
},
{
"q": [
"Points inside the cloud",
"نقطه‌های درون ابر",
"Punkte in der Wolke",
"雲の中の点"
],
"f": "Ẋ = n ,  ψ̇ = −1 − 2 Im(X n̄)",
"a": [
"The density stays fixed while each point follows its own path. The half-turns of the directions spread apart, and after subtracting the swept area all the clocks agree. The sense and rate of this turning are assumptions of the paper, and its time unit is the points’ internal time.",
"چگالی ثابت می‌ماند ولی هر نقطه راه خودش را می‌رود. نیم‌چرخش جهت‌ها از هم دور می‌شوند و بعد از کم کردن مساحت جاروشده، ساعت همه یکی است. جهت و آهنگ این چرخش فرض مقاله است و واحد زمانش زمان درونی نقطه‌هاست.",
"Die Dichte bleibt fest, während jeder Punkt seinem eigenen Weg folgt. Die Halbdrehungen der Richtungen laufen auseinander, und nach Abzug der überstrichenen Fläche stimmen alle Uhren überein. Drehsinn und Rate sind Annahmen der Arbeit, die Zeiteinheit ist die innere Zeit der Punkte.",
"密度は変わらず、各点はそれぞれの道をたどります。向きの半回転は互いにずれていきますが、掃いた面積を引くとすべての時計が一致します。この回転の向きと速さは論文の仮定で、時間の単位は点の内部時間です。"
]
}
];
