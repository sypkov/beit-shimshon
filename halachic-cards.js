"use strict";
const DECK=[{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":1,"number":13,"name":"יזל","planet":"Солнце","planetHeb":"חמה","symbol":"☉","angel":"Рафаэль","angelHeb":"רפאל","sefirah":"Хесед","sefirahHeb":"חסד","amsh":"אמ״ש","color":"Зелёный","stone":"Одем","stoneHeb":"אודם","stoneTranslation":"рубин / сердолик","sgula":"Благоприятен для привлечения духовных сил, изготовления талисманов и дел, связанных с царями.","shimush":"Час благоприятен для входа в дом, облачения в новую одежду, вкушения нового плода, питья нового вина и обращения к царю с речью. Час неблагоприятен для покупки и продажи."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":2,"number":14,"name":"מבה","planet":"Венера","planetHeb":"נוגה","symbol":"♀","angel":"Анаэль","angelHeb":"ענאל","sefirah":"Гвура","sefirahHeb":"גבורה","amsh":"אש״מ","color":"Красный и белый","stone":"Питда","stoneHeb":"פטדה","stoneTranslation":"топаз / хризолит / перидот","sgula":"Благоприятен для просьб, касающихся женщин, письма ради любви и благосклонного приёма (сокращение в оригинале).","shimush":"Час благоприятен для покупки и продажи в городе, обручения, облачения в новую одежду, украшения серебром и золотом и омовения. Родившийся в этот час достигнет величия, затем утратит его и будет мудрым в Торе. Час благоприятен для входа в новый дом, возложения короны, верховой езды, выхода на войну и лечения. Час неблагоприятен для обращения к знатному человеку."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":3,"number":15,"name":"הרי","planet":"Меркурий","planetHeb":"כוכב","symbol":"☿","angel":"Михаэль","angelHeb":"מיכאל","sefirah":"Тиферет","sefirahHeb":"ת״ת","amsh":"מש״א","color":"Белый и красный","stone":"Барекет","stoneHeb":"ברקת","stoneTranslation":"изумруд","sgula":"Благоприятен для поездок.","shimush":"Час неблагоприятен для путешествия и строительства. Родившийся в этот час будет обладателем имущества."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":4,"number":16,"name":"הקמ","planet":"Луна","planetHeb":"לבנה","symbol":"☽","angel":"Гавриэль","angelHeb":"גבריאל","sefirah":"Нецах","sefirahHeb":"נצח","amsh":"מא״ש","color":"Белый","stone":"Нофех","stoneHeb":"נפך","stoneTranslation":"гранат / бирюза","sgula":"В источнике связывается с письмом для разлучения, мандала (מנד״ל — смысл неясен), ненависти и дел, касающихся врагов.","shimush":"Час благоприятен для покупки и продажи. Час неблагоприятен для заключения партнёрства, а если заключишь партнёрство, то или убежишь, или потеряешь."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":5,"number":17,"name":"לאו","planet":"Сатурн","planetHeb":"שבתאי","symbol":"♄","angel":"Кафциэль","angelHeb":"קפציאל","sefirah":"Ход","sefirahHeb":"הוד","amsh":"שא״מ","color":"Чёрный","stone":"Сапир","stoneHeb":"ספיר","stoneTranslation":"сапфир","sgula":"Связывается с изгнанием, связыванием и ссорами.","shimush":"Час благоприятен для дальнего путешествия, заключения партнёрства и посева. Родившийся в этот час будет бедным и благочестивым."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":6,"number":18,"name":"כלי","planet":"Юпитер","planetHeb":"צדק","symbol":"♃","angel":"Цадкиэль","angelHeb":"צדקיאל","sefirah":"Йесод","sefirahHeb":"יסוד","amsh":"שמ״א","color":"Голубой","stone":"Яхалом","stoneHeb":"יהלום","stoneTranslation":"алмаз","sgula":"Благоприятен для успеха, мира, примирения супругов и ближних, а также отмены колдовства.","shimush":"Час неблагоприятен для покупки и продажи и путешествия. Родившийся в этот час будет мудрым."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":7,"number":19,"name":"לוו","planet":"Марс","planetHeb":"מאדים","symbol":"♂","angel":"Самаэль","angelHeb":"סמאל","sefirah":"Хесед","sefirahHeb":"חסד","amsh":"אמ״ש","color":"Красный","stone":"Лешем","stoneHeb":"לשם","stoneTranslation":"опал / янтарь / гиацинт","sgula":"Связывается со ссорами и тому подобным.","shimush":"Час бездействия."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":8,"number":20,"name":"פהל","planet":"Солнце","planetHeb":"חמה","symbol":"☉","angel":"Рафаэль","angelHeb":"רפאל","sefirah":"Гвура","sefirahHeb":"גבורה","amsh":"אש״מ","color":"Зелёный","stone":"Шево","stoneHeb":"שבו","stoneTranslation":"агат","sgula":"Благоприятен для связывания, достижения успеха и поездок.","shimush":"Час бездействия. Родившийся в этот час будет бедным, нуждающимся и не имеющим рассудка."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":9,"number":21,"name":"נלכ","planet":"Венера","planetHeb":"נוגה","symbol":"♀","angel":"Анаэль","angelHeb":"ענאל","sefirah":"Тиферет","sefirahHeb":"ת״ת","amsh":"מש״א","color":"Красный и белый","stone":"Ахлама","stoneHeb":"אחלמה","stoneTranslation":"аметист","sgula":"Благоприятен для любого дела и любых просьб; по источнику, сулит успех.","shimush":"Час благоприятен для покупки и продажи и введения невесты под хупу. Родившийся в этот час будет мудрым и сообразительным."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":10,"number":22,"name":"ייי","planet":"Меркурий","planetHeb":"כוכב","symbol":"☿","angel":"Михаэль","angelHeb":"מיכאל","sefirah":"Нецах","sefirahHeb":"נצח","amsh":"מא״ש","color":"Белый и красный","stone":"Таршиш","stoneHeb":"תרשיש","stoneTranslation":"аквамарин / хризолит","sgula":"Не считается благоприятным ни для каких дел, кроме связанных с врагами и ненавистью.","shimush":"Час бездействия."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":11,"number":23,"name":"מלה","planet":"Луна","planetHeb":"לבנה","symbol":"☽","angel":"Гавриэль","angelHeb":"גבריאל","sefirah":"Ход","sefirahHeb":"הוד","amsh":"שא״מ","color":"Белый","stone":"Шоам","stoneHeb":"שהם","stoneTranslation":"оникс / сардоникс / малахит","sgula":"Благоприятен для поездок и перемещения человека из его дома.","shimush":"Час бездействия."},{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","hour":12,"number":24,"name":"חהו","planet":"Сатурн","planetHeb":"שבתאי","symbol":"♄","angel":"Кафциэль","angelHeb":"קפציאל","sefirah":"Йесод","sefirahHeb":"יסוד","amsh":"שמ״א","color":"Чёрный","stone":"Яшфе","stoneHeb":"ישפה","stoneTranslation":"яшма","sgula":"Следует остерегаться недоброжелателей, ненависти и разлуки.","shimush":"Час бездействия. Родившийся в этот час будет бездеятельным."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":1,"number":37,"name":"אני","planet":"Луна","planetHeb":"לבנה","symbol":"☽","angel":"Гавриэль","angelHeb":"גבריאל","sefirah":"Хесед","sefirahHeb":"חסד","amsh":"אמ״ש","color":"Белый","stone":"Одем","stoneHeb":"אודם","stoneTranslation":"рубин / сердолик","sgula":"Благоприятен для отправления в поездку.","shimush":"Час неблагоприятен для любого дела. Родившийся в этот час будет несколько глуповатым."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":2,"number":38,"name":"חעמ","planet":"Сатурн","planetHeb":"שבתאי","symbol":"♄","angel":"Кафциэль","angelHeb":"קפציאל","sefirah":"Гвура","sefirahHeb":"גבורה","amsh":"אש״מ","color":"Чёрный","stone":"Питда","stoneHeb":"פטדה","stoneTranslation":"топаз / хризолит / перидот","sgula":"Связывается с делами, касающимися ненависти или врагов.","shimush":"Всякий, кто предпримет что-либо в этот час, понесёт ущерб. Родившийся в этот час будет недостаточно разумным."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":3,"number":39,"name":"רהע","planet":"Юпитер","planetHeb":"צדק","symbol":"♃","angel":"Цадкиэль","angelHeb":"צדקיאל","sefirah":"Тиферет","sefirahHeb":"ת״ת","amsh":"מש״א","color":"Голубой","stone":"Барекет","stoneHeb":"ברקת","stoneTranslation":"изумруд","sgula":"Благоприятен для торговли, переговоров, сватовства и брака.","shimush":"Час благоприятен для путешествия и обручения. Родившийся в этот час будет мудрым, но его убьют."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":4,"number":40,"name":"ייז","planet":"Марс","planetHeb":"מאדים","symbol":"♂","angel":"Самаэль","angelHeb":"סמאל","sefirah":"Нецах","sefirahHeb":"נצח","amsh":"מא״ש","color":"Красный","stone":"Нофех","stoneHeb":"נפך","stoneTranslation":"гранат / бирюза","sgula":"Связывается со связыванием, заключением под стражу, кровопусканием и извлечением крови. В подстрочном примечании отмечено предостережение относительно супружеских отношений в час Марса.","shimush":"Час благоприятен для лечения. Родившийся в этот час погибнет."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":5,"number":41,"name":"ההה","planet":"Солнце","planetHeb":"חמה","symbol":"☉","angel":"Рафаэль","angelHeb":"רפאל","sefirah":"Ход","sefirahHeb":"הוד","amsh":"שא״מ","color":"Зелёный","stone":"Сапир","stoneHeb":"ספיר","stoneTranslation":"сапфир","sgula":"Благоприятен для торговли, переговоров и соединения двух людей.","shimush":"Час благоприятен для любого дела. Родившийся в этот час будет мудрым и смиренным."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":6,"number":42,"name":"מיכ","planet":"Венера","planetHeb":"נוגה","symbol":"♀","angel":"Анаэль","angelHeb":"ענאל","sefirah":"Йесод","sefirahHeb":"יסוד","amsh":"שמ״א","color":"Красный и белый","stone":"Яхалом","stoneHeb":"יהלום","stoneTranslation":"алмаз","sgula":"Благоприятен для сватовства и вступления в брак.","shimush":"Час благоприятен для любого дела. Родившийся в этот час будет суровым и злым."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":7,"number":43,"name":"וול","planet":"Меркурий","planetHeb":"כוכב","symbol":"☿","angel":"Михаэль","angelHeb":"מיכאל","sefirah":"Хесед","sefirahHeb":"חסד","amsh":"אמ״ש","color":"Белый и красный","stone":"Лешем","stoneHeb":"לשם","stoneTranslation":"опал / янтарь / гиацинт","sgula":"Благоприятен для письма, связанного с торговлей, переговорами и исцелением.","shimush":"Час благоприятен для покупки и продажи и заключения партнёрства."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":8,"number":44,"name":"ילה","planet":"Луна","planetHeb":"לבנה","symbol":"☽","angel":"Гавриэль","angelHeb":"גבריאל","sefirah":"Гвура","sefirahHeb":"גבורה","amsh":"אש״מ","color":"Белый","stone":"Шево","stoneHeb":"שבו","stoneTranslation":"агат","sgula":"Связывается с успешным разлучением.","shimush":"Час бездействия. Родившийся в этот час будет богобоязненным, смиренным и бедным."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":9,"number":45,"name":"סאל","planet":"Сатурн","planetHeb":"שבתאי","symbol":"♄","angel":"Кафциэль","angelHeb":"קפציאל","sefirah":"Тиферет","sefirahHeb":"ת״ת","amsh":"מש״א","color":"Чёрный","stone":"Ахлама","stoneHeb":"אחלמה","stoneTranslation":"аметист","sgula":"Следует остерегаться врагов.","shimush":"Час бездействия. Родившийся в этот час будет великим и богатым человеком."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":10,"number":46,"name":"ערי","planet":"Юпитер","planetHeb":"צדק","symbol":"♃","angel":"Цадкиэль","angelHeb":"צדקיאל","sefirah":"Нецах","sefirahHeb":"נצח","amsh":"מא״ש","color":"Голубой","stone":"Таршиш","stoneHeb":"תרשיש","stoneTranslation":"аквамарин / хризолит","sgula":"Благоприятен для верховой езды и внесения или введения чего-либо (смысл последнего слова зависит от контекста).","shimush":"Час благоприятен для покупки и продажи. Родившийся в этот час будет (гилгулем) одного из людей своего дома."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":11,"number":47,"name":"עשל","planet":"Марс","planetHeb":"מאדים","symbol":"♂","angel":"Самаэль","angelHeb":"סמאל","sefirah":"Ход","sefirahHeb":"הוד","amsh":"שא״מ","color":"Красный","stone":"Шоам","stoneHeb":"שהם","stoneTranslation":"оникс / сардоникс / малахит","sgula":"Благоприятен для просьб, касающихся женщин и царей.","shimush":"Час бездействия. Родившийся в этот час будет искусным и сведущим врачом."},{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","hour":12,"number":48,"name":"מיה","planet":"Солнце","planetHeb":"חמה","symbol":"☉","angel":"Рафаэль","angelHeb":"רפאל","sefirah":"Йесод","sefirahHeb":"יסוד","amsh":"שמ״א","color":"Зелёный","stone":"Яшфе","stoneHeb":"ישפה","stoneTranslation":"яшма","sgula":"Благоприятен для любви, изготовления талисманов и дел, касающихся женщин (сокращение וק׳ неясно).","shimush":"Час благоприятен для входа в дом, покупки и продажи. Родившийся в этот час умрёт в младенчестве."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":1,"number":61,"name":"ומב","planet":"Марс","planetHeb":"מאדים","symbol":"♂","angel":"Самаэль","angelHeb":"סמאל","sefirah":"Хесед","sefirahHeb":"חסד","amsh":"אמ״ש","color":"Красный","stone":"Одем","stoneHeb":"אודם","stoneTranslation":"рубин / сердолик","sgula":"Благоприятен для нисхождения и привлечения духовных сил, а также охоты.","shimush":"Час благоприятен только для врача. Родившийся в этот час падёт из-за (злого) духа."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":2,"number":62,"name":"יהה","planet":"Солнце","planetHeb":"חמה","symbol":"☉","angel":"Рафаэль","angelHeb":"רפאל","sefirah":"Гвура","sefirahHeb":"גבורה","amsh":"אש״מ","color":"Зелёный","stone":"Питда","stoneHeb":"פטדה","stoneTranslation":"топаз / хризолит / перидот","sgula":"Благоприятен для просьб к царю, царям и женщинам.","shimush":"Час бездействия. Родившийся в этот час будет слабым физически."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":3,"number":63,"name":"ענו","planet":"Венера","planetHeb":"נוגה","symbol":"♀","angel":"Анаэль","angelHeb":"ענאל","sefirah":"Тиферет","sefirahHeb":"ת״ת","amsh":"מש״א","color":"Красный и белый","stone":"Барекет","stoneHeb":"ברקת","stoneTranslation":"изумруд","sgula":"Благоприятен для выхода из дома.","shimush":"Час благоприятен для покупки и продажи. Родившийся в этот час будет сильным."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":4,"number":64,"name":"מחי","planet":"Меркурий","planetHeb":"כוכב","symbol":"☿","angel":"Михаэль","angelHeb":"מיכאל","sefirah":"Нецах","sefirahHeb":"נצח","amsh":"מא״ש","color":"Белый и красный","stone":"Нофех","stoneHeb":"נפך","stoneTranslation":"гранат / бирюза","sgula":"Благоприятен для обретения мудрости и учёбы.","shimush":"Час благоприятен для покупки рабов, рабынь и скота. Час неблагоприятен для путешествия. Родившийся в этот час проживёт недолго."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":5,"number":65,"name":"דמב","planet":"Луна","planetHeb":"לבנה","symbol":"☽","angel":"Гавриэль","angelHeb":"גבריאל","sefirah":"Ход","sefirahHeb":"הוד","amsh":"שא״מ","color":"Белый","stone":"Сапир","stoneHeb":"ספיר","stoneTranslation":"сапфир","sgula":"Благоприятен для того, чтобы войти в воду и для разлучения.","shimush":"Час бездействия. Родившийся в этот час умрёт в младенчестве."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":6,"number":66,"name":"מנק","planet":"Сатурн","planetHeb":"שבתאי","symbol":"♄","angel":"Кафциэль","angelHeb":"קפציאל","sefirah":"Йесод","sefirahHeb":"יסוד","amsh":"שמ״א","color":"Чёрный","stone":"Яхалом","stoneHeb":"יהלום","stoneTranslation":"алмаз","sgula":"Следует остерегаться своего врага.","shimush":"Час бездействия. Родившийся в этот час будет бездеятельным."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":7,"number":67,"name":"איע","planet":"Юпитер","planetHeb":"צדק","symbol":"♃","angel":"Цадкиэль","angelHeb":"צדקיאל","sefirah":"Хесед","sefirahHeb":"חסד","amsh":"אמ״ש","color":"Голубой","stone":"Лешем","stoneHeb":"לשם","stoneTranslation":"опал / янтарь / гиацинт","sgula":"Благоприятен для дел, связанных с одеждой и облачением.","shimush":"Час бездействия. Родившийся в этот час будет бедным."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":8,"number":68,"name":"חבו","planet":"Марс","planetHeb":"מאדים","symbol":"♂","angel":"Самаэль","angelHeb":"סמאל","sefirah":"Гвура","sefirahHeb":"גבורה","amsh":"אש״מ","color":"Красный","stone":"Шево","stoneHeb":"שבו","stoneTranslation":"агат","sgula":"Благоприятен для просьб, касающихся женщин, и для пребывания в собрании царей.","shimush":"Час бездействия. Родившийся в этот час будет бездеятельным и будет иметь физический изъян."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":9,"number":69,"name":"ראה","planet":"Солнце","planetHeb":"חמה","symbol":"☉","angel":"Рафаэль","angelHeb":"רפאל","sefirah":"Тиферет","sefirahHeb":"ת״ת","amsh":"מש״א","color":"Зелёный","stone":"Ахлама","stoneHeb":"אחלמה","stoneTranslation":"аметист","sgula":"Благоприятен для любого дела и просьб о допуске к царям.","shimush":"Час бездействия."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":10,"number":70,"name":"יבמ","planet":"Венера","planetHeb":"נוגה","symbol":"♀","angel":"Анаэль","angelHeb":"ענאל","sefirah":"Нецах","sefirahHeb":"נצח","amsh":"מא״ש","color":"Красный и белый","stone":"Таршиш","stoneHeb":"תרשיש","stoneTranslation":"аквамарин / хризолит","sgula":"Благоприятен для любого дела и приобретения или введения чего-либо (הכנסה).","shimush":"Час благоприятен для любого дела. Родившийся в этот час будет врачом царей."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":11,"number":71,"name":"היי","planet":"Меркурий","planetHeb":"כוכב","symbol":"☿","angel":"Михаэль","angelHeb":"מיכאל","sefirah":"Ход","sefirahHeb":"הוד","amsh":"שא״מ","color":"Белый и красный","stone":"Шоам","stoneHeb":"שהם","stoneTranslation":"оникс / сардоникс / малахит","sgula":"Благоприятен для написания всего, чего пожелаешь.","shimush":"Час бездействия. Родившийся в этот час не будет ни добрым, ни злым."},{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","hour":12,"number":72,"name":"מומ","planet":"Луна","planetHeb":"לבנה","symbol":"☽","angel":"Гавриэль","angelHeb":"גבריאל","sefirah":"Йесод","sefirahHeb":"יסוד","amsh":"שמ״א","color":"Белый","stone":"Яшфе","stoneHeb":"ישפה","stoneTranslation":"яшма","sgula":"Благоприятен для расчётов, перемещений и поездок.","shimush":"Час бездействия. Родившийся в этот час будет удачливым вором."}];
const DAY_DETAILS={"2027-01-03":{"date":"2027-01-03","hebrewDate":"24 Тевета","weekday":"Воскресенье","sgula":"Особенно остерегаться злого глаза. Для защиты отделить цдаку.","sgulaFull":"Пусть хранит человек себя от всякой вещи. И знак для этого (Теhилим 74, 21): Да не возвратится угнетенный (דך) пристыженным. Гиматрия слова \"угнетенный\" (דך) равна 24. И в особенности нужно остерегаться в этот день злого глаза. И сгула, чтобы защититься от этого - отдели цдаку.","shorshei":"Утро благоприятно. По другой версии — весь день трудный. По ещё одной версии — ночь благоприятна для любых дел.","dream":"Перевернётся на веселье и радость. Примечание Диврей Халомот: сон исполнится в течение восьми дней и нужно увеличить молитвы ради этого сна."},"2027-01-04":{"date":"2027-01-04","hebrewDate":"25 Тевета","weekday":"Понедельник","sgula":"День неблагоприятен для дел. Если необходимо выполнить дело, читать четвёртый раздел Теhилим и отрывки 119-й главы по буквам своего имени, чтобы привлечь Хесед.","sgulaFull":"Не хорош этот день, чтобы делать в нём какое-либо дело. Вынужденный же делать какую-либо вещь в этот день, пусть читает четвёртый раздел Теhилим и разделы 119-ой главы Теhилим в соответствии с буквами своего имени. И таким образом привлечёшь к себе Хесед.","shorshei":"Весь день благоприятен. По другой версии — благоприятен для любых дел. По ещё одной версии — трудный день.","dream":"Близко – до 5-ти или до 10-ти дней придёт (т.е. исполнится) сон, но встань и помолись, чтобы перевернулся он на добро."},"2027-01-05":{"date":"2027-01-05","hebrewDate":"26 Тевета","weekday":"Вторник","sgula":"День благоприятен для любой работы. Сгула — читать книгу пророка Йоны; для облегчения тяжёлых родов, по источнику, дать цдаку.","sgulaFull":"Очень хорош для любой работы и знак этому слово \"и было\" (והיה), которое всегда в Торе сопровождает радостные события, и гиматрия его равна 26. И сгула в этот день читать книгу пророка Йоны, что мы читаем на афтару в Йом Киппур, и сгула для облегчения тяжелых родов дать цдаку в этот день, чтобы родился ребенок с миром.","shorshei":"Утро неблагоприятно.","dream":"Близко – до 5-ти или до 10-ти дней придёт (т.е. исполнится) сон, но встань и помолись, чтобы перевернулся он на добро."}};
const ZMANIM_SNAPSHOT=[{"date":"03.01.2027","rise":32489,"set":61157,"heb":"24 Тевета"},{"date":"04.01.2027","rise":32476,"set":61226,"heb":"25 Тевета"},{"date":"05.01.2027","rise":32460,"set":61298,"heb":"26 Тевета"}];
const CITY_LIST=[["Алматы",43.2389,76.8897,"Asia/Almaty"],["Антверпен",51.2194,4.4025,"Europe/Brussels"],["Атланта",33.749,-84.388,"America/New_York"],["Афула",32.6091,35.2892,"Asia/Jerusalem"],["Ашдод",31.8044,34.6553,"Asia/Jerusalem"],["Балтимор",39.2904,-76.6122,"America/New_York"],["Берегово",48.2051,22.6445,"Europe/Kyiv"],["Берлин",52.52,13.405,"Europe/Berlin"],["Беэр-Шева",31.252,34.7915,"Asia/Jerusalem"],["Бней-Брак",32.0833,34.8333,"Asia/Jerusalem"],["Бруклин",40.6782,-73.9442,"America/New_York"],["Будапешт",47.4979,19.0402,"Europe/Budapest"],["Варшава",52.2297,21.0122,"Europe/Warsaw"],["Вена",48.2082,16.3738,"Europe/Vienna"],["Владивосток",43.1155,131.8855,"Asia/Vladivostok"],["Гуанчжоу",23.1291,113.2644,"Asia/Shanghai"],["Денвер",39.7392,-104.9903,"America/Denver"],["Днепр",48.4647,35.0462,"Europe/Kyiv"],["Дубай",25.2048,55.2708,"Asia/Dubai"],["Иерусалим",31.7683,35.2137,"Asia/Jerusalem"],["Иршава",48.3123,23.0406,"Europe/Kyiv"],["Караганда",49.8161,73.1027,"Asia/Almaty"],["Кардифф",51.4816,-3.1791,"Europe/London"],["Кирьят-Моцкин",32.8371,35.0776,"Asia/Jerusalem"],["Кишинёв",47.0105,28.8638,"Europe/Chisinau"],["Корсунь-Шевченковский",49.41822,31.25174,"Europe/Kyiv"],["Краков",50.0647,19.945,"Europe/Warsaw"],["Краснодар",45.0355,38.9753,"Europe/Moscow"],["Лондон",51.5074,-0.1278,"Europe/London"],["Майами",25.7617,-80.1918,"America/New_York"],["Махачкала",42.9849,47.5047,"Europe/Moscow"],["Мещерское",55.285087,37.630885,"Europe/Moscow"],["Минск",53.9006,27.559,"Europe/Minsk"],["Москва",55.7558,37.6173,"Europe/Moscow"],["Натания",32.3215,34.8532,"Asia/Jerusalem"],["Ницца",43.7102,7.262,"Europe/Paris"],["Нови-Сад",45.2671,19.8335,"Europe/Belgrade"],["Нью-Йорк",40.7128,-74.006,"America/New_York"],["Оснабрюк",52.2799,8.0472,"Europe/Berlin"],["Петах-Тиква",32.084,34.8878,"Asia/Jerusalem"],["Пятихатки",48.40821,33.70919,"Europe/Kyiv"],["Рамат-Ган",32.0684,34.8248,"Asia/Jerusalem"],["Ришон ле-Цион",31.973,34.7925,"Asia/Jerusalem"],["Рокестерон",43.8747,7.0053,"Europe/Paris"],["Сан-Паулу",-23.5505,-46.6333,"America/Sao_Paulo"],["Санкт-Петербург",59.9343,30.3351,"Europe/Moscow"],["Саратов",51.54048,45.9901,"Europe/Saratov"],["Сиэтл",47.6062,-122.3321,"America/Los_Angeles"],["Стамбул",41.0082,28.9784,"Europe/Istanbul"],["Сумы",50.9077,34.7981,"Europe/Kyiv"],["Ташкент",41.2995,69.2401,"Asia/Tashkent"],["Тбилиси",41.7151,44.8271,"Asia/Tbilisi"],["Тверия",32.794,35.5332,"Asia/Jerusalem"],["Тель-Авив",32.0853,34.7818,"Asia/Jerusalem"],["Торревьеха",37.9787,-0.6822,"Europe/Madrid"],["Уссурийск",43.7973,131.9518,"Asia/Vladivostok"],["Феникс",33.4484,-112.074,"America/Phoenix"],["Хайфа",32.794,34.9896,"Asia/Jerusalem"],["Херсон",46.6354,32.6169,"Europe/Kyiv"],["Холон",32.0117,34.7748,"Asia/Jerusalem"],["Цфат",32.9646,35.496,"Asia/Jerusalem"],["Цюрих",47.3769,8.5417,"Europe/Zurich"],["Черкассы",49.4444,32.0598,"Europe/Kyiv"],["Штраусберг",52.5786,13.8878,"Europe/Berlin"],["Эль-Пуэрто-де-Санта-Мария",36.5939,-6.2326,"Europe/Madrid"],["Южно-Сахалинск",46.9591,142.738,"Asia/Sakhalin"]];
const CITIES=new Map(CITY_LIST.map(([name,lat,lon,zone])=>[name,{name,lat,lon,zone}]));
const DEFAULT_CITY="Саратов";
const CITY_KEY="beit-shimshon-divine-city";
let city=CITIES.get(DEFAULT_CITY);
try{const saved=localStorage.getItem(CITY_KEY);if(CITIES.has(saved))city=CITIES.get(saved);}catch(_){}
const inheritedCity=new URLSearchParams(window.location.search).get("city");
if(CITIES.has(inheritedCity)){
 city=CITIES.get(inheritedCity);
 try{localStorage.setItem(CITY_KEY,city.name)}catch(_){}
}

const pad=n=>String(n).padStart(2,"0");
let fmt,dayFmt;
const CLOCK_DAY=86400000;
const calculatedSolar=new Map();
function makeCityFormatters(){
 fmt=new Intl.DateTimeFormat("en-GB",{timeZone:city.zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
 dayFmt=new Intl.DateTimeFormat("ru-RU",{timeZone:city.zone,weekday:"long",year:"numeric",month:"long",day:"numeric"});
}
makeCityFormatters();
function dateFromSerial(serial){const d=new Date(serial*CLOCK_DAY);return {key:pad(d.getUTCDate())+"."+pad(d.getUTCMonth()+1)+"."+d.getUTCFullYear(),day:d.getUTCDay()};}
function localParts(now){
 const p=Object.fromEntries(fmt.formatToParts(now).map(x=>[x.type,x.value]));
 const serial=Date.UTC(+p.year,+p.month-1,+p.day)/CLOCK_DAY;
 const seconds=+p.hour*3600+ +p.minute*60+ +p.second;
 return {...dateFromSerial(serial),serial,seconds,instant:now.getTime()/1000};
}
function zoneOffset(now){
 const p=localParts(now);
 return Math.round((p.serial*86400+p.seconds-Math.floor(p.instant))/60);
}
function offsetText(now){
 const m=zoneOffset(now),a=Math.abs(m);
 return "UTC"+(m<0?"−":"+")+pad(Math.floor(a/60))+":"+pad(a%60);
}
// Преобразование локальной полуночи в абсолютное время по текущей зоне,
// а не по постоянному смещению UTC: это сохраняет корректность ночи при DST.
function localMidnight(serial){
 const wall=serial*CLOCK_DAY;let t=wall;
 for(let i=0;i<5;i++){const p=localParts(new Date(t));const next=t+(serial*86400-p.serial*86400-p.seconds)*1000;if(next===t)break;t=next;}
 return t;
}
const hebrewFmt=new Intl.DateTimeFormat("en-u-ca-hebrew",{timeZone:"UTC",day:"numeric",month:"long"});
const HEB_MONTHS={"Tishri":"Тишрея","Tishrei":"Тишрея","Heshvan":"Хешвана","Cheshvan":"Хешвана","Kislev":"Кислева","Tevet":"Тевета","Shevat":"Швата","Adar":"Адара","Adar I":"Адара I","Adar II":"Адара II","Nisan":"Нисана","Iyar":"Ияра","Sivan":"Сивана","Tamuz":"Тамуза","Tammuz":"Тамуза","Av":"Ава","Elul":"Элуля"};
function hebrewDate(serial){
 const p=Object.fromEntries(hebrewFmt.formatToParts(new Date(serial*CLOCK_DAY+12*3600000)).map(x=>[x.type,x.value]));
 return p.day+" "+(HEB_MONTHS[p.month]||p.month);
}
function dateKey(c){if(!c)return "";for(const x of [c.f,c.v]){if(x==null)continue;const s=String(x);let m=s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);if(m)return pad(+m[1])+"."+pad(+m[2])+"."+m[3];m=s.match(/Date\((\d+),(\d+),(\d+)/);if(m)return pad(+m[3])+"."+pad(+m[2]+1)+"."+m[1];m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[3]+"."+m[2]+"."+m[1];if(typeof x==="number"&&x>20000&&x<90000){const d=new Date(Date.UTC(1899,11,30)+Math.round(x)*86400000);return pad(d.getUTCDate())+"."+pad(d.getUTCMonth()+1)+"."+d.getUTCFullYear();}}return "";}
function timeSeconds(c){if(!c)return NaN;for(const x of [c.f,c.v]){if(x==null||x==="")continue;if(Array.isArray(x)&&x.length>=2){const [h,m,s=0]=x.map(Number);if(h>=0&&h<24&&m>=0&&m<60&&s>=0&&s<60)return h*3600+m*60+s;}if(typeof x==="number"&&x>=0&&x<1)return Math.round(x*86400);const s=String(x);let m=s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(!m){const d=s.match(/Date\(\d+,\d+,\d+,(\d+),(\d+)(?:,(\d+))?\)/);if(d)m=d;}if(m&&+m[1]<24&&+m[2]<60&&+(m[3]||0)<60)return +m[1]*3600+ +m[2]*60+ +(m[3]||0);}return NaN;}

function hms(s){s=Math.max(0,Math.round(s));return pad(Math.floor(s/3600))+":"+pad(Math.floor(s/60)%60)+":"+pad(s%60);}
function clockHms(s){return hms(((Math.round(s)%86400)+86400)%86400);}
function duration(s){s=Math.max(0,Math.round(s));return (s>=3600?Math.floor(s/3600)+" ч ":"")+Math.floor(s/60)%60+" мин "+pad(s%60)+" с";}
function clockSolarAltitude(time) {
  const rad = Math.PI / 180;
  const norm = n => ((n % 360) + 360) % 360;
  const t = (time / CLOCK_DAY + 2440587.5 - 2451545) / 36525;
  const L = norm(280.46646 + t * (36000.76983 + t * 0.0003032));
  const M = norm(357.52911 + t * (35999.05029 - 0.0001537 * t));
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const c = Math.sin(M * rad) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * M * rad) * (0.019993 - 0.000101 * t) + Math.sin(3 * M * rad) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const lambda = (L + c - 0.00569 - 0.00478 * Math.sin(omega * rad)) * rad;
  const epsilon0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const epsilon = (epsilon0 + 0.00256 * Math.cos(omega * rad)) * rad;
  const decl = Math.asin(Math.sin(epsilon) * Math.sin(lambda));
  const y = Math.tan(epsilon / 2) ** 2;
  const eq = 4 / rad * (y * Math.sin(2 * L * rad) - 2 * e * Math.sin(M * rad) +
    4 * e * y * Math.sin(M * rad) * Math.cos(2 * L * rad) -
    0.5 * y * y * Math.sin(4 * L * rad) - 1.25 * e * e * Math.sin(2 * M * rad));
  const utcMinutes = ((time % CLOCK_DAY + CLOCK_DAY) % CLOCK_DAY) / 60000;
  const hourAngle = ((((utcMinutes + eq + 4 * city.lon) % 1440 + 1440) % 1440) / 4 - 180) * rad;
  const lat = city.lat * rad;
  return Math.asin(Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(hourAngle)) / rad;
}

// Границы локального дня вычисляем в абсолютном UTC-времени.
// Высота −0.833333° учитывает радиус солнечного диска и среднюю рефракцию.
function clockCalculatedBounds(serial){
 const key=city.name+"|"+serial;
 if(calculatedSolar.has(key))return calculatedSolar.get(key);
 const horizon=-0.833333,start=localMidnight(serial),end=localMidnight(serial+1);
 let rise=null,set=null,prev=start,prevAbove=clockSolarAltitude(start)>=horizon;
 for(let t=Math.min(start+1800000,end);;t=Math.min(t+1800000,end)){
   const above=clockSolarAltitude(t)>=horizon;
   if(above!==prevAbove){
     let lo=prev,hi=t;
     for(let i=0;i<32;i++){const mid=(lo+hi)/2;if((clockSolarAltitude(mid)>=horizon)===above)hi=mid;else lo=mid;}
     const instant=(lo+hi)/2000;
     if(above&&rise===null)rise=instant;
     if(!above&&set===null)set=instant;
   }
   if(t===end)break;
   prev=t;prevAbove=above;
 }
 const result=Number.isFinite(rise)&&Number.isFinite(set)&&rise<set?{rise,set,approximate:true}:null;
 if(calculatedSolar.size>=20)calculatedSolar.clear();
 calculatedSolar.set(key,result);return result;
}
function boundsFor(serial,zmanim){
 // Таблица содержит зманим Саратова, для других городов она не применяется.
 if(city.name===DEFAULT_CITY){
   const z=zmanim.get(dateFromSerial(serial).key);
   if(z&&Number.isFinite(z.rise)&&Number.isFinite(z.set)&&z.set>z.rise){
     const start=localMidnight(serial)/1000;
     return {rise:start+z.rise,set:start+z.set,approximate:false};
   }
 }
 return clockCalculatedBounds(serial);
}

const zmanim=new Map(ZMANIM_SNAPSHOT.map(({date,...rest})=>[date,rest]));
const serialFor=iso=>Date.parse(iso+"T00:00:00Z")/CLOCK_DAY;
function intervalFor(card){
 const z=boundsFor(serialFor(card.date),zmanim);
 if(!z)return null;
 const len=(z.set-z.rise)/12;
 return {start:z.rise+(card.hour-1)*len,end:z.rise+card.hour*len,approximate:z.approximate};
}
function selectIndex(now=Date.now()){
 const eligible=DECK.map((card,index)=>({index,interval:intervalFor(card)})).filter(x=>x.interval);
 const available=eligible.find(x=>now/1000<x.interval.end);
 return available?available.index:eligible.length?eligible.at(-1).index:0;
}
const byId=id=>document.getElementById(id);
function put(id,value){byId(id).textContent=value}
function localTime(seconds){return new Intl.DateTimeFormat("ru-RU",{timeZone:city.zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(seconds*1000))}
const colorMap={"Зелёный":"#47a66b","Красный":"#b32633","Белый":"#f5f2e7","Чёрный":"#07090e","Голубой":"#68b7dd","Красный и белый":"linear-gradient(90deg,#b32633 0 50%,#f5f2e7 50%)","Белый и красный":"linear-gradient(90deg,#f5f2e7 0 50%,#b32633 50%)"};
const gems={"Одем":["#eb7474","#a20920","#411324"],"Питда":["#ffe082","#c99430","#644617"],"Барекет":["#9defba","#16944d","#16472d"],"Нофех":["#fb7c80","#7e1b31","#350e21"],"Сапир":["#75b4f2","#164fbb","#081d64"],"Яхалом":["#ffffff","#b8d5e5","#5d758c"],"Лешем":["#fff4c4","#e29752","#9164a2"],"Шево":["#efede7","#b39180","#634b4f"],"Ахлама":["#e3bcf7","#935dc1","#4b2d70"],"Таршиш":["#c0f6f4","#5cb9bf","#276e89"],"Шоам":["#a8b2b1","#393b45","#17191e"],"Яшфе":["#ee986b","#b4573d","#60362c"]};
let index=selectIndex(),side="front",manual=false;
function statusFor(card,now=Date.now()){
 const b=intervalFor(card);
 if(!b)return "Время восхода и захода недоступно";
 const t=now/1000;
 return t>=b.start&&t<b.end?"Текущий алахический час":t<b.start?"Предстоящий алахический час":"Прошедший алахический час";
}
function render(){
 const card=DECK[index],daily=DAY_DETAILS[card.date],b=intervalFor(card);
 put("deckDate",card.hebrewDate+" · "+card.weekday+", "+new Intl.DateTimeFormat("ru-RU",{timeZone:"UTC",day:"numeric",month:"long",year:"numeric"}).format(new Date(card.date+"T12:00:00Z")));
 put("counter",(index+1)+" / "+DECK.length);
 put("sideLabel",side==="front"?"Лицевая сторона":"Оборотная сторона");
 put("cardName",card.name);put("cardOrdinal","Имя № "+card.number);put("cardDate",card.hebrewDate+" · "+card.weekday);put("cardHour",card.hour+"-й дневной алахический час");
 put("daySgula",daily.sgula);put("hourSgula",card.sgula);
 put("planetSymbol",card.symbol);put("planetHeb",card.planetHeb);put("planet",card.planet);put("angelHeb",card.angelHeb);put("angel",card.angel);put("sefHeb",card.sefirahHeb);put("sef",card.sefirah);put("amsh",card.amsh);put("color",card.color);put("stone",card.stone+" — "+card.stoneTranslation);
 byId("swatch").style.background=colorMap[card.color]||"#aaa";
 const color=gems[card.stone]||gems["Яхалом"];
 color.forEach((v,i)=>byId("gem").style.setProperty("--gem"+i,v));
 put("backName",card.name);put("backOrdinal","Имя № "+card.number+" · "+card.hebrewDate);put("backHour",card.hour+"-й дневной алахический час");
 put("shimush",card.shimush);put("shorshei",daily.shorshei);
 const split=daily.dream.indexOf("Примечание Диврей Халомот:");
 put("dream",split<0?daily.dream:daily.dream.slice(0,split).trim());
 put("dreamNote",split<0?"":daily.dream.slice(split));
 byId("dreamNote").hidden=split<0;
 byId("front").hidden=side!=="front";byId("back").hidden=side!=="back";
 byId("cardSurface").dataset.side=side;
 byId("cardSurface").setAttribute("aria-label", "Имя № "+card.number+", "+card.hebrewDate+", "+card.hour+"-й дневной час, "+(side==="front"?"лицевая":"оборотная")+" сторона. Нажмите, чтобы перевернуть");
 byId("prev").disabled=index===0&&side==="front";byId("next").disabled=index===DECK.length-1&&side==="back";
 byId("hourSelect").value=String(index);
 put("interval",b?localTime(b.start)+" – "+localTime(b.end)+(b.approximate?" · расчёт":""):"—");
 put("status",statusFor(card));byId("status").classList.toggle("live",statusFor(card)==="Текущий алахический час");
 const future=DECK.some(c=>{const b=intervalFor(c);return b&&Date.now()/1000<b.end});
 byId("noFuture").hidden=future;
}
function choose(n,{user=true}={}){
 if(!Number.isInteger(n)||n<0||n>=DECK.length)return;
 index=n;side="front";if(user)manual=true;render();
}
function flip(){side=side==="front"?"back":"front";manual=true;render()}
function step(direction){
 const position=index*2+(side==="back"?1:0)+direction;
 if(position<0||position>=DECK.length*2)return;
 index=Math.floor(position/2);side=position%2?"back":"front";manual=true;render();
}
function init(){
 const citySelect=byId("citySelect");
 for(const [name] of CITY_LIST){const option=document.createElement("option");option.value=name;option.textContent=name;citySelect.append(option)}
 citySelect.value=city.name;
 function applyCity(name){
  const next=CITIES.get(name);if(!next||next===city)return;
  city=next;citySelect.value=city.name;makeCityFormatters();calculatedSolar.clear();
  try{localStorage.setItem(CITY_KEY,city.name)}catch(_){}
  try{const url=new URL(window.location.href);if(url.searchParams.has("city")){url.searchParams.set("city",city.name);window.history.replaceState(window.history.state,"",url.href)}}catch(_){}
  manual=false;choose(selectIndex(),{user:false});
 }
 citySelect.addEventListener("change",()=>applyCity(citySelect.value));
 const hourSelect=byId("hourSelect");
 const dayGroups=new Map();
 DECK.forEach((c,i)=>{let group=dayGroups.get(c.date);if(!group){group=document.createElement("optgroup");group.label=c.hebrewDate+" · "+c.weekday;hourSelect.append(group);dayGroups.set(c.date,group)}const o=document.createElement("option");o.value=String(i);o.textContent=c.hour+"-й час · "+c.name;group.append(o)});
 hourSelect.addEventListener("change",()=>choose(Number(hourSelect.value)));
 byId("prev").addEventListener("click",()=>step(-1));byId("next").addEventListener("click",()=>step(1));
 byId("current").addEventListener("click",()=>{manual=false;choose(selectIndex(),{user:false})});
 let start=null;
 const surface=byId("cardSurface");
 surface.addEventListener("pointerdown",e=>{if(e.isPrimary===false||e.button!==0)return;start={x:e.clientX,y:e.clientY,id:e.pointerId}});
 surface.addEventListener("pointerup",e=>{if(!start||e.pointerId!==start.id)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>=42&&Math.abs(dx)>Math.abs(dy)*1.25){step(dx<0?1:-1);return}if(Math.abs(dx)<9&&Math.abs(dy)<9)flip()});
 surface.addEventListener("pointercancel",()=>{start=null});
 surface.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")start=null});
 surface.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}else if(e.key==="ArrowLeft"){e.preventDefault();step(-1)}else if(e.key==="ArrowRight"){e.preventDefault();step(1)}});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(!manual)choose(selectIndex(),{user:false});else render()}});
 window.addEventListener("storage",e=>{if(e.key===CITY_KEY)applyCity(e.newValue)});
 window.addEventListener("pageshow",e=>{if(e.persisted){try{applyCity(localStorage.getItem(CITY_KEY))}catch(_){}}});
 render();
 setInterval(()=>{if(!manual&&index!==selectIndex())choose(selectIndex(),{user:false});else {put("status",statusFor(DECK[index]));byId("status").classList.toggle("live",statusFor(DECK[index])==="Текущий алахический час");byId("noFuture").hidden=DECK.some(c=>{const b=intervalFor(c);return b&&Date.now()/1000<b.end})}},15000);
 refreshZmanim();
}
async function refreshZmanim(){
 try{
 const q=new URLSearchParams({tqx:"out:json",sheet:"zmanim",range:"A1:P1000",headers:"1"});
 const r=await fetch("https://docs.google.com/spreadsheets/d/1OdL5dt4clO7dwMnTPfArrlmX7TuagNneSY5mKKYfRDo/gviz/tq?"+q,{cache:"no-store"});
 if(!r.ok)return;const m=(await r.text()).match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/);if(!m)return;
 const json=JSON.parse(m[1]);for(const row of json.table?.rows||[]){const c=row.c||[],key=dateKey(c[0]),rise=timeSeconds(c[6]),set=timeSeconds(c[15]);if(key&&Number.isFinite(rise)&&Number.isFinite(set)&&rise<set)zmanim.set(key,{rise,set,heb:c[1]?.f??c[1]?.v??""})}
 if(!manual)choose(selectIndex(),{user:false});else render();
 }catch(_){}
}
init();
