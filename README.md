# Монгол Wordle 🟩🟨⬛

Гараар хэрэгжүүлсэн **Hash Table** дээр ажилладаг монгол хэлний Wordle тоглоом. Hash table-ийн collision нь тоглоомын сэжүүр болдог.

▶️ **Тоглох:** https://raqanova.github.io/mongol-wordle/

![Тоглоомын дэлгэц](screenshots/gameplay.png)

## Онцлог
- **5017 үгтэй** монгол толь бичиг, **500** түгээмэл нууц үг
- **Нууц өнгө:** эхний 2 үсгийн өнгө харагдахгүй, зөвхөн сүүлийн 3 үсгийнх харагдана. Тоглоом дуусахад бүх өнгө ил гарна
- **Hash сэжүүр:** 2 оролдлогын үнээр нууц үгийн hash bucket болон тэнд collision болсон үгсийг харна
- Дэлгэц дээрх монгол гар, үсэг бүрийн өнгийг санадаг

## Хэрхэн тоглох
1. 5 үсэгтэй үг бичээд `Enter` дарна
2. Сүүлийн 3 үсэг өнгөөр будагдана:
   - 🟩 үсэг зөв, байрлал зөв
   - 🟨 үсэг үгэнд байгаа, байрлал буруу
   - ⬛ ийм үсэг үгэнд алга
3. 6 оролдлогоор нууц үгийг таа
4. Гацвал **Hash сэжүүр** ав: оролдлого 2-оор хасагдах ч нууц үгийн bucket-ийн үгс баруун талд гарна. Таасан буруу үг зураастай, зөв үг ногоон болно

## Өгөгдлийн бүтэц: Hash Table
`hashtable.js` → `HashTable` (separate chaining)
- `table` нь bucket-уудын массив, bucket бүр `{key, value}` объектуудын массив
- Hash функц: polynomial hash `h = h · 31 + charCode`, тэгээд `% capacity`
- `set`, `get`, `has`: дундаж **O(1)**. `keysInBucket`: тухайн bucket-ийн бүх түлхүүр

Нэг class-ийг **3 өөр зорилгоор** ашигласан:

| | `dict` | `keyColors` | `answerTable` |
|---|---|---|---|
| Зорилго | Үг толь бичигт байгаа эсэх | Гарын үсгийн өнгө | Hash сэжүүр |
| Түлхүүр → утга | үг → `true` | үсэг → өнгө | нууц үг → `true` |
| Элемент / Capacity | 5017 / 7919 | ≤35 / 37 | 500 / 9 |
| Collision | цөөн байх нь зорилго | цөөн | **олон байх нь зорилго** |

- **`dict`:** хамгийн урт chain нь 5 тул нэг шалгалт хамгийн ихдээ 5 харьцуулалт хийнэ (массивт 5017 хүртэл).
- **`answerTable`:** санаатайгаар жижиг хүснэгт тул bucket бүрт 46–71 үг ноогдоно. Collision болсон үгс сэжүүр болдог.
- **Capacity сонголт:** capacity нь `P = 31`-тэй ерөнхий хуваагчгүй байх ёстой.

## Ажиллуулах
```
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
```
`index.html`-ийг browser-т нээнэ. Hash table-ийн тест (Node.js):
```
node test_hashtable.js
```

## Файлууд
| Файл | Агуулга |
|---|---|
| `index.html` | Хуудасны бүтэц (цэс, самбар, сэжүүр) |
| `style.css` | Хэв маяг |
| `hashtable.js` | `HashTable` class |
| `words.js` | Үгийн сан (`ANSWERS`, `words`) |
| `game.js` | Тоглоомын логик |
| `test_hashtable.js` | Hash table-ийн тест |

## Үгийн сангийн эх сурвалж ба лиценз
`words.js` нь дараах эх сурвалжаас авсан 5 үсэгтэй үгсийг агуулна. Тэдгээр нь өөрсдийн лицензтэй:
- [MonWN v1.0.1](https://github.com/erdenebileg11/monwn): Монгол WordNet, МУИС Machine Intelligence Lab. CC BY-SA 4.0
- [UniMorph Khalkha Mongolian (khk)](https://github.com/unimorph/khk): Kh. Batsuren. CC BY-SA 3.0
- Hunspell Mongolian Dictionary 0.06: Санлигийн Бадрал, Доржготовын Батмөнх. GPL / LGPL

AI ашиглалт: үгийн сангийн цуглуулга, CSS-ийн санал, кодын шалгалтад Claude ашигласан.
