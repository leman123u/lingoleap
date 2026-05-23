import type { Deck, Language, QuizQuestion, VocabWord } from './types';

const GREETINGS: VocabWord[] = [
  {
    id: 'greet-001', category: 'greetings', level: 'beginner',
    english: 'Hello', azerbaijani: 'Salam', turkish: 'Merhaba', russian: 'Привет',
    pronunciation: { azerbaijani: 'sa-LAM', turkish: 'mer-HA-ba', russian: 'pri-VYET' },
    example: { english: 'Hello, how are you?', azerbaijani: 'Salam, necəsən?', turkish: 'Merhaba, nasılsın?', russian: 'Привет, как дела?' },
  },
  {
    id: 'greet-002', category: 'greetings', level: 'beginner',
    english: 'Good morning', azerbaijani: 'Sabahınız xeyir', turkish: 'Günaydın', russian: 'Доброе утро',
    pronunciation: { azerbaijani: 'sa-ba-HI-niz', turkish: 'gü-NAY-din', russian: 'DOB-ro-ye OO-tro' },
  },
  {
    id: 'greet-003', category: 'greetings', level: 'beginner',
    english: 'Good evening', azerbaijani: 'Axşamınız xeyir', turkish: 'İyi akşamlar', russian: 'Добрый вечер',
    pronunciation: { azerbaijani: 'akh-SHA-mi-niz', turkish: 'i-yi ak-SHAM-lar', russian: 'DOB-riy VYE-cher' },
  },
  {
    id: 'greet-004', category: 'greetings', level: 'beginner',
    english: 'Goodbye', azerbaijani: 'Sağolun', turkish: 'Güle güle', russian: 'До свидания',
    pronunciation: { azerbaijani: 'sa-OH-lun', turkish: 'gü-le gü-le', russian: 'do svi-DA-ni-ya' },
  },
  {
    id: 'greet-005', category: 'greetings', level: 'beginner',
    english: 'Thank you', azerbaijani: 'Təşəkkür edirəm', turkish: 'Teşekkür ederim', russian: 'Спасибо',
    pronunciation: { azerbaijani: 'teh-shek-KÜR', turkish: 'te-shek-KÜR', russian: 'spa-SI-bo' },
  },
  {
    id: 'greet-006', category: 'greetings', level: 'intermediate',
    english: 'Please', azerbaijani: 'Zəhmət olmasa', turkish: 'Lütfen', russian: 'Пожалуйста',
    pronunciation: { azerbaijani: 'ZEH-met ol-MA-sa', turkish: 'LÜUT-fen', russian: 'po-ZHA-luy-sta' },
  },
  {
    id: 'greet-007', category: 'greetings', level: 'beginner',
    english: 'Yes', azerbaijani: 'Bəli', turkish: 'Evet', russian: 'Да',
    pronunciation: { azerbaijani: 'BEH-li', turkish: 'e-VET', russian: 'da' },
  },
  {
    id: 'greet-008', category: 'greetings', level: 'beginner',
    english: 'No', azerbaijani: 'Xeyr', turkish: 'Hayır', russian: 'Нет',
    pronunciation: { azerbaijani: 'kheyr', turkish: 'ha-YIR', russian: 'nyet' },
  },
  {
    id: 'greet-009', category: 'greetings', level: 'intermediate',
    english: 'Sorry', azerbaijani: 'Bağışlayın', turkish: 'Özür dilerim', russian: 'Извините',
    pronunciation: { azerbaijani: 'ba-ghish-la-YIN', turkish: 'ö-ZÜR di-le-RIM', russian: 'iz-vi-NI-te' },
  },
  {
    id: 'greet-010', category: 'greetings', level: 'intermediate',
    english: 'How are you?', azerbaijani: 'Necəsən?', turkish: 'Nasılsın?', russian: 'Как дела?',
    pronunciation: { azerbaijani: 'ne-cheh-SEN', turkish: 'na-SIL-sin', russian: 'kak de-LA' },
  },
];

const NUMBERS: VocabWord[] = [
  { id: 'num-001', category: 'numbers', level: 'beginner', english: 'One', azerbaijani: 'Bir', turkish: 'Bir', russian: 'Один', pronunciation: { russian: 'o-DIN' } },
  { id: 'num-002', category: 'numbers', level: 'beginner', english: 'Two', azerbaijani: 'İki', turkish: 'İki', russian: 'Два', pronunciation: { russian: 'dva' } },
  { id: 'num-003', category: 'numbers', level: 'beginner', english: 'Three', azerbaijani: 'Üç', turkish: 'Üç', russian: 'Три', pronunciation: { azerbaijani: 'üch', turkish: 'üch', russian: 'tri' } },
  { id: 'num-004', category: 'numbers', level: 'beginner', english: 'Four', azerbaijani: 'Dörd', turkish: 'Dört', russian: 'Четыре', pronunciation: { azerbaijani: 'dörd', turkish: 'dört', russian: 'che-TI-re' } },
  { id: 'num-005', category: 'numbers', level: 'beginner', english: 'Five', azerbaijani: 'Beş', turkish: 'Beş', russian: 'Пять', pronunciation: { azerbaijani: 'besh', turkish: 'besh', russian: 'pyat' } },
  { id: 'num-006', category: 'numbers', level: 'intermediate', english: 'Six', azerbaijani: 'Altı', turkish: 'Altı', russian: 'Шесть', pronunciation: { azerbaijani: 'al-TI', turkish: 'al-TI', russian: 'shest' } },
  { id: 'num-007', category: 'numbers', level: 'intermediate', english: 'Seven', azerbaijani: 'Yeddi', turkish: 'Yedi', russian: 'Семь', pronunciation: { azerbaijani: 'yed-DI', turkish: 'ye-DI', russian: 'syem' } },
  { id: 'num-008', category: 'numbers', level: 'intermediate', english: 'Eight', azerbaijani: 'Səkkiz', turkish: 'Sekiz', russian: 'Восемь', pronunciation: { azerbaijani: 'SEK-kiz', turkish: 'se-KIZ', russian: 'VO-syem' } },
  { id: 'num-009', category: 'numbers', level: 'advanced', english: 'Nine', azerbaijani: 'Doqquz', turkish: 'Dokuz', russian: 'Девять', pronunciation: { azerbaijani: 'dok-KUZ', turkish: 'do-KUZ', russian: 'DYE-vyat' } },
  { id: 'num-010', category: 'numbers', level: 'advanced', english: 'Ten', azerbaijani: 'On', turkish: 'On', russian: 'Десять', pronunciation: { russian: 'DYE-syat' } },
];

const COLORS: VocabWord[] = [
  { id: 'col-001', category: 'colors', level: 'beginner', english: 'Red', azerbaijani: 'Qırmızı', turkish: 'Kırmızı', russian: 'Красный', pronunciation: { azerbaijani: 'kir-MI-zi', turkish: 'kir-MI-zi', russian: 'KRAS-niy' } },
  { id: 'col-002', category: 'colors', level: 'beginner', english: 'Blue', azerbaijani: 'Mavi', turkish: 'Mavi', russian: 'Синий', pronunciation: { russian: 'SI-niy' } },
  { id: 'col-003', category: 'colors', level: 'beginner', english: 'Green', azerbaijani: 'Yaşıl', turkish: 'Yeşil', russian: 'Зелёный', pronunciation: { azerbaijani: 'ya-SHIL', turkish: 'ye-SHIL', russian: 'ze-LYO-niy' } },
  { id: 'col-004', category: 'colors', level: 'beginner', english: 'Yellow', azerbaijani: 'Sarı', turkish: 'Sarı', russian: 'Жёлтый', pronunciation: { azerbaijani: 'sa-RI', turkish: 'sa-RI', russian: 'ZHOL-tiy' } },
  { id: 'col-005', category: 'colors', level: 'beginner', english: 'White', azerbaijani: 'Ağ', turkish: 'Beyaz', russian: 'Белый', pronunciation: { azerbaijani: 'agh', turkish: 'be-YAZ', russian: 'BYE-liy' } },
  { id: 'col-006', category: 'colors', level: 'beginner', english: 'Black', azerbaijani: 'Qara', turkish: 'Siyah', russian: 'Чёрный', pronunciation: { azerbaijani: 'ka-RA', turkish: 'si-YAH', russian: 'CHOR-niy' } },
  { id: 'col-007', category: 'colors', level: 'intermediate', english: 'Orange', azerbaijani: 'Narıncı', turkish: 'Turuncu', russian: 'Оранжевый', pronunciation: { azerbaijani: 'na-RIN-ji', turkish: 'tu-RUN-ju', russian: 'o-RAN-zhe-viy' } },
  { id: 'col-008', category: 'colors', level: 'intermediate', english: 'Purple', azerbaijani: 'Bənövşəyi', turkish: 'Mor', russian: 'Фиолетовый', pronunciation: { azerbaijani: 'be-nov-SHE-yi', russian: 'fi-o-LYE-to-viy' } },
  { id: 'col-009', category: 'colors', level: 'intermediate', english: 'Pink', azerbaijani: 'Çəhrayı', turkish: 'Pembe', russian: 'Розовый', pronunciation: { azerbaijani: 'cheh-ra-YI', turkish: 'PEM-be', russian: 'RO-zo-viy' } },
  { id: 'col-010', category: 'colors', level: 'advanced', english: 'Brown', azerbaijani: 'Qəhvəyi', turkish: 'Kahverengi', russian: 'Коричневый', pronunciation: { azerbaijani: 'keh-VEH-yi', turkish: 'kah-ve-REN-gi', russian: 'ko-RICH-ne-viy' } },
];

const FOOD: VocabWord[] = [
  { id: 'food-001', category: 'food', level: 'beginner', english: 'Water', azerbaijani: 'Su', turkish: 'Su', russian: 'Вода', pronunciation: { russian: 'vo-DA' } },
  { id: 'food-002', category: 'food', level: 'beginner', english: 'Bread', azerbaijani: 'Çörək', turkish: 'Ekmek', russian: 'Хлеб', pronunciation: { azerbaijani: 'cho-REK', turkish: 'ek-MEK', russian: 'khlyeb' } },
  { id: 'food-003', category: 'food', level: 'beginner', english: 'Meat', azerbaijani: 'Ət', turkish: 'Et', russian: 'Мясо', pronunciation: { azerbaijani: 'et', turkish: 'et', russian: 'MYA-so' } },
  { id: 'food-004', category: 'food', level: 'beginner', english: 'Tea', azerbaijani: 'Çay', turkish: 'Çay', russian: 'Чай', pronunciation: { azerbaijani: 'chay', turkish: 'chay', russian: 'chay' } },
  { id: 'food-005', category: 'food', level: 'beginner', english: 'Coffee', azerbaijani: 'Qəhvə', turkish: 'Kahve', russian: 'Кофе', pronunciation: { azerbaijani: 'keh-VEH', turkish: 'kah-VEH', russian: 'KO-fe' } },
  { id: 'food-006', category: 'food', level: 'intermediate', english: 'Milk', azerbaijani: 'Süd', turkish: 'Süt', russian: 'Молоко', pronunciation: { azerbaijani: 'süd', turkish: 'süt', russian: 'mo-lo-KO' } },
  { id: 'food-007', category: 'food', level: 'intermediate', english: 'Apple', azerbaijani: 'Alma', turkish: 'Elma', russian: 'Яблоко', pronunciation: { russian: 'YAB-lo-ko' } },
  { id: 'food-008', category: 'food', level: 'intermediate', english: 'Rice', azerbaijani: 'Düyü', turkish: 'Pirinç', russian: 'Рис', pronunciation: { azerbaijani: 'dü-YÜ', turkish: 'pi-RINCH', russian: 'ris' } },
  { id: 'food-009', category: 'food', level: 'intermediate', english: 'Egg', azerbaijani: 'Yumurta', turkish: 'Yumurta', russian: 'Яйцо', pronunciation: { russian: 'yay-TSO' } },
  { id: 'food-010', category: 'food', level: 'intermediate', english: 'Soup', azerbaijani: 'Şorba', turkish: 'Çorba', russian: 'Суп', pronunciation: { azerbaijani: 'SHOR-ba', turkish: 'CHOR-ba', russian: 'sup' } },
  { id: 'food-011', category: 'food', level: 'advanced', english: 'Fish', azerbaijani: 'Balıq', turkish: 'Balık', russian: 'Рыба', pronunciation: { azerbaijani: 'ba-LIK', turkish: 'ba-LIK', russian: 'RI-ba' } },
  { id: 'food-012', category: 'food', level: 'advanced', english: 'Cheese', azerbaijani: 'Pendir', turkish: 'Peynir', russian: 'Сыр', pronunciation: { azerbaijani: 'pen-DIR', turkish: 'pey-NIR', russian: 'sir' } },
];

const TRAVEL: VocabWord[] = [
  { id: 'trav-001', category: 'travel', level: 'beginner', english: 'Bus', azerbaijani: 'Avtobus', turkish: 'Otobüs', russian: 'Автобус', pronunciation: { russian: 'av-TO-bus' } },
  { id: 'trav-002', category: 'travel', level: 'beginner', english: 'Train', azerbaijani: 'Qatar', turkish: 'Tren', russian: 'Поезд', pronunciation: { azerbaijani: 'ka-TAR', russian: 'PO-yezd' } },
  { id: 'trav-003', category: 'travel', level: 'beginner', english: 'Left', azerbaijani: 'Sol', turkish: 'Sol', russian: 'Лево', pronunciation: { russian: 'LYE-vo' } },
  { id: 'trav-004', category: 'travel', level: 'beginner', english: 'Right', azerbaijani: 'Sağ', turkish: 'Sağ', russian: 'Право', pronunciation: { azerbaijani: 'sagh', turkish: 'sagh', russian: 'PRA-vo' } },
  { id: 'trav-005', category: 'travel', level: 'intermediate', english: 'Hotel', azerbaijani: 'Otel', turkish: 'Otel', russian: 'Гостиница', pronunciation: { russian: 'gos-TI-ni-tsa' } },
  { id: 'trav-006', category: 'travel', level: 'intermediate', english: 'Ticket', azerbaijani: 'Bilet', turkish: 'Bilet', russian: 'Билет', pronunciation: { russian: 'bi-LET' } },
  { id: 'trav-007', category: 'travel', level: 'intermediate', english: 'Where is...?', azerbaijani: 'Harada?', turkish: 'Nerede?', russian: 'Где?', pronunciation: { azerbaijani: 'ha-RA-da', turkish: 'ne-RE-de', russian: 'gdye' } },
  { id: 'trav-008', category: 'travel', level: 'intermediate', english: 'How much?', azerbaijani: 'Nə qədər?', turkish: 'Ne kadar?', russian: 'Сколько?', pronunciation: { azerbaijani: 'neh KE-der', turkish: 'ne ka-DAR', russian: 'SKOL-ko' } },
  { id: 'trav-009', category: 'travel', level: 'advanced', english: 'Airport', azerbaijani: 'Hava limanı', turkish: 'Havalimanı', russian: 'Аэропорт', pronunciation: { azerbaijani: 'ha-va li-MA-ni', turkish: 'ha-va-li-MA-ni', russian: 'a-e-ro-PORT' } },
  { id: 'trav-010', category: 'travel', level: 'advanced', english: 'Passport', azerbaijani: 'Pasport', turkish: 'Pasaport', russian: 'Паспорт', pronunciation: { russian: 'PAS-port' } },
];

const FAMILY: VocabWord[] = [
  { id: 'fam-001', category: 'family', level: 'beginner', english: 'Mother', azerbaijani: 'Ana', turkish: 'Anne', russian: 'Мама', pronunciation: { russian: 'MA-ma' } },
  { id: 'fam-002', category: 'family', level: 'beginner', english: 'Father', azerbaijani: 'Ata', turkish: 'Baba', russian: 'Папа', pronunciation: { russian: 'PA-pa' } },
  { id: 'fam-003', category: 'family', level: 'beginner', english: 'Friend', azerbaijani: 'Dost', turkish: 'Arkadaş', russian: 'Друг', pronunciation: { azerbaijani: 'dost', turkish: 'ar-ka-DASH', russian: 'drook' } },
  { id: 'fam-004', category: 'family', level: 'intermediate', english: 'Brother', azerbaijani: 'Qardaş', turkish: 'Erkek kardeş', russian: 'Брат', pronunciation: { azerbaijani: 'kar-DASH', turkish: 'er-KEK kar-DESH', russian: 'brat' } },
  { id: 'fam-005', category: 'family', level: 'intermediate', english: 'Sister', azerbaijani: 'Bacı', turkish: 'Kız kardeş', russian: 'Сестра', pronunciation: { azerbaijani: 'ba-JI', turkish: 'kiz kar-DESH', russian: 'ses-TRA' } },
  { id: 'fam-006', category: 'family', level: 'intermediate', english: 'Son', azerbaijani: 'Oğul', turkish: 'Oğul', russian: 'Сын', pronunciation: { azerbaijani: 'o-GHUL', turkish: 'o-GHUL', russian: 'sin' } },
  { id: 'fam-007', category: 'family', level: 'intermediate', english: 'Daughter', azerbaijani: 'Qız', turkish: 'Kız', russian: 'Дочь', pronunciation: { azerbaijani: 'kiz', turkish: 'kiz', russian: 'doch' } },
  { id: 'fam-008', category: 'family', level: 'intermediate', english: 'Child', azerbaijani: 'Uşaq', turkish: 'Çocuk', russian: 'Ребёнок', pronunciation: { azerbaijani: 'u-SHAK', turkish: 'cho-JUK', russian: 're-BYO-nok' } },
  { id: 'fam-009', category: 'family', level: 'advanced', english: 'Grandfather', azerbaijani: 'Baba', turkish: 'Büyükbaba', russian: 'Дедушка', pronunciation: { azerbaijani: 'ba-BA', turkish: 'bü-yük-BA-ba', russian: 'DYE-dush-ka' } },
  { id: 'fam-010', category: 'family', level: 'advanced', english: 'Grandmother', azerbaijani: 'Nənə', turkish: 'Büyükanne', russian: 'Бабушка', pronunciation: { azerbaijani: 'NE-ne', turkish: 'bü-yük-AN-ne', russian: 'BA-bush-ka' } },
];

const COMMON_PHRASES: VocabWord[] = [
  { id: 'phr-001', category: 'common_phrases', level: 'intermediate', english: 'I don\'t understand', azerbaijani: 'Başa düşmürəm', turkish: 'Anlamıyorum', russian: 'Я не понимаю', pronunciation: { azerbaijani: 'ba-sha düsh-mü-REM', turkish: 'an-la-MI-yo-rum', russian: 'ya ne po-ni-MA-yu' } },
  { id: 'phr-002', category: 'common_phrases', level: 'intermediate', english: 'I love you', azerbaijani: 'Seni sevərhim', turkish: 'Seni seviyorum', russian: 'Я тебя люблю', pronunciation: { azerbaijani: 'se-ni se-VER-im', turkish: 'se-ni se-vi-YO-rum', russian: 'ya te-BYA lyub-LYU' } },
  { id: 'phr-003', category: 'common_phrases', level: 'intermediate', english: 'What is your name?', azerbaijani: 'Adınız nədir?', turkish: 'Adınız ne?', russian: 'Как вас зовут?', pronunciation: { azerbaijani: 'a-di-NIZ ne-DIR', turkish: 'a-di-NIZ ne', russian: 'kak vas zo-VUT' } },
  { id: 'phr-004', category: 'common_phrases', level: 'intermediate', english: 'My name is...', azerbaijani: 'Adım...', turkish: 'Adım...', russian: 'Меня зовут...', pronunciation: { azerbaijani: 'a-DIM', turkish: 'a-DIM', russian: 'me-NYA zo-VUT' } },
  { id: 'phr-005', category: 'common_phrases', level: 'intermediate', english: 'Help!', azerbaijani: 'Kömək edin!', turkish: 'İmdat!', russian: 'Помогите!', pronunciation: { azerbaijani: 'kö-MEK e-DIN', turkish: 'im-DAT', russian: 'po-mo-GI-te' } },
  { id: 'phr-006', category: 'common_phrases', level: 'intermediate', english: 'I am hungry', azerbaijani: 'Ac oldum', turkish: 'Acıktım', russian: 'Я голоден', pronunciation: { azerbaijani: 'aj ol-DUM', turkish: 'a-JIK-tim', russian: 'ya GO-lo-den' } },
  { id: 'phr-007', category: 'common_phrases', level: 'intermediate', english: 'Good night', azerbaijani: 'Gecəniz xeyir', turkish: 'İyi geceler', russian: 'Спокойной ночи', pronunciation: { azerbaijani: 'ge-je-NIZ kheyir', turkish: 'i-yi ge-je-LER', russian: 'spo-KOY-noy NO-chi' } },
  { id: 'phr-008', category: 'common_phrases', level: 'advanced', english: 'Nice to meet you', azerbaijani: 'Tanış olduğumuza şadam', turkish: 'Tanıştığımıza memnun oldum', russian: 'Приятно познакомиться', pronunciation: { russian: 'pri-YAT-no poz-na-KO-mit-sya' } },
  { id: 'phr-009', category: 'common_phrases', level: 'advanced', english: 'Speak slowly', azerbaijani: 'Yavaş danışın', turkish: 'Yavaş konuşun', russian: 'Говорите медленно', pronunciation: { azerbaijani: 'ya-VASH da-ni-SHIN', turkish: 'ya-VASH ko-nu-SHUN', russian: 'go-vo-RI-te MYE-dlen-no' } },
  { id: 'phr-010', category: 'common_phrases', level: 'advanced', english: 'Welcome', azerbaijani: 'Xoş gəldiniz', turkish: 'Hoş geldiniz', russian: 'Добро пожаловать', pronunciation: { azerbaijani: 'khosh gel-di-NIZ', turkish: 'hosh gel-di-NIZ', russian: 'dob-RO po-ZHA-lo-vat' } },
];

export const DECKS: Deck[] = [
  { id: 'greetings',      name: 'Greetings',      category: 'greetings',      words: GREETINGS },
  { id: 'numbers',        name: 'Numbers',         category: 'numbers',        words: NUMBERS },
  { id: 'colors',         name: 'Colors',          category: 'colors',         words: COLORS },
  { id: 'food',           name: 'Food & Drinks',   category: 'food',           words: FOOD },
  { id: 'travel',         name: 'Travel',          category: 'travel',         words: TRAVEL },
  { id: 'family',         name: 'Family',          category: 'family',         words: FAMILY },
  { id: 'common_phrases', name: 'Common Phrases',  category: 'common_phrases', words: COMMON_PHRASES },
];

export const WORDS_BY_ID: Record<string, VocabWord> = Object.fromEntries(
  DECKS.flatMap(d => d.words).map(w => [w.id, w])
);

export function getDeckById(id: string): Deck | undefined {
  return DECKS.find(d => d.id === id);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateQuizQuestions(
  deck: Deck,
  fromLang: Language,
  toLang: Language,
  count = 10
): QuizQuestion[] {
  const words = shuffle(deck.words).slice(0, count);
  const allAnswers = deck.words.map(w => w[toLang]);

  return words.map(word => {
    const correct = word[toLang];
    const distractors = shuffle(
      allAnswers.filter(a => a !== correct)
    ).slice(0, 3);
    const options = shuffle([correct, ...distractors]);

    return {
      wordId: word.id,
      prompt: word[fromLang],
      correctAnswer: correct,
      options,
      fromLanguage: fromLang,
      toLanguage: toLang,
    };
  });
}
