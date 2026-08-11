import { Playlist, Track } from '../types';

export const ALL_TRACKS: Track[] = [
  {
    id: 'track-1',
    title: 'Shri Hanuman Chalisa (श्री हनुमान चालीसा)',
    artist: 'Hariharan & Gulshan Kumar',
    category: 'bhajan',
    youtubeId: 'AETFvQor8Bw',
    duration: 580,
    deity: 'Lord Hanuman',
    cassetteColor: 'saffron',
    side: 'A',
    lyrics: {
      hindi: [
        "॥ दोहा ॥",
        "श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि ।",
        "बरनउँ रघुबर बिमल जसु जो दायकु फल चारि ॥",
        "बुद्धिहीन तनु जानिके सुमिरौ पवन-कुमार ।",
        "बल बुधि बिद्या देहु मोहिं हरहु कलेस बिकार ॥",
        "॥ चौपाई ॥",
        "जय हनुमान ज्ञान गुन सागर । जय कपीस तिहुँ लोक उजागर ॥1॥",
        "राम दूत अतुलित बल धामा । अंजनि-पुत्र पवनसुत नामा ॥2॥",
        "महाबीर बिक्रम बजरंगी । कुमति निवार सुमति के संगी ॥3॥",
        "कंचन बरन बिराज सुबेसा । कानन कुंडल कुंचित केसा ॥4॥",
        "हाथ बज्र ओ ध्वजा बिराजै । काँधे मूँज जनेऊ साजै ॥5॥",
        "संकर सुवन केसरी नंदन । तेज प्रताप महा जग बन्दन ॥6॥",
        "विद्यावान गुनी अति चातुर । राम काज करिबे को आतुर ॥7॥",
        "प्रभु चरित्र सुनिबे को रसिया । राम लखन सीता मन बसिया ॥8॥"
      ],
      english: [
        "Shri Guru Charan Saroj Raj, Nij Manu Mukuru Sudhari |",
        "Baranau Raghuvar Bimal Jasu, Jo Dayaku Phal Chari ||",
        "Budhi Heen Tanu Janike, Sumirau Pavan-Kumar |",
        "Bal Buddhi Vidya Dehu Mohi, Harahu Kalesh Bikar ||",
        "Jai Hanuman Gyan Gun Sagar, Jai Kapis Tihun Lok Ujagar ||1||",
        "Ram Doot Atulit Bal Dhama, Anjani-Putra Pavansut Nama ||2||",
        "Mahabir Bikram Bajrangi, Kumati Nivar Sumati Ke Sangi ||3||",
        "Kanchan Baran Biraj Subesa, Kanan Kundal Kunchit Kesa ||4||",
        "Hath Vajra O Dhwaja Biraje, Kandhe Munj Janeu Saje ||5||"
      ],
      meaning: "Cleansing the mirror of my mind with the dust from the Lotus Feet of the Divine Master, I recite the sacred glory of Lord Rama, bestower of four virtues. Grant me strength, wisdom, and health!"
    }
  },
  {
    id: 'track-2',
    title: 'Gayatri Mantra 108 Times (गायत्री मंत्र)',
    artist: 'Anuradha Paudwal & Kavita Paudwal',
    category: 'mantra',
    youtubeId: 'f9YxO378Eaw',
    duration: 1200,
    deity: 'Surya Dev / Gayatri',
    cassetteColor: 'gold',
    side: 'A',
    lyrics: {
      hindi: [
        "ॐ भूर्भुवः स्वः",
        "तत्सवितुर्वरेण्यं",
        "भर्गो देवस्य धीमहि",
        "धियो यो नः प्रचोदयात् ॥",
        "",
        "भावार्थ: हम उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, श्रेष्ठ, तेजस्वी, पापनाशक, देवस्वरूप परमात्मा का ध्यान करते हैं। वह परमात्मा हमारी बुद्धि को सन्मार्ग में प्रेरित करे।"
      ],
      english: [
        "Om Bhur Bhuva Swaha",
        "Tat Savitur Varenyam",
        "Bhargo Devasya Dheemahi",
        "Dhiyo Yo Nah Prachodayat",
        "",
        "Meaning: We meditate on the glory of the Creator who has created the Universe, who is worthy of Worship, who is the embodiment of Knowledge and Light, who is the remover of all Sin and Ignorance. May He enlighten our Intellect."
      ],
      meaning: "The sacred universal prayer seeking divine intellect, light, and inner awakening."
    }
  },
  {
    id: 'track-3',
    title: 'Achyutam Keshavam Krishna Damodaram',
    artist: 'Anup Jalota / Vikram Hazra',
    category: 'bhajan',
    youtubeId: 'D4j-r-v1-J4',
    duration: 360,
    deity: 'Lord Krishna',
    cassetteColor: 'blue',
    side: 'A',
    lyrics: {
      hindi: [
        "अच्युतं केशवं कृष्ण दामोदरं, राम नारायणं जानकी वल्लभम् ।",
        "कौन कहता है भगवान आते नहीं, तुम मीरा के जैसे बुलाते नहीं ॥",
        "अच्युतं केशवं कृष्ण दामोदरं...",
        "कौन कहता है भगवान खाते नहीं, बेर शबरी के जैसे खिलाते नहीं ॥",
        "कौन कहता है भगवान सोते नहीं, मां यशोदा के जैसे सुलाते नहीं ॥",
        "कौन कहता है भगवान नाचते नहीं, गोपियों की तरह तुम नचाते नहीं ॥"
      ],
      english: [
        "Achyutam Keshavam Krishna Damodaram, Rama Narayanam Janaki Vallabham |",
        "Kaun Kehta Hai Bhagwan Aate Nahi, Tum Meera Ke Jaise Bulate Nahi ||",
        "Kaun Kehta Hai Bhagwan Khate Nahi, Ber Shabari Ke Jaise Khilate Nahi ||",
        "Kaun Kehta Hai Bhagwan Sote Nahi, Maa Yashoda Ke Jaise Sulate Nahi ||"
      ],
      meaning: "Who says God does not appear? You simply have not called Him with the devotion of Meera, Shabari, or Yashoda!"
    }
  },
  {
    id: 'track-4',
    title: 'Om Jai Jagdish Hare (ॐ जय जगदीश हरे)',
    artist: 'Anuradha Paudwal',
    category: 'aarti',
    youtubeId: '1S5pIUpf23c',
    duration: 450,
    deity: 'Lord Vishnu',
    cassetteColor: 'gold',
    side: 'B',
    lyrics: {
      hindi: [
        "ॐ जय जगदीश हरे, स्वामी! जय जगदीश हरे ।",
        "भक्त जनों के संकट, क्षण में दूर करे ॥ ॐ जय जगदीश हरे ॥",
        "जो ध्यावे फल पावे, दुख बिनसे मन का ।",
        "सुख संपत्ति घर आवे, कष्ट मिटे तन का ॥ ॐ जय जगदीश हरे ॥",
        "मात-पिता तुम मेरे, शरण गहूँ किसकी ।",
        "तुम बिन और न दूजा, आस करूँ जिसकी ॥ ॐ जय जगदीश हरे ॥"
      ],
      english: [
        "Om Jai Jagdish Hare, Swami Jai Jagdish Hare |",
        "Bhakta Jano Ke Sankat, Kshan Mein Door Kare ||",
        "Jo Dhyave Phal Pave, Dukh Binse Man Ka |",
        "Sukh Sampatti Ghar Aave, Kasht Mite Tan Ka ||"
      ]
    }
  },
  {
    id: 'track-5',
    title: 'Mahamrityunjaya Mantra 108 Times',
    artist: 'Shankar Sahney / Traditional',
    category: 'mantra',
    youtubeId: 'm_1P_p-rG2o',
    duration: 1500,
    deity: 'Lord Shiva',
    cassetteColor: 'vintage-red',
    side: 'A',
    lyrics: {
      hindi: [
        "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।",
        "उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥"
      ],
      english: [
        "Om Tryambakam Yajamahe Sugandhim Pushti-Vardhanam |",
        "Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat ||"
      ],
      meaning: "We worship the Three-Eyed Lord Shiva, who is fragrant and nourishes all beings. May He liberate us from death for the sake of immortality!"
    }
  },
  {
    id: 'track-6',
    title: 'Shiv Tandav Stotram (शिव तांडव स्तोत्रम्)',
    artist: 'Shankar Mahadevan',
    category: 'stotram',
    youtubeId: 'h4A1O4A2MTo',
    duration: 540,
    deity: 'Lord Shiva',
    cassetteColor: 'black',
    side: 'B',
    lyrics: {
      hindi: [
        "जटाटवीगलज्जलप्रवाहपावितस्थले, गलेऽवलम्ब्य लम्बितां भुजंगतुंगमालिकाम् ।",
        "डमड्डमड्डमड्डमन्निनादवड्डमर्वयं, चकार चण्डताण्डवं तनोतु नः शिवः शिवम् ॥1॥"
      ],
      english: [
        "Jatataveegalajjala Pravahapavitasthale, Galeavalambya Lambitam Bhujangatungamalikam |",
        "Damaddamaddamaddaman Ninadavaddamarvayam, Chakara Chandatandavam Tanotu Nah Shivah Shivam ||1||"
      ]
    }
  },
  {
    id: 'track-7',
    title: 'Subah Ki Raga Bhairav (Morning Bansuri Meditation)',
    artist: 'Pandit Hariprasad Chaurasia',
    category: 'raga',
    youtubeId: 'd_g0R7S6W3o',
    duration: 1800,
    deity: 'Raga Bhairav',
    cassetteColor: 'blue',
    side: 'A'
  },
  {
    id: 'track-8',
    title: 'Shri Ram Chandra Kripalu Bhajman',
    artist: 'Lata Mangeshkar',
    category: 'bhajan',
    youtubeId: 'P8d4g0O-yRk',
    duration: 380,
    deity: 'Lord Ram',
    cassetteColor: 'saffron',
    side: 'A'
  },
  {
    id: 'track-9',
    title: 'Payoji Maine Ram Ratan Dhan Payo',
    artist: 'Lata Mangeshkar / Meera Bhajan',
    category: 'bhajan',
    youtubeId: '6tYvC2m26Y4',
    duration: 320,
    deity: 'Lord Ram & Krishna',
    cassetteColor: 'gold',
    side: 'B'
  },
  {
    id: 'track-10',
    title: 'Jai Ganesh Deva (जय गणेश देवा आरती)',
    artist: 'Anuradha Paudwal',
    category: 'aarti',
    youtubeId: '8WJqQyM2gM8',
    duration: 280,
    deity: 'Lord Ganesha',
    cassetteColor: 'vintage-red',
    side: 'A'
  },
  {
    id: 'track-11',
    title: 'Madhurashtakam - Adharam Madhuram',
    artist: 'Sadhana Sargam / Vallabhacharya',
    category: 'stotram',
    youtubeId: '2P1UeJ_q5vI',
    duration: 420,
    deity: 'Lord Krishna',
    cassetteColor: 'gold',
    side: 'B'
  },
  {
    id: 'track-12',
    title: 'Raga Ahir Bhairav Sitar & Tabla Morning Bliss',
    artist: 'Pandit Ravi Shankar',
    category: 'raga',
    youtubeId: 'H1xO7P9-1O8',
    duration: 2100,
    deity: 'Classical Indian Raga',
    cassetteColor: 'black',
    side: 'B'
  }
];

export const PLAYLISTS: Playlist[] = [
  {
    id: 'playlist-subah-aarti',
    title: 'Subah Ki Aarti & Mantra',
    subtitle: 'Nostalgic Morning Puja Cassette',
    description: 'Classic morning Aartis, Gayatri Mantra, and Hanuman Chalisa that played in every Indian household at 6:00 AM.',
    iconName: 'Sun',
    coverColor: 'from-amber-600 via-orange-600 to-red-700',
    tracks: ALL_TRACKS.filter(t => ['track-1', 'track-2', 'track-4', 'track-10'].includes(t.id))
  },
  {
    id: 'playlist-bhakti-gold',
    title: 'Anup Jalota & Golden Bhajans',
    subtitle: 'A-Side Cassette Hits',
    description: 'Timeless devotional melodies by Anup Jalota, Hariharan, and Lata Mangeshkar.',
    iconName: 'Music',
    coverColor: 'from-yellow-600 via-amber-700 to-orange-800',
    tracks: ALL_TRACKS.filter(t => ['track-3', 'track-8', 'track-9', 'track-11'].includes(t.id))
  },
  {
    id: 'playlist-shiv-stuti',
    title: 'Shiv Bhakti & Mahamrityunjaya',
    subtitle: 'Bolenath Morning Chants',
    description: 'Powerful chants, Shiv Tandav Stotram, and Mahamrityunjaya mantra 108 times for protection and peace.',
    iconName: 'Flame',
    coverColor: 'from-red-800 via-stone-900 to-amber-900',
    tracks: ALL_TRACKS.filter(t => ['track-5', 'track-6'].includes(t.id))
  },
  {
    id: 'playlist-morning-ragas',
    title: 'Raga Bhairav & Bansuri',
    subtitle: 'Prabhatiya Classical Meditation',
    description: 'Peaceful morning ragas played on Sitar, Flute, and Tanpura to start your day with calm clarity.',
    iconName: 'Wind',
    coverColor: 'from-amber-800 via-yellow-900 to-stone-950',
    tracks: ALL_TRACKS.filter(t => ['track-7', 'track-12'].includes(t.id))
  }
];

export const NOSTALGIC_QUOTES = [
  "Grandma tuning the radio at 6:00 AM...",
  "The fragrance of fresh agarbatti & yellow genda phool in the veranda.",
  "Flipping the T-Series cassette tape from Side A to Side B.",
  "Sunday mornings with Doordarshan Ramayan and hot ginger tea.",
  "Distant temple bell echoes blending with morning birds chirping.",
  "Steel glass of warm haldi milk and Hari bhajans in the courtyard.",
  "Winding the cassette tape with a Nataraj pencil."
];
