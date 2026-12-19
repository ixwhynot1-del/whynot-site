/* WhyNot Agency — ИИ-чат для сайта (демо-кейс).
   Подключение на любую страницу одной строкой:
     <script src="ai-chat-widget.js" defer></script>
   Необязательно: data-api="https://.../ai-chat"  data-bot="whynot|salon"  data-bottom="88" (отступ снизу, px)
   Открыть из кнопки: <button data-ai-open="salon">...</button>  или  WhyNotAI.open("salon")
   Открыть и сразу задать вопрос: <button data-ai-open="salon" data-ai-ask="Скільки коштує манікюр?">
   Ключ ИИ живёт только на сервере (Render), в этом файле его нет. Если сервер спит или недоступен,
   чат отвечает из готовых ответов ниже, поэтому демо работает всегда. */
(function () {
  "use strict";
  var me = document.currentScript || document.querySelector('script[src*="ai-chat-widget"]');
  var API = (me && me.getAttribute("data-api")) || "https://whynot-leadmap1.onrender.com/ai-chat";
  var START = (me && me.getAttribute("data-bot")) || "whynot";
  var BOTTOM = Number(me && me.getAttribute("data-bottom")) || 20;
  var TG = "https://t.me/Noybioyetttt";
  var ORIGIN_API = API.replace(/\/ai-chat.*$/, "");

  var UI = {
    uk: { open: "Запитати ІІ", ph: "Напишіть повідомлення…", send: "Надіслати", close: "Закрити", typing: "друкує…",
      wake: "ІІ прокидається, кілька секунд…", note: "Відповідає ІІ · може помилятися", lead: "✅ Заявку передано (демо)",
      want: {"strip": "Демо від WhyNot · Хочете такого собі?", "promo": "Це демо від WhyNot Agency 👋 Хочете такого ІІ-адміністратора для свого бізнесу? Він відповідає клієнтам 24/7 і передає заявки вам у Telegram.", "yes": "Хочу такого", "formH": "Залиште контакт, і Роман з WhyNot напише вам та покаже, як це працюватиме саме у вашому бізнесі. Без зобов’язань.", "fBiz": "Ваш бізнес (салон, СТО, клініка…)", "fCt": "Телефон або @нік у Telegram", "fSend": "Надіслати", "fOk": "Дякуємо! Роман напише вам найближчим часом 🙌", "fBad": "Вкажіть телефон або нік у Telegram 🙂", "fErr": "Не вдалося надіслати. Напишіть Роману напряму:", "orTg": "або одразу в Telegram"},
      sw: { whynot: "Спробувати демо: ІІ-адміністратор салону", salon: "Повернутись до консультанта WhyNot" },
      whynot: { t: "ІІ-консультант WhyNot", s: "онлайн · відповідає за секунди",
        hi: "Привіт! Я ІІ-консультант WhyNot 👋 Підкажу, який бот підійде вашому бізнесу, і назву ціни. Що у вас за бізнес?",
        chips: ["Скільки коштує бот?", "Що вміє ІІ-асистент?", "Хочу ІІ-чат на свій сайт"] },
      salon: { t: "Lumi Beauty · ІІ-адміністратор", s: "демо від WhyNot Agency",
        hi: "Вітаю в Lumi Beauty! Я ІІ-адміністратор салону. Підкажу ціни, майстрів і запишу вас. Що бажаєте?",
        chips: ["Скільки коштує манікюр?", "Хочу на стрижку завтра", "Ви працюєте в неділю?"] } },
    ru: { open: "Спросить ИИ", ph: "Напишите сообщение…", send: "Отправить", close: "Закрыть", typing: "печатает…",
      wake: "ИИ просыпается, пару секунд…", note: "Отвечает ИИ · может ошибаться", lead: "✅ Заявка передана (демо)",
      want: {"strip": "Демо от WhyNot · Хотите такого себе?", "promo": "Это демо от WhyNot Agency 👋 Хотите такого ИИ-администратора для своего бизнеса? Он отвечает клиентам 24/7 и передаёт заявки вам в Telegram.", "yes": "Хочу такого", "formH": "Оставьте контакт, и Роман из WhyNot напишет вам и покажет, как это будет работать именно в вашем бизнесе. Без обязательств.", "fBiz": "Ваш бизнес (салон, СТО, клиника…)", "fCt": "Телефон или @ник в Telegram", "fSend": "Отправить", "fOk": "Спасибо! Роман напишет вам в ближайшее время 🙌", "fBad": "Укажите телефон или ник в Telegram 🙂", "fErr": "Не получилось отправить. Напишите Роману напрямую:", "orTg": "или сразу в Telegram"},
      sw: { whynot: "Попробовать демо: ИИ-администратор салона", salon: "Вернуться к консультанту WhyNot" },
      whynot: { t: "ИИ-консультант WhyNot", s: "онлайн · отвечает за секунды",
        hi: "Привет! Я ИИ-консультант WhyNot 👋 Подскажу, какой бот подойдёт вашему бизнесу, и назову цены. Какой у вас бизнес?",
        chips: ["Сколько стоит бот?", "Что умеет ИИ-ассистент?", "Хочу ИИ-чат на свой сайт"] },
      salon: { t: "Lumi Beauty · ИИ-администратор", s: "демо от WhyNot Agency",
        hi: "Добро пожаловать в Lumi Beauty! Я ИИ-администратор салона. Подскажу цены, мастеров и запишу вас. Что желаете?",
        chips: ["Сколько стоит маникюр?", "Хочу на стрижку завтра", "Вы работаете в воскресенье?"] } },
    pl: { open: "Zapytaj AI", ph: "Napisz wiadomość…", send: "Wyślij", close: "Zamknij", typing: "pisze…",
      wake: "AI się budzi, kilka sekund…", note: "Odpowiada AI · może się mylić", lead: "✅ Zgłoszenie przekazane (demo)",
      want: {"strip": "Demo od WhyNot · Chcesz taki u siebie?", "promo": "To demo od WhyNot Agency 👋 Chcesz taką recepcję AI dla swojej firmy? Odpowiada klientom 24/7 i przekazuje zgłoszenia na Twój Telegram.", "yes": "Chcę taki", "formH": "Zostaw kontakt, a Roman z WhyNot napisze i pokaże, jak to zadziała w Twojej firmie. Bez zobowiązań.", "fBiz": "Twoja firma (salon, warsztat, klinika…)", "fCt": "Telefon lub @nick w Telegramie", "fSend": "Wyślij", "fOk": "Dziękujemy! Roman wkrótce się odezwie 🙌", "fBad": "Podaj telefon lub nick w Telegramie 🙂", "fErr": "Nie udało się wysłać. Napisz do Romana bezpośrednio:", "orTg": "albo od razu na Telegramie"},
      sw: { whynot: "Wypróbuj demo: AI-recepcja salonu", salon: "Wróć do konsultanta WhyNot" },
      whynot: { t: "Konsultant AI WhyNot", s: "online · odpowiada w kilka sekund",
        hi: "Cześć! Jestem konsultantem AI WhyNot 👋 Podpowiem, jaki bot pasuje do Twojej firmy, i podam ceny. Jaki masz biznes?",
        chips: ["Ile kosztuje bot?", "Co potrafi asystent AI?", "Chcę czat AI na swoją stronę"] },
      salon: { t: "Lumi Beauty · recepcja AI", s: "demo od WhyNot Agency",
        hi: "Witamy w Lumi Beauty! Jestem recepcją AI salonu. Podam ceny, specjalistów i zapiszę Cię. W czym mogę pomóc?",
        chips: ["Ile kosztuje manicure?", "Chcę się ostrzyc jutro", "Czy pracujecie w niedzielę?"] } },
    en: { open: "Ask AI", ph: "Type a message…", send: "Send", close: "Close", typing: "typing…",
      wake: "The AI is waking up, a few seconds…", note: "AI replies · may make mistakes", lead: "✅ Request sent (demo)",
      want: {"strip": "Demo by WhyNot · Want one for you?", "promo": "This is a demo by WhyNot Agency 👋 Want an AI receptionist like this for your business? It answers clients 24/7 and sends requests to your Telegram.", "yes": "I want one", "formH": "Leave your contact and Roman from WhyNot will message you and show how it would work for your business. No strings attached.", "fBiz": "Your business (salon, garage, clinic…)", "fCt": "Phone or Telegram @username", "fSend": "Send", "fOk": "Thank you! Roman will message you soon 🙌", "fBad": "Please add a phone or Telegram username 🙂", "fErr": "Couldn’t send. Message Roman directly:", "orTg": "or right away on Telegram"},
      sw: { whynot: "Try the demo: AI receptionist for a salon", salon: "Back to the WhyNot consultant" },
      whynot: { t: "WhyNot AI consultant", s: "online · replies in seconds",
        hi: "Hi! I’m the WhyNot AI consultant 👋 I’ll suggest which bot fits your business and tell you the prices. What’s your business?",
        chips: ["How much is a bot?", "What can the AI assistant do?", "I want an AI chat on my site"] },
      salon: { t: "Lumi Beauty · AI receptionist", s: "demo by WhyNot Agency",
        hi: "Welcome to Lumi Beauty! I’m the salon’s AI receptionist. I can tell you prices, our specialists and book you in. How can I help?",
        chips: ["How much is a manicure?", "Haircut tomorrow, please", "Are you open on Sunday?"] } }
  };

  /* Готовые ответы, если ИИ-сервер недоступен (сон Render, лимит, нет ключа) */
  var FB = {
    uk: { whynot: [[/ціна|коштує|скільки|прайс|вартість/i, "Онлайн-адміністратор у Telegram — $400 за запуск і $30/міс. ІІ-асистент (бот або чат на сайті) — $400 і $40–60/міс. Сайт з ІІ-асистентом — $600. Спершу безкоштовне демо, оплата тільки після запуску. Що у вас за бізнес?"],
        [/ші|ii|іі|ai|штучн|чат|сайт/i, "ІІ-асистент відповідає вашим клієнтам 24/7 своїми словами: знає послуги, ціни й правила, а коли клієнт готовий, бере контакт і передає заявку вам у Telegram. Ставимо на сайт як цей чат або в Telegram. $400 за запуск."]],
        wdef: "Дякую! Зараз я працюю в спрощеному режимі. Напишіть Роману в Telegram @Noybioyetttt, він відповість і назве точну ціну.",
      salon: [[/ціна|коштує|скільки|манікюр|стрижк|брови|вій|педикюр/i, "Манікюр з покриттям — 650 грн, без покриття — 400 грн, педикюр — 850 грн. Жіноча стрижка — від 600 грн, чоловіча — 450 грн, брови — 450 грн. Записати вас? Напишіть ім’я, телефон і зручний час."],
        [/неділ|субот|годин|працюєте|графік|коли/i, "Ми працюємо пн–сб з 9:00 до 20:00, у неділю з 10:00 до 18:00. Записати вас?"],
        [/запис|хочу|завтра|сьогодні|\+?\d{9,}/i, "Чудово! Напишіть, будь ласка, ім’я, телефон і зручний час, адміністратор підтвердить запис протягом 15 хвилин."]],
        sdef: "Я ІІ-адміністратор Lumi Beauty (демо). Підкажу ціни, графік і запишу вас. Що вас цікавить?" },
    ru: { whynot: [[/цен|стоит|сколько|прайс/i, "Онлайн-администратор в Telegram — $400 за запуск и $30/мес. ИИ-ассистент (бот или чат на сайте) — $400 и $40–60/мес. Сайт с ИИ-ассистентом — $600. Сначала бесплатное демо, оплата только после запуска. Какой у вас бизнес?"],
        [/ии|ai|искусств|нейро|чат|сайт/i, "ИИ-ассистент отвечает вашим клиентам 24/7 своими словами: знает услуги, цены и правила, а когда клиент готов, берёт контакт и передаёт заявку вам в Telegram. Ставим на сайт как этот чат или в Telegram. $400 за запуск."]],
        wdef: "Спасибо! Сейчас я работаю в упрощённом режиме. Напишите Роману в Telegram @Noybioyetttt, он ответит и назовёт точную цену.",
      salon: [[/цен|стоит|сколько|маникюр|стрижк|бров|ресниц|педикюр/i, "Маникюр с покрытием — 650 грн, без покрытия — 400 грн, педикюр — 850 грн. Женская стрижка — от 600 грн, мужская — 450 грн, брови — 450 грн. Записать вас? Напишите имя, телефон и удобное время."],
        [/воскрес|суббот|час|работаете|график|когда/i, "Мы работаем пн–сб с 9:00 до 20:00, в воскресенье с 10:00 до 18:00. Записать вас?"],
        [/запис|хочу|завтра|сегодня|\+?\d{9,}/i, "Отлично! Напишите, пожалуйста, имя, телефон и удобное время, администратор подтвердит запись в течение 15 минут."]],
        sdef: "Я ИИ-администратор Lumi Beauty (демо). Подскажу цены, график и запишу вас. Что вас интересует?" },
    pl: { whynot: [[/cen|koszt|ile/i, "Recepcja online w Telegramie — $400 za wdrożenie i $30/mies. Asystent AI (bot lub czat na stronie) — $400 i $40–60/mies. Strona z asystentem AI — $600. Najpierw darmowe demo, płatność dopiero po uruchomieniu. Jaki masz biznes?"],
        [/ai|sztuczn|czat|stron/i, "Asystent AI odpowiada Twoim klientom 24/7 własnymi słowami: zna usługi, ceny i zasady, a gdy klient jest gotowy, bierze kontakt i przekazuje zgłoszenie na Telegram. Na stronę jak ten czat albo do Telegrama. $400 za wdrożenie."]],
        wdef: "Dziękuję! Teraz działam w trybie uproszczonym. Napisz do Romana na Telegramie @Noybioyetttt, odpowie i poda dokładną cenę.",
      salon: [[/cen|koszt|ile|manicure|strzyż|brwi|rzęs|pedicure/i, "Manicure hybrydowy — 650 UAH, bez lakieru — 400 UAH, pedicure — 850 UAH. Strzyżenie damskie — od 600 UAH, męskie — 450 UAH, brwi — 450 UAH. Zapisać Cię? Podaj imię, telefon i godzinę."],
        [/niedziel|sobot|godzin|otwarte|kiedy/i, "Pracujemy pn–sb 9:00–20:00, w niedzielę 10:00–18:00. Zapisać Cię?"],
        [/zapis|chcę|jutro|dziś|\+?\d{9,}/i, "Świetnie! Podaj imię, telefon i dogodną godzinę, administrator potwierdzi wizytę w ciągu 15 minut."]],
        sdef: "Jestem recepcją AI Lumi Beauty (demo). Podam ceny, godziny i zapiszę Cię. Co Cię interesuje?" },
    en: { whynot: [[/price|cost|how much/i, "Online receptionist in Telegram — $400 to launch and $30/mo. AI assistant (bot or website chat) — $400 and $40–60/mo. Site with AI assistant — $600. Free demo first, payment only after launch. What’s your business?"],
        [/ai|artificial|chat|site|website/i, "The AI assistant answers your clients 24/7 in its own words: it knows your services, prices and rules, and when a client is ready it takes their contact and sends the request to your Telegram. On your site like this chat, or in Telegram. $400 to launch."]],
        wdef: "Thanks! I’m in simplified mode right now. Message Roman on Telegram @Noybioyetttt and he’ll reply with an exact price.",
      salon: [[/price|cost|how much|manicure|haircut|brow|lash|pedicure/i, "Gel manicure — 650 UAH, classic — 400 UAH, pedicure — 850 UAH. Women’s haircut — from 600 UAH, men’s — 450 UAH, brows — 450 UAH. Shall I book you? Send your name, phone and a time that suits you."],
        [/sunday|saturday|hours|open|when/i, "We’re open Mon–Sat 9:00–20:00 and Sunday 10:00–18:00. Shall I book you?"],
        [/book|want|tomorrow|today|\+?\d{9,}/i, "Great! Please send your name, phone and a convenient time, and the admin will confirm within 15 minutes."]],
        sdef: "I’m the Lumi Beauty AI receptionist (demo). I can share prices, hours and book you in. What would you like?" }
  };

  function lang() { var l = (document.documentElement.lang || "uk").slice(0, 2); return UI[l] ? l : "uk"; }
  function fallback(bot, text) {
    var f = FB[lang()], rules = bot === "salon" ? f.salon : f.whynot, def = bot === "salon" ? f.sdef : f.wdef;
    for (var i = 0; i < rules.length; i++) if (rules[i][0].test(text)) return rules[i][1];
    return def;
  }

  var css = "" +
    ".wnai-l{position:fixed;right:16px;z-index:9998;display:flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:0 18px 0 14px;height:52px;background:var(--accent,#0F6CB6);color:var(--accent-ink,#fff);font:600 15px/1 var(--body,system-ui,sans-serif);box-shadow:0 10px 30px -10px rgba(0,0,0,.45);cursor:pointer}" +
    ".wnai-l svg{width:22px;height:22px}.wnai-l .d{width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 3px rgba(61,220,132,.3)}" +
    ".wnai-p{position:fixed;right:16px;z-index:9999;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - 110px));display:none;flex-direction:column;background:var(--panel,#fff);color:var(--ink,#0D1B2A);border:1px solid var(--line,#D3DEE6);border-radius:20px;box-shadow:0 24px 60px -20px rgba(0,0,0,.5);overflow:hidden;font:400 15px/1.45 var(--body,system-ui,sans-serif)}" +
    ".wnai-p.on{display:flex}.wnai-h{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;border-bottom:1px solid var(--line,#D3DEE6)}" +
    ".wnai-a{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--accent,#0F6CB6);color:var(--accent-ink,#fff);font:600 13px var(--display,system-ui)}.wnai-a.s{background:#C2557A;color:#fff}" +
    ".wnai-h b{display:block;font-size:14px;line-height:1.2}.wnai-h small{color:var(--mute,#4B5E70);font-size:12px}" +
    ".wnai-x{margin-left:auto;border:0;background:transparent;color:var(--mute,#4B5E70);font-size:24px;line-height:1;width:40px;height:40px;border-radius:10px;cursor:pointer}" +
    ".wnai-m{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;background:var(--bg,#F1F5F8)}" +
    ".wnai-b{max-width:86%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;word-wrap:break-word}" +
    ".wnai-b.bot{align-self:flex-start;background:var(--panel,#fff);border:1px solid var(--line,#D3DEE6);border-bottom-left-radius:5px}" +
    ".wnai-b.me{align-self:flex-end;background:var(--bubble-me,#0F6CB6);color:var(--bubble-me-ink,#fff);border-bottom-right-radius:5px}" +
    ".wnai-b.sys{align-self:center;background:transparent;color:var(--mute,#4B5E70);font-size:13px;padding:2px 8px}" +
    ".wnai-c{display:flex;gap:6px;flex-wrap:wrap}.wnai-c button{border:1.5px solid var(--accent,#0F6CB6);color:var(--accent,#0F6CB6);background:transparent;border-radius:12px;padding:7px 11px;font:600 13px var(--body,system-ui);cursor:pointer;min-height:36px}" +
    ".wnai-sw{display:block;width:100%;border:0;border-top:1px solid var(--line,#D3DEE6);background:var(--panel2,#E7EEF3);color:var(--accent,#0F6CB6);font:600 13px var(--body,system-ui);padding:10px;cursor:pointer;min-height:40px}" +
    ".wnai-pr{display:none;width:100%;border:0;border-bottom:1px solid var(--line,#D3DEE6);background:#FFF4EC;color:#B4471A;font:600 12.5px var(--body,system-ui);padding:8px 12px;cursor:pointer;text-align:left}.wnai-pr.on{display:block}.wnai-pr:hover{background:#FFE9DA}" +
    ".wnai-w{align-self:stretch;background:#FFF4EC;border:1px solid #F5C9A9;border-radius:14px;padding:11px 12px;display:flex;flex-direction:column;gap:8px;color:#3A2418;font-size:14px}.wnai-w p{margin:0}" +
    ".wnai-w button{align-self:flex-start;border:0;border-radius:10px;background:#E8692B;color:#fff;font:600 14px var(--body,system-ui);padding:9px 14px;min-height:40px;cursor:pointer}.wnai-w button:disabled{opacity:.6}" +
    ".wnai-w input{border:1px solid #F0BE9B;background:#fff;color:#1B1B1B;border-radius:10px;padding:0 11px;height:42px;font:inherit;font-size:16px;min-width:0}" +
    ".wnai-w a{color:#B4471A;font-size:13px;font-weight:600}.wnai-w .e{color:#B42318;font-size:13px}" +
    ".wnai-f{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,#D3DEE6);background:var(--panel,#fff)}" +
    ".wnai-f input{flex:1;min-width:0;border:1px solid var(--line,#D3DEE6);background:var(--bg,#F1F5F8);color:inherit;border-radius:12px;padding:0 12px;height:44px;font:inherit;font-size:16px}" +
    ".wnai-f button{border:0;border-radius:12px;background:var(--accent,#0F6CB6);color:var(--accent-ink,#fff);width:44px;height:44px;cursor:pointer;display:grid;place-items:center}" +
    ".wnai-f button:disabled{opacity:.5}.wnai-n{font-size:11px;color:var(--mute,#4B5E70);text-align:center;padding:0 10px 8px;background:var(--panel,#fff)}" +
    "@media (max-width:480px){.wnai-p{right:8px;left:8px;width:auto;height:calc(100vh - 100px)}.wnai-l .t{display:none}.wnai-l{padding:0 15px}}";

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  var SEND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var L = document.createElement("button"); L.className = "wnai-l"; L.type = "button";
  var P = document.createElement("div"); P.className = "wnai-p"; P.setAttribute("role", "dialog");
  L.style.bottom = BOTTOM + "px"; P.style.bottom = (BOTTOM + 64) + "px"; P.style.maxHeight = "calc(100vh - " + (BOTTOM + 80) + "px)";
  P.innerHTML = '<div class="wnai-h"><div class="wnai-a">AI</div><div><b></b><small></small></div><button class="wnai-x" type="button">&times;</button></div><button class="wnai-pr" type="button"></button>' +
    '<div class="wnai-m" aria-live="polite"></div><button class="wnai-sw" type="button"></button>' +
    '<form class="wnai-f"><input type="text" maxlength="500" autocomplete="off"><button type="submit">' + SEND + '</button></form><div class="wnai-n"></div>';
  document.body.appendChild(L); document.body.appendChild(P);
  var $ = function (s) { return P.querySelector(s); };
  var box = $(".wnai-m"), inp = $("input"), btn = $(".wnai-f button");

  var bot = START, hist = { whynot: [], salon: [] }, busy = false, woke = false;
  var want = 0;   // 0 — ничего, 1 — показали предложение, 2 — открыта форма, 3 — заявка отправлена

  /* «Хочу такого асистента»: гость демо-салона становится лидом WhyNot (заявка Роману в Telegram с пометкой) */
  function wantCard() {
    var old = box.querySelector(".wnai-w"); if (old) old.remove();
    if (bot !== "salon" || !want) return;
    var w = UI[lang()].want, c = document.createElement("div"); c.className = "wnai-w";
    var p = document.createElement("p"); c.appendChild(p);
    if (want === 3) { p.textContent = w.fOk; }
    else if (want === 1) {
      p.textContent = w.promo;
      var y = document.createElement("button"); y.type = "button"; y.textContent = w.yes;
      y.onclick = function () { want = 2; track("AI chat want open"); wantCard(); var f = box.querySelector(".wnai-w input"); f && f.focus(); };
      c.appendChild(y);
    } else {
      p.textContent = w.formH;
      var biz = document.createElement("input"), ct = document.createElement("input"), s = document.createElement("button"), e = document.createElement("div"), a = document.createElement("a");
      biz.placeholder = w.fBiz; biz.maxLength = 150; biz.setAttribute("aria-label", w.fBiz);
      ct.placeholder = w.fCt; ct.maxLength = 100; ct.setAttribute("aria-label", w.fCt); ct.autocomplete = "tel";
      s.type = "button"; s.textContent = w.fSend; e.className = "e";
      a.href = TG; a.target = "_blank"; a.rel = "noopener"; a.textContent = w.orTg + " @Noybioyetttt";
      var go = function () {
        var v = ct.value.trim(); e.textContent = "";
        if (v.replace(/[^\da-zа-яіїєґ@]/gi, "").length < 4) { e.textContent = w.fBad; ct.focus(); return; }
        s.disabled = true;
        fetch(API, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ want: 1, from: "salon", biz: biz.value.trim(), contact: v, msgs: hist.salon.filter(function (m) { return m.role === "user"; }).length }) })
          .then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return {}; })
          .then(function (j) {
            if (j && j.ok) { want = 3; track("AI chat want sent"); wantCard(); paint(); }
            else { s.disabled = false; e.textContent = w.fErr; a.textContent = "Telegram @Noybioyetttt"; }
          });
      };
      s.onclick = go;
      [biz, ct].forEach(function (i) { i.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); i === biz ? ct.focus() : go(); } }; });
      c.appendChild(biz); c.appendChild(ct); c.appendChild(s); c.appendChild(e); c.appendChild(a);
    }
    box.appendChild(c); box.scrollTop = box.scrollHeight;
  }

  function bubble(cls, text) { var d = document.createElement("div"); d.className = "wnai-b " + cls; d.textContent = text; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }
  function chips(list) {
    var c = document.createElement("div"); c.className = "wnai-c";
    list.forEach(function (t) { var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = function () { c.remove(); ask(t); }; c.appendChild(b); });
    box.appendChild(c);
  }
  function paint() {
    var u = UI[lang()], p = u[bot];
    L.innerHTML = '<span class="d"></span>' + ICON + '<span class="t">' + u.open + "</span>"; L.setAttribute("aria-label", u.open);
    $(".wnai-h b").textContent = p.t; $(".wnai-h small").textContent = p.s;
    $(".wnai-a").textContent = bot === "salon" ? "LB" : "AI"; $(".wnai-a").className = "wnai-a" + (bot === "salon" ? " s" : "");
    $(".wnai-x").setAttribute("aria-label", u.close);
    $(".wnai-pr").textContent = u.want.strip + " →"; $(".wnai-pr").className = "wnai-pr" + (bot === "salon" && want !== 3 ? " on" : ""); $(".wnai-sw").textContent = u.sw[bot];
    inp.placeholder = u.ph; btn.setAttribute("aria-label", u.send); $(".wnai-n").textContent = u.note;
    P.setAttribute("aria-label", p.t);
  }
  function render() {
    box.innerHTML = ""; var p = UI[lang()][bot];
    bubble("bot", p.hi);
    hist[bot].forEach(function (m) { bubble(m.role === "user" ? "me" : "bot", m.content); });
    if (!hist[bot].length) chips(p.chips);
    wantCard();
  }
  function wake() { if (woke) return; woke = true; try { fetch(ORIGIN_API + "/health", { mode: "no-cors" }).catch(function () { }); } catch (e) { } }
  function track(n) { try { window.plausible && plausible(n, { props: { bot: bot } }); } catch (e) { } }

  function ask(text) {
    text = String(text || "").trim(); if (!text || busy) return;
    var b0 = bot, u = UI[lang()]; var oc = box.querySelector(".wnai-c"); if (oc) oc.remove();
    hist[b0].push({ role: "user", content: text }); bubble("me", text);
    if (hist[b0].length === 1) track("AI chat message");
    busy = true; btn.disabled = true;
    var t = bubble("bot", u.typing), slow = setTimeout(function () { t.textContent = u.wake; }, 6000);
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { ctl && ctl.abort(); }, 45000);
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bot: b0, messages: hist[b0].slice(-12) }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .catch(function () { return {}; })
      .then(function (j) {
        clearTimeout(slow); clearTimeout(to);
        var reply = j && j.reply ? j.reply : fallback(b0, text);
        hist[b0].push({ role: "assistant", content: reply });
        if (bot === b0) { t.textContent = reply; if (j && j.lead) { bubble("sys", u.lead); track("AI chat lead"); }
          if (b0 === "salon" && !want && hist.salon.length >= 4) { want = 1; track("AI chat want shown"); }
          if (b0 === "salon" && want) wantCard();
          box.scrollTop = box.scrollHeight; }
        busy = false; btn.disabled = false; if (P.classList.contains("on")) inp.focus();
      });
  }

  function open(which) {
    if (which && UI.uk[which]) bot = which;
    paint(); render(); P.classList.add("on"); L.setAttribute("aria-expanded", "true"); wake();
    track("AI chat open"); setTimeout(function () { inp.focus(); }, 50);
  }
  function close() { P.classList.remove("on"); L.setAttribute("aria-expanded", "false"); L.focus(); }

  L.onclick = function () { P.classList.contains("on") ? close() : open(); };
  $(".wnai-x").onclick = close;
  $(".wnai-pr").onclick = function () { if (want < 2) want = 2; track("AI chat want open"); wantCard(); var f = box.querySelector(".wnai-w input"); f && f.focus(); };
  $(".wnai-sw").onclick = function () { bot = bot === "salon" ? "whynot" : "salon"; paint(); render(); };
  $(".wnai-f").onsubmit = function (e) { e.preventDefault(); var v = inp.value; inp.value = ""; ask(v); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && P.classList.contains("on")) close(); });
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("[data-ai-open]"); if (a) { e.preventDefault(); open(a.getAttribute("data-ai-open") || "whynot"); var q = a.getAttribute("data-ai-ask"); if (q) ask(q); } });
  new MutationObserver(function () { paint(); if (P.classList.contains("on")) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  paint();
  window.WhyNotAI = { open: open, close: close, ask: ask };
})();
