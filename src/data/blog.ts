// Data: Legacy Blog Archive Index (39 Reconciled WordPress Posts)
// Stage 6E.18 — Reuses existing canonical /events/ and /teachings/ detail routes
// without duplicating article bodies or altering 308 legacy redirects.

export type BlogCategory =
  | 'Ashram & Yagnas'
  | 'Discourses & Study'
  | 'Reflections'
  | 'Publications';

export interface VMBlogPost {
  id: string;
  sourcePostId: number;
  slug: string;
  title: string;
  publishedDate: string;
  author: string;
  language: string;
  category: BlogCategory;
  legacyCategories: string[];
  tags: string[];
  excerpt: string;
  image: string;
  canonicalRoute: string;
  destinationType: 'event' | 'teaching';
  legacyUrl: string;
}

export const BLOG_CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Ashram & Yagnas',
  'Discourses & Study',
  'Reflections',
  'Publications',
];

export const blogPosts: VMBlogPost[] = [
  {
    "id": "blog-11546",
    "sourcePostId": 11546,
    "slug": "gita-janmashtami-camp-2026",
    "title": "Gita (Janmashtami) Camp 2026",
    "publishedDate": "2026-04-06",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "Vedanta Camp 2026 @ Vedanta Ashram, Indore A six days residential Janmastami (Gita) Camp is being organized at the Vedanta Ashram, Sudama Nagar, Indore. The Camp will be of five days...",
    "image": "/images/vmission/events/legacy/02.jpg",
    "canonicalRoute": "/events/gita-janmashtami-camp-2026/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-janmashtami-camp-2026/"
  },
  {
    "id": "blog-10410",
    "sourcePostId": 10410,
    "slug": "10410-2",
    "title": "VEDANTA SRAVAN SATRA",
    "publishedDate": "2024-05-29",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "Vedanta Shravana Satr by P. Guruji Swami Atmanandaji Saraswati @ Vedanta Ashram आश्रम में ‘शंकरदूत प्रशिक्षण कार्यक्रम’ शंकरदूत प्रशिक्षण वेदान्त आश्रम, इंदौर में दिनांक २६ मई २०२४ को...",
    "image": "",
    "canonicalRoute": "/teachings/vedanta-shravana-satra/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/10410-2/"
  },
  {
    "id": "blog-10429",
    "sourcePostId": 10429,
    "slug": "bal-samskar-shivir",
    "title": "Bal Samskar Shivir",
    "publishedDate": "2024-05-20",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "Bal Samskar Shivir by Poojya Guruji Swami Atmanandaji (Published in Vedanta Sandesh Jan 2023) बाल संस्कार शिविर समापन कार्यक्रम अतिथिगण का स्वागत वेदान्त आश्रम, इंदौर में पिछले एक सप्ताह...",
    "image": "/images/vmission/events/legacy/bv-inaug-1.jpg",
    "canonicalRoute": "/events/bal-samskar-shivir/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/bal-samskar-shivir/"
  },
  {
    "id": "blog-10192",
    "sourcePostId": 10192,
    "slug": "gita-camp-va",
    "title": "GITA CAMP @ VA",
    "publishedDate": "2023-11-27",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "Vedanta Camp 2022 @ Vedanta Ashram, Indore A six days residential Vedanta Camp on ‘Drig-Drishya Viveka is being organized at the Vedanta Ashram, Sudama Nagar, Indore, before Guru...",
    "image": "",
    "canonicalRoute": "/events/gita-camp-va/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-camp-va/"
  },
  {
    "id": "blog-9998",
    "sourcePostId": 9998,
    "slug": "gita-classes-va",
    "title": "Gita Classes @ VA",
    "publishedDate": "2023-05-03",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "Ashram",
      "News",
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "Gita Classes @ VA @ Vedanta Ashram, Indore वेदान्त आश्रम, इंदौर में पूज्य गुरुजी स्वामी आत्मानन्दजी द्वारा ‘श्रीमद्भगवद्गीता’ की शाङ्कर भाष्य के साथ कक्षाएं मङ्गलवार से शनिवार तक प्रति...",
    "image": "/images/vmission/events/legacy/Geeta-class-2023_1024x512.png",
    "canonicalRoute": "/events/gita-classes-va/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-classes-va/"
  },
  {
    "id": "blog-9950",
    "sourcePostId": 9950,
    "slug": "vedanta-sandesh-may-2023",
    "title": "Vedanta Sandesh May 2023",
    "publishedDate": "2023-05-03",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Publications",
    "legacyCategories": [
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "Vedanta Sandesh May 2023 Editor – Swamini Samatanandaji Vedanta Sandesh Our monthly newsletter and magazine contains inspiring and enlightening articles on Vedanta & Hinduism, and also...",
    "image": "",
    "canonicalRoute": "/teachings/vedanta-sandesh-may-2023/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/vedanta-sandesh-may-2023/"
  },
  {
    "id": "blog-9741",
    "sourcePostId": 9741,
    "slug": "vs-apr-2023",
    "title": "Vedanta Sandesh Apr 2023",
    "publishedDate": "2023-03-29",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Publications",
    "legacyCategories": [
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "Vedanta Sandesh Apr 2023 Editor – Swamini Samatanandaji Vedanta Sandesh Our monthly newsletter and magazine contains inspiring and enlightening articles on Vedanta & Hinduism, and also...",
    "image": "",
    "canonicalRoute": "/teachings/vs-apr-2023/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/vs-apr-2023/"
  },
  {
    "id": "blog-9163",
    "sourcePostId": 9163,
    "slug": "antifragility-sanyas",
    "title": "Antifragility & Sanyas",
    "publishedDate": "2023-03-06",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Reflections",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "Antifragility & Sanyas by Poojya Guruji Swami Atmanandaji (Published in Vedanta Sandesh Jan 2023) Antifragility & Sanyas The Antifragility Concept Antifragility is a concept introduced...",
    "image": "",
    "canonicalRoute": "/teachings/antifragility-sanyas/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/antifragility-sanyas/"
  },
  {
    "id": "blog-8508",
    "sourcePostId": 8508,
    "slug": "8508-2",
    "title": "Vedanta Camp 2022",
    "publishedDate": "2022-05-24",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News",
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "Vedanta Camp 2022 @ Vedanta Ashram, Indore A six days residential Vedanta Camp on ‘Drig-Drishya Viveka is being organized at the Vedanta Ashram, Sudama Nagar, Indore, before Guru...",
    "image": "/images/vmission/events/legacy/GuruPurnima-2022a.jpg",
    "canonicalRoute": "/events/8508-2/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/8508-2/"
  },
  {
    "id": "blog-5780",
    "sourcePostId": 5780,
    "slug": "ashram-parivar-yojna",
    "title": "ASHRAM_PARIVAR YOJNA",
    "publishedDate": "2021-01-15",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Reflections",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News",
      "Uncategorized"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Gita",
      "Meditation",
      "Religious"
    ],
    "excerpt": "ASHRAM PARIVAR YOJNA स्वामी आत्मानन्दजी सरस्वती वेदान्त आश्रम परिवार वेदान्त आश्रम के 25 वर्ष वेदान्त आश्रम, इन्दौर कि स्थापना की रजत जयंती पर आप सभी भक्तों एवं शिष्यों को शुभाशीष देते...",
    "image": "",
    "canonicalRoute": "/teachings/ashram-parivar-yojna/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/ashram-parivar-yojna/"
  },
  {
    "id": "blog-6490",
    "sourcePostId": 6490,
    "slug": "sampoorna-gita-gyana-mahayagna",
    "title": "SAMPOORNA GITA GYANA MAHAYAGNA",
    "publishedDate": "2020-12-28",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Gita",
      "Gita Pravachan"
    ],
    "excerpt": "DEC 2020 गीता महायज्ञ (Online) स्वामी आत्मानन्दजी सरस्वती GITA VIDEO PRAVACHAN PLAY LIST GITA PDF (Slokas with Meaning) ~ 21 दिनों के इस सम्पूर्ण भगवद-गीता के महायज्ञ का शुभारम्भ २५...",
    "image": "",
    "canonicalRoute": "/teachings/sampoorna-gita-gyana-mahayagna/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/sampoorna-gita-gyana-mahayagna/"
  },
  {
    "id": "blog-6293",
    "sourcePostId": 6293,
    "slug": "kathopanishad-gyana-yagna",
    "title": "SAMPOORNA KATHOPANISHAD GYANA YAGNA",
    "publishedDate": "2020-09-12",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Gita",
      "holistic living"
    ],
    "excerpt": "SEPT 2020 सम्पूर्ण कठोपनिषद ज्ञान यज्ञ (Online) स्वामी आत्मानन्दजी सरस्वती KATHOPANISHAD PLAY LIST KATHOPANISHAD CHANTING ~ ४६ दिनों के इस आगामी ज्ञान यज्ञ का शुभारम्भ १ सितम्बर से हुआ।...",
    "image": "",
    "canonicalRoute": "/teachings/kathopanishad-gyana-yagna/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/kathopanishad-gyana-yagna/"
  },
  {
    "id": "blog-6031",
    "sourcePostId": 6031,
    "slug": "shiva-mahimna-stotram",
    "title": "Shiva-Mahimna Stotram",
    "publishedDate": "2020-08-20",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Gita",
      "holistic living"
    ],
    "excerpt": "SHIVA_MAHIMNA STOTRAM (Online Satsang) : JULy 2020 SHIV MAHIMNA STOTRAM SWAMI ATMTNANDAJI SARASWATI शिव महिम्न: स्तोत्र यज्ञ गुरु पूर्णिमा के अगले दिन से सावन का पवित्र महीना प्रारम्भ...",
    "image": "",
    "canonicalRoute": "/teachings/shiva-mahimna-stotram/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/shiva-mahimna-stotram/"
  },
  {
    "id": "blog-5545",
    "sourcePostId": 5545,
    "slug": "hanumaan-chalisa",
    "title": "Hanuman Chalisa",
    "publishedDate": "2020-05-08",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Gita",
      "Hanuman Chalisa"
    ],
    "excerpt": "HANUMAN CHALISA (Online Satsang) : VA Channel Videos Hanuman Chalisa MAY 2020 Corona के प्रकोप से जहां चारो और Lockdown के चलते सत्संग प्रेमी इसे भगवान की कृपा देकः रहे हैं और उसका पूरा...",
    "image": "",
    "canonicalRoute": "/teachings/hanumaan-chalisa/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/hanumaan-chalisa/"
  },
  {
    "id": "blog-5212",
    "sourcePostId": 5212,
    "slug": "bg",
    "title": "Bhaja Govindam",
    "publishedDate": "2020-04-03",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "Ashram",
      "blog"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhaj Govindam",
      "Gita"
    ],
    "excerpt": "Bhaja Govindam (Online Satsang) : VA Channel Videos Vedanta Mission Talks on Bhaja Govindam by Pujya Guruji Swami Atmanandaji Saraswati, Vedanta Ashram, Indore. We have started this...",
    "image": "",
    "canonicalRoute": "/teachings/bg/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/bg/"
  },
  {
    "id": "blog-5104",
    "sourcePostId": 5104,
    "slug": "janmastami-vedanta-camp-2020",
    "title": "Janmastami Vedanta Camp 2020",
    "publishedDate": "2020-03-13",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Gita",
      "holistic living"
    ],
    "excerpt": "Vedanta Camp 2020 @ Vedanta Ashram, Indore A six days residential Janmastami (Vedanta) Camp is being organized at the Vedanta Ashram, Sudama Nagar, Indore. The Camp will be of five days...",
    "image": "/images/vmission/events/legacy/camp-20-2.png",
    "canonicalRoute": "/events/janmastami-vedanta-camp-2020/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/janmastami-vedanta-camp-2020/"
  },
  {
    "id": "blog-5095",
    "sourcePostId": 5095,
    "slug": "gita-gyana-yagna-lucknow-2",
    "title": "Gita Gyana Yagna, Lucknow",
    "publishedDate": "2020-03-12",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhagwad Gita",
      "Gita"
    ],
    "excerpt": "गीता ज्ञान यज्ञ, लखनऊ प्रवचन का विषय वेदान्त मिशन, लखनऊ द्वारा दि. २ से ९ मार्च तक पू. गुरूजी स्वामी आत्मानंदजी के गीता ज्ञान यज्ञ का आयोजन लखनऊ के लालबाग में स्थित हरि ॐ मंदिर में किया...",
    "image": "/images/vmission/events/legacy/10_640x480.png",
    "canonicalRoute": "/events/gita-gyana-yagna-lucknow-2/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyana-yagna-lucknow-2/"
  },
  {
    "id": "blog-5037",
    "sourcePostId": 5037,
    "slug": "sundarkand-monthly-satsang",
    "title": "Sundarkand Monthly Satsang",
    "publishedDate": "2020-02-24",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "23 Feb 2020 सुन्दरे सुन्दरी सीता, सुन्दरे सुन्दरी कथा। सुन्दरे सुन्दरी वार्ता, सुन्दरे किं न सुन्दरम् ।। सुन्दरकाण्ड मासिक सत्संग वेदांत आश्रम में दिनांक २३ फरवरी २०२० से पूज्य गुरूजी...",
    "image": "/images/vmission/events/legacy/10_640x427.png",
    "canonicalRoute": "/events/sundarkand-monthly-satsang/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/sundarkand-monthly-satsang/"
  },
  {
    "id": "blog-4930",
    "sourcePostId": 4930,
    "slug": "vedanta-camp-indore",
    "title": "Vedanta Camp, Indore",
    "publishedDate": "2020-02-22",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "२२ फरवरी २०२० वेदांत शिविर वेदांत आश्रम, इंदौर में दि. १६ से २१ फरवरी तक एक वेदांत शिविर का आयोजन किया गया। इस ‘शिविर हेतु लख़नऊ, मुंबई तथा अन्य शहरों से शिविरार्थियों ने भाग लिया। सभी...",
    "image": "/images/vmission/events/legacy/02-02_600x400_320x213.png",
    "canonicalRoute": "/events/vedanta-camp-indore/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/vedanta-camp-indore/"
  },
  {
    "id": "blog-4888",
    "sourcePostId": 4888,
    "slug": "love-nature",
    "title": "Love Nature",
    "publishedDate": "2020-02-10",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Reflections",
    "legacyCategories": [
      "blog"
    ],
    "tags": [],
    "excerpt": "10 Feb 2020 LOVE NATURE Avian Vibhooti’s God – The Creator God is the creator of the world, and the best way to appreciate the nature, knowledge & capacities of God is by looking at his...",
    "image": "",
    "canonicalRoute": "/teachings/love-nature/",
    "destinationType": "teaching",
    "legacyUrl": "https://www.vmission.org.in/love-nature/"
  },
  {
    "id": "blog-2983",
    "sourcePostId": 2983,
    "slug": "maha-shivratri-vedanta-camp-feb-2020",
    "title": "Maha Shivratri Vedanta Camp – Feb 2020",
    "publishedDate": "2020-02-08",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog"
    ],
    "tags": [
      "Camp",
      "Gita Ch - 7",
      "Ishavasya Upanishad",
      "Shivratri",
      "Vedanta Ashram"
    ],
    "excerpt": "Mahashivratri vedanta camp VEDANTA CAMP 16th to 21st Feb 2020 On 21st Feb Camp Conclusion & Mahashvratri Celebrations. Registration form A six days residential MAhashivratri (Vedanta)...",
    "image": "/images/vmission/events/legacy/ash-linga.jpg",
    "canonicalRoute": "/events/maha-shivratri-vedanta-camp-feb-2020/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/maha-shivratri-vedanta-camp-feb-2020/"
  },
  {
    "id": "blog-4841",
    "sourcePostId": 4841,
    "slug": "sundarkand-path-indore",
    "title": "Sundarkand Path, Indore",
    "publishedDate": "2020-01-20",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "19 Jan 2020 : After the completion of Monthly Hanuman Chalisa Satsangs, now in its place monthly Satsang on Sunderkand is being started – on the last Sunday of every month. Today on 19th...",
    "image": "/images/vmission/events/legacy/15_284x189.png",
    "canonicalRoute": "/events/sundarkand-path-indore/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/sundarkand-path-indore/"
  },
  {
    "id": "blog-4824",
    "sourcePostId": 4824,
    "slug": "gita-gyan-yagna-lucknow",
    "title": "Gita Gyan Yagna, Lucknow",
    "publishedDate": "2020-01-20",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News",
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "6th to 13th Jan वेदांत मिशन, लखनऊ के द्वारा 6 से 13 जनवर तक लखनऊ के ‘हरि ॐ मंदिर’ में पूज्य स्वामिनी समतानंदजी का गीता ज्ञान यज्ञ आयोजित हुआ। इस ज्ञान यज्ञ में पूज्य स्वामिनीजी ने...",
    "image": "/images/vmission/events/legacy/05_284x213.png",
    "canonicalRoute": "/events/gita-gyan-yagna-lucknow/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyan-yagna-lucknow/"
  },
  {
    "id": "blog-4791",
    "sourcePostId": 4791,
    "slug": "gita-gyana-yagna-vadodara",
    "title": "Gita Gyana Yagna, Vadodara",
    "publishedDate": "2020-01-15",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "5th to 11th Jan वड़ोदरा के सुभानपुर विस्तार में स्थित आत्मा-ज्योति आश्रम में पू. स्वामिनी अमितानंदजी के गीता ज्ञान यज्ञ का आयोजन दि. ५ से ११ जनवरी तक किया गया। इस यज्ञ में पू. स्वामिनीजी...",
    "image": "/images/vmission/events/legacy/12_284x213.png",
    "canonicalRoute": "/events/gita-gyana-yagna-vadodara/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyana-yagna-vadodara/"
  },
  {
    "id": "blog-4739",
    "sourcePostId": 4739,
    "slug": "anand-lahari",
    "title": "8th Anand-Lahari : 2019",
    "publishedDate": "2020-01-03",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Discourses & Study",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "ANAND-LAHARI 29th Dec 2019 ANAND-LAHARI Anand-Lahari is a Musical Fest Program organized by Indian Cultural Foundation to raise funds for its charitable work of propagating the message...",
    "image": "/images/vmission/events/legacy/IMG_8207_284x213.jpg",
    "canonicalRoute": "/events/anand-lahari/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/anand-lahari/"
  },
  {
    "id": "blog-4713",
    "sourcePostId": 4713,
    "slug": "gita-gyana-yagna-mumbai-2",
    "title": "Gita Gyana Yagna, Mumbai",
    "publishedDate": "2020-01-02",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News",
      "Uncategorized"
    ],
    "tags": [],
    "excerpt": "22nd to 28th Dec The winter GITA GYANA YAGNA of Poojya Guruji Sri Swami Atmanandaji at Mumbai was organized at Vivekananda Auditorium, inside the Ramakrishna Campus in Khar (W), Mumbai,...",
    "image": "/images/vmission/events/legacy/IMG_7735_284x213.jpg",
    "canonicalRoute": "/events/gita-gyana-yagna-mumbai-2/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyana-yagna-mumbai-2/"
  },
  {
    "id": "blog-4223",
    "sourcePostId": 4223,
    "slug": "hanuman-chalisa-gyan-yagna-samapan",
    "title": "Hanuman Chalisa Samapan & P. Guruji’s Birthday",
    "publishedDate": "2019-12-15",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram",
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "१५ दिसंबर 2019 : ६ वर्ष से अनवरत रूप से चल रहे हनुमान चालीसा ज्ञान यज्ञ का अंतिम प्रवचन दि. १५ दिसंबर २०१९ को वेदांत आश्रम, इंदौर में सायंकाल ६.३० बजे से प्रारम्भ हुआ। इस अनुष्ठान में...",
    "image": "/images/vmission/events/legacy/05_600x400.png",
    "canonicalRoute": "/events/hanuman-chalisa-gyan-yagna-samapan/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/hanuman-chalisa-gyan-yagna-samapan/"
  },
  {
    "id": "blog-4094",
    "sourcePostId": 4094,
    "slug": "anandlahari",
    "title": "Gita Gyan Yagna, Mumbai & Anand-Lahari",
    "publishedDate": "2019-12-14",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "blog"
    ],
    "tags": [],
    "excerpt": "गीता ज्ञान यज्ञ पूज्य गुरूजी स्वामी आत्मानंदजी वेदांत मिशन, मुंबई द्वारा पूज्य गुरूजी स्वामी आत्मानंदजी के ७ दिवसीय गीता ज्ञान यज्ञ का आरम्भ २२ दिसम्बर को सायं 6.45 बजे से खार में स्थित...",
    "image": "/images/vmission/events/legacy/ggymum-19-scaled.jpg",
    "canonicalRoute": "/events/anandlahari/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/anandlahari/"
  },
  {
    "id": "blog-3860",
    "sourcePostId": 3860,
    "slug": "gita-jayanti-gita-bhawan",
    "title": "Gita Jayanti @ Gita Bhawan",
    "publishedDate": "2019-12-07",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhagwad Gita",
      "Gita"
    ],
    "excerpt": "GITA JAYANTI @ GITA BHAWAN यज्ञ दान तप: कर्म पावनानि मनीषिणाम्।। इंदौर में स्थित गीता भवन में 62 वा गीता जयंती महोत्सव मनाया गया। इस समारोह में 7 नवंबर को पूज्य गुरुजी के प्रवचन का आयोजन...",
    "image": "/images/vmission/events/legacy/07_600x400.png",
    "canonicalRoute": "/events/gita-jayanti-gita-bhawan/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-jayanti-gita-bhawan/"
  },
  {
    "id": "blog-3797",
    "sourcePostId": 3797,
    "slug": "gita-jayanti-futi-kothi",
    "title": "Gita Jayanti – Futi Kothi",
    "publishedDate": "2019-12-06",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhagwad Gita",
      "Gita"
    ],
    "excerpt": "GITA JAYANTI @ AGRASEN DHAM 6th Nov 2019 ।। यतो धर्म: ततो जय:।। ६ दिसम्बर से इंदौर के पश्चिम क्षेत्र में स्थित अग्रसेन धाम (फूटी कोठी) में एक सप्ताह का २२ वां गीता जयंती समारोह का...",
    "image": "/images/vmission/events/legacy/22_600x451.png",
    "canonicalRoute": "/events/gita-jayanti-futi-kothi/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-jayanti-futi-kothi/"
  },
  {
    "id": "blog-3552",
    "sourcePostId": 3552,
    "slug": "visit-to-victoria-nature-park-bhavnagar",
    "title": "Visit to Victoria Nature Park @ Bhavnagar",
    "publishedDate": "2019-12-03",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Reflections",
    "legacyCategories": [
      "blog"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhagwad Gita",
      "Gita"
    ],
    "excerpt": "VICTORIA NATURE PARK BHAVNAGAR ABOUT : Bhavnagar is a lovely costal town of Gujarat, and has a flourishing business of Diamond Polishing and Ship-Breaking. The people are devoted and...",
    "image": "/images/vmission/events/legacy/01_600x450.png",
    "canonicalRoute": "/events/visit-to-victoria-nature-park-bhavnagar/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/visit-to-victoria-nature-park-bhavnagar/"
  },
  {
    "id": "blog-3356",
    "sourcePostId": 3356,
    "slug": "birding-gujrat",
    "title": "Vibhooti Darshan Yatra",
    "publishedDate": "2019-11-30",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Reflections",
    "legacyCategories": [
      "blog"
    ],
    "tags": [],
    "excerpt": "Vibhooti Darshan Yatra यो देव: खगरूपेण द्रुतं उड्डयते दिवि। नमस्तस्मै नमस्तस्मै नमस्तस्मै नमो नम: ।। जो आकाश में तेज गति से पक्षी रूपसे उड़ान भरता है, उन परमात्मा को हमारा बारम्बार...",
    "image": "/images/vmission/events/legacy/aDSCN4985_800x600_240x180.png",
    "canonicalRoute": "/events/birding-gujrat/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/birding-gujrat/"
  },
  {
    "id": "blog-3349",
    "sourcePostId": 3349,
    "slug": "satsang-bhavanagar",
    "title": "Satsang @ Bhavanagar",
    "publishedDate": "2019-11-30",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhagwad Gita",
      "Gita"
    ],
    "excerpt": "Satsang @ Bhavnagar 24 नवम्बर को पूज्य गुरूजी स्वामी श्री आत्मानंद सरस्वतीजी, आश्रम के महात्मा गण तथा अहमदाबाद के कुछ भक्तों के साथ भावनगर की यात्रा की। भावनगरके श्री केतन भाई दसाडियाने...",
    "image": "/images/vmission/events/legacy/05-1.jpg",
    "canonicalRoute": "/events/satsang-bhavanagar/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/satsang-bhavanagar/"
  },
  {
    "id": "blog-3253",
    "sourcePostId": 3253,
    "slug": "visit-to-statue-of-unity",
    "title": "Visit to Statue of Unity",
    "publishedDate": "2019-11-29",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Reflections",
    "legacyCategories": [
      "blog"
    ],
    "tags": [],
    "excerpt": "Statue of Unity एकता का स्मारक : २३ नवंबर को पूज्य गुरूजीने आश्रमके महात्मागण तथा गुजरात के कुछ भक्तों के साथ विश्व की सबसे ऊँची प्रतिमा स्टेचू ऑफ़ यूनिटी की मुलाकात की। १८२ मीटर ऊँची यह...",
    "image": "/images/vmission/events/legacy/13_800x600.png",
    "canonicalRoute": "/events/visit-to-statue-of-unity/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/visit-to-statue-of-unity/"
  },
  {
    "id": "blog-3135",
    "sourcePostId": 3135,
    "slug": "gita-gyana-yagna-ahmedabad-2",
    "title": "Gita Gyana Yagna, Ahmedabad",
    "publishedDate": "2019-11-28",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "गीता ज्ञान यज्ञ, अहमदाबाद – नवंबर २०१९ अहमदाबाद के मणिनगर विस्तार में स्थित रामकृष्ण सेवा केंद्र में पू. स्वामिनी अमितानंदजी के गीता ज्ञान यज्ञ का आयोजन किया गया। इस यज्ञ में पू....",
    "image": "/images/vmission/events/legacy/ggy-ab2.jpg",
    "canonicalRoute": "/events/gita-gyana-yagna-ahmedabad-2/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyana-yagna-ahmedabad-2/"
  },
  {
    "id": "blog-3094",
    "sourcePostId": 3094,
    "slug": "gita-gyana-yagna-ahmedabad",
    "title": "Gita Gyana Yagna, Ahmedabad",
    "publishedDate": "2019-11-28",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Uncategorized"
    ],
    "tags": [
      "Adi Sankarachary",
      "Adwait",
      "Arjun",
      "Bhagwad Gita",
      "Gita"
    ],
    "excerpt": "ગીતા જ્ઞાન યજ્ઞ, અમદાવાદ યજ્ઞસ્થાન : અમદાવાદ નાં મણિનગર વિસ્તાર માં સ્થિત રામકૃષ્ણ સેવા સમિતિ માં પૂજ્ય સ્વામીની અમિતાનંદજી નાં સાત દિવસીય ગીતા જ્ઞાન યજ્ઞ નું આયોજન તારીખ 16 થી 21...",
    "image": "/images/vmission/events/legacy/ggy-ab1.jpg",
    "canonicalRoute": "/events/gita-gyana-yagna-ahmedabad/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyana-yagna-ahmedabad/"
  },
  {
    "id": "blog-2926",
    "sourcePostId": 2926,
    "slug": "camp-conclusion",
    "title": "Camp Conclusion :",
    "publishedDate": "2019-11-15",
    "author": "Vedanta Mission",
    "language": "English",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "Ashram"
    ],
    "tags": [],
    "excerpt": "CAMP @ VEDANTA ASHRAM 24th Aug was the day of Sri Krishna Janmashtami and also the last day of the VEDANTA CAMP at Vedanta Ashram, Indore. The day started as usual with the Meditation...",
    "image": "/images/vmission/events/legacy/hcs-9.jpg",
    "canonicalRoute": "/events/camp-conclusion/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/camp-conclusion/"
  },
  {
    "id": "blog-2729",
    "sourcePostId": 2729,
    "slug": "hanumaan-chalisa-satsang",
    "title": "हनुमान चालीसा सत्संग  :",
    "publishedDate": "2019-11-13",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Discourses & Study",
    "legacyCategories": [
      "News"
    ],
    "tags": [],
    "excerpt": "अक्टूबर २०१९ हनुमान चालीसा का इस माह का सत्संग दिनांक २०/१० को वेदांत आश्रम, इंदौर में सायंकाल ६.३० बजे से प्रारम्भ हुआ। इसमें सर्व प्रथम रामायण मंडली द्वारा सुन्दर भजन प्रस्तुत करे गए,...",
    "image": "/images/vmission/events/legacy/hcs_0718-14.jpg",
    "canonicalRoute": "/events/hanumaan-chalisa-satsang/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/hanumaan-chalisa-satsang/"
  },
  {
    "id": "blog-331",
    "sourcePostId": 331,
    "slug": "gita-gyana-yagna-lucknow",
    "title": "Gita Gyana Yagna, Lucknow :",
    "publishedDate": "2019-11-13",
    "author": "Vedanta Mission",
    "language": "Bilingual (Hindi + English)",
    "category": "Ashram & Yagnas",
    "legacyCategories": [
      "blog",
      "News"
    ],
    "tags": [],
    "excerpt": "गीता ज्ञान यज्ञ, लखनऊ वेदान्त मिशन, लखनऊ द्वारा पू. स्वामिनी अमितानंदजी के गीता ज्ञान यज्ञ का आयोजन लखनऊ के लालबाग में स्थित हरि ॐ मंदिर में किया गया। इस यज्ञ में पू. स्वामिनीजी ने सायं...",
    "image": "/images/vmission/events/legacy/IMG_5598_1024x768.jpg",
    "canonicalRoute": "/events/gita-gyana-yagna-lucknow/",
    "destinationType": "event",
    "legacyUrl": "https://www.vmission.org.in/gita-gyana-yagna-lucknow/"
  }
];
