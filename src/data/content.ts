// Facts of the client: veon/client.json (W-F100..W-F107) and the client's homepage text (16.12.2026). Nothing invented.
export const FUTURE_NOTE = "Розділ у розробці";

export const phones = [
  { tel: "+380966900229", label: "+38 (096) 69-00-229" },
  { tel: "+380663237016", label: "+38 (066) 323-70-16" },
] as const;
export const email = "info@prichaldom.com.ua";
export const address = "вулиця Київська, 48, с. Хотянівка, Київська область, 07363";
export const hours = "щодня 07:00–22:00";
export const mapUrl = "https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJCczAVXfV1EARPOkPbo2m0PU";

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/prichaldomcomua/" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61589620711859" },
  { name: "TikTok", url: "https://www.tiktok.com/@prichaldomcomua" },
  { name: "YouTube", url: "https://www.youtube.com/@prichaldomcomua" },
] as const;

export const nav = [
  { href: "#houses", label: "Будинки" },
  { href: "#rooms", label: "Номери" },
  { href: "#banya", label: "Лазня" },
  { href: "#river", label: "Відпочинок" },
  { href: "#reviews", label: "Відгуки" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const houses = [
  { n: 1, name: "Будинок Люкс №1", title: "Соняшники", text: "Перший будиночок на нашій базі зустрічає соняшниками і практично живою природою.", alt: "Будинок Люкс №1: кімната з розписаною стіною із соняшниковим полем, ліжко, дерев'яні панелі" },
  { n: 2, name: "Будинок Люкс №2", title: "Небо й поле", text: "Другий будиночок має небесно-польовий дизайн. Він настільки живо поданий, що змусить вас його фотографувати.", alt: "Будинок Люкс №2: стіна з розписом неба й поля, блакитне ліжко" },
  { n: 3, name: "Будинок Люкс №3", title: "Дерево й річка", text: "Третій будиночок – деревний і спокійний. Якщо перші два грають кольором і деталями, цей говорить тишею річки, лісовим спокоєм і затишком.", alt: "Будинок Люкс №3: розпис із річковим краєвидом на стіні, дерев'яний інтер'єр" },
] as const;
export const houseMeta = "до 3 осіб · 1 кімната · 25 м²";
export const housePrice = "від 3 700 грн";

export const rooms = [
  { name: "Люкс 1", guests: "до 5", roomsCount: "2", area: "53 м²", price: "від 5 000 грн", note: "Найбільший, двокімнатний, на першому поверсі", alt: "Номер Люкс 1: світла вітальня-кухня з диваном" },
  { name: "Студіо Люкс 2", guests: "до 3", roomsCount: "1", area: "30 м²", price: "від 3 300 грн", note: "Вихід одразу в троянди", alt: "Номер Студіо Люкс 2" },
  { name: "Студіо Люкс 3", guests: "до 4", roomsCount: "1", area: "33 м²", price: "від 3 700 грн", note: "Взимку теплий, влітку прохолодний", alt: "Номер Студіо Люкс 3" },
  { name: "Люкс 4 з балконом", guests: "до 5", roomsCount: "2", area: "46 м² + 8 м²", price: "від 5 000 грн", note: "Балкон із краєвидом на ліс і річку", alt: "Номер Люкс 4 з балконом" },
  { name: "Студіо Люкс 5", guests: "до 3", roomsCount: "1", area: "25 м²", price: "від 3 300 грн", note: "Невеликий, але з прекрасним видом", alt: "Номер Студіо Люкс 5" },
  { name: "Студіо Люкс 6", guests: "до 3", roomsCount: "1", area: "25 м²", price: "від 3 300 грн", note: "На другому поверсі, панорама Десни й лісу", alt: "Номер Студіо Люкс 6" },
] as const;

// Verbatim from the Google reviews block of the client's homepage (author names as published).
export const reviews = [
  { author: "Олена Чекотун", text: "Особливо зачаровує картина на стіні. Спочатку думаєш, що це фотошпалера, а насправді це ручна робота!!! Справжній малюнок на стіні, шедевр автора!" },
  { author: "Irina Mel", text: "Окремо хочемо відзначити розташування: поруч чудовий піщаний пляж і неглибока Десна — ідеально для відпочинку з дітками." },
  { author: "Геннадий Минаков", text: "ВІдвідували неодноразово баню, найкращі рекомендації, чиста охайна і свіжа баня, приємні господарі, помірні ціни! Найкращі рекомендації." },
] as const;
