export type Language = 'mr' | 'en';

export type NavTab =
  | 'home'
  | 'quick-20-min-recipes'
  | 'busy-mom-tiffin-box'
  | 'weekly-meal-planner'
  | 'traditional-masala-guides'
  | 'recipe-books-and-pdfs';

export type QuickFilterId =
  | 'all'
  | 'under-15'
  | 'school-tiffin'
  | 'one-pot'
  | 'no-onion-garlic'
  | 'traditional';

export interface IngredientItem {
  id: string;
  textMr: string;
  textEn: string;
  amount: string;
  unitMr: string;
  unitEn: string;
  defaultChecked?: boolean;
}

export interface CookingStep {
  stepNumber: number;
  titleMr: string;
  titleEn: string;
  instructionMr: string;
  instructionEn: string;
  timerSeconds?: number;
}

export interface Recipe {
  id: string;
  titleMr: string;
  titleEn: string;
  shortDescMr: string;
  shortDescEn: string;
  image: string;
  imageAlt: string;
  badgeMr: string;
  badgeEn: string;
  badgeIcon: string;
  badgeTone: 'tertiary' | 'primary' | 'secondary';
  totalMins: number;
  prepTimeText: string;
  cookTimeText: string;
  skillLevelMr: string;
  skillLevelEn: string;
  rating: number;
  reviewsCount: number;
  servings: number;
  tags: QuickFilterId[];
  fridgeKeys: string[];
  isTiffinCard?: boolean;
  isEmergency?: boolean;
  nightPrepMr: string;
  nightPrepEn: string;
  ingredients: IngredientItem[];
  steps: CookingStep[];
}

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCNYlsu6iy6mJF1f6w81Sa7cS5coqAW7t4G7cgTJmxuNjgV-VKusM-wNo3d6QGX9-Ihv39QyxX-47Ir_JFUrLci1EEM01BarvgGuBE-mdbofuqR0eiUltr8G9qcXoxqZ9DSj3fzsQULYSx41oaEWqPwRcgreRZ-HTstfKETEpjFjL9xtIro761NsuD3sn282mvoRbZRL-4WmR-Jhy_sRfoPr9LcqyMptt8QiXMa2-tRFQ',
  profileAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAIqhSJS_ZhMyrwLZSG9htMtTm6h2TCzVIX64rodaqRk_p3LXnFbZFUohxMHURdJv4v9yLduTbrchcBTgREC9A2SOQ-TmVN-rNX4L0OSkhfCPTYHktbG7Dff7zdc7Q2ADf-GQAyTIIXlXTJEQXNQ3kd0hCLXHyx8BKab8MnUerRa_LZoLaM8ryV3Sr8i3xTFBImt9wVH2jjO9R0C24IVledOy_JXYTZglmIQQ44F1Na',
  heroPohe:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDLT9Kmab_AoAMFF42OtKNHqSkA7m6x-ALiNaHsckm5h5jjz0-zTVpayhLGc_iz43_bKoztbBWWZUrfAMi-HDt-rxAO5OjzNnDcChQa6gvby2zwHqYK1rg590yYrHPaZerd41N8YlsXxsR9eVDcqBEDoTOLg1Xsj1izzqH9bbWeL0hprAUzDDksAQXCjtDn4cxxnihCe2oDrKNrQ1Ye2nUHXhw2mQ8medJG1v8UKtYz',
  methiThepla:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCKPa_MvY6gKWfzZKtVHUTk7_1GROOyHdtPgt62eTZMRRHusq-ud7D7yzuHh0YsEEBm09rWtTtALCa-rwBrr-tZEAMHHgPVpMPQX2v39rHrofPXxK2xX4LRWnSOF_1kpEJrBzRTUiOZYQvR6yGRq1VdJKYOsscu5-KYYF8TihdQQLR-Xqjk9vdV6EpCJKlMouy0jM4M-Ea2aD3cQCnUwbrqxaKsIrHWBMlTN7tSgi0o',
  moongPoha:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCKkN1o7mp30B74XSNS6cXfGBYjQquWqpLwsEsTUEbecLDA6k87qyqgOJ_lCJwjc-MiHqzjXQDqTFt44UFsXoN1fchKTt2nzZgZV59iM2go4aL15t2XDcXZnRUbY-S-eNv7PzpEniVGHJZresj8yxeDgSLTke-0Ahw8txY-JGLyxKxIW55olsl7CBLBMnhfl6nwcCyzUm6vBt0eTkfcga4Fugy5T8Y80fWNY6APV_ID',
  palakPaneerRoll:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDKot6pcHp0r8jCcqOLF-1e4Ann90zXnrfQAHf5BLahBKg0sPh_8qkqQM_xzECi44UYiXahzvSbZLnxsQysV9AuXSQrIf1QWT3Riaoa0RwPU3F0sZqlUJcaqoWEP9dcHrJ5_4wFt-cn3KWha_gByQKj_2R-xTLEMmuDb13swvEI54CQAB_sHnmo-Pqoejo7gmuG1Ovp_9WsLEynxsaKqAj_duy15G-Uz6BYrVY3YBmy',
  vegGodaPulao:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCYqgBpgBsvF-3tGGf_h14qQoYOoProhYZNEmX9pLe52Ne4vc0_7ELNSwzPDIaZv6oD7XIG-2KDp_9pR1EJFG-EjuEAhvtqa2nyi9L2i8NJTspoHpMt3Jp5lXNXBDKePJmgYrDtqEFnq0A0uco29iEjTteHFWo3NaDv9ZNchfHLI6wHunB4iv6dWmoPjicyRydILJrxh_YitJ5L-94qiyU0hNZZKT2-5qGaI38XfsYI',
  bhajaniThalipeeth:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBsYFh6gWo0i54NXjRSYjpu8b_YapZlTIVaQGRY4BO6y7gMGd7V4m37KdUzXlTe3gViAQbFItAL3PvyfQS-jDp4-gXTle35u-TLDNx6FVkgCEMRJacVcOO4PrIaQ5BzRYFLArmybOlPPjh6I5u_8fxWsrY7pG27b88peqnGrAdXMgoEWpENF6VHuDYlQDIoGMzQN60so5aGoJSsUqV1iZCGejyENx-1GAiOVDQC4z6w',
  supriyaAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAqFtgmAeXgwJpPMvvDP009FZsCfE_7M52q6gmzlQxTBEh5UTQ8rcx0ZyVeb9aotMaEx3G_hTHW49Vv657f3IHj8Z8wDvoPncbj8eLCAm_pfL5BZi00khcu4Pc9pshj1ZtmJxv61TYwq2DzhlbIcPtCTMZr3XZNCXf9VdoPrRU3pFpVtyFhVcbzsOyHMVgHABu-nAiYf9mcQnlSA9wyNAeOs4eGHY9PgsaQkJcCdLPM',
};

export interface FridgeIngredientOption {
  id: string;
  labelMr: string;
  labelEn: string;
}

export const FRIDGE_INGREDIENTS: FridgeIngredientOption[] = [
  { id: 'onion', labelMr: 'कांदे (Onions)', labelEn: 'Onions (कांदे)' },
  { id: 'potato', labelMr: 'बटाटे (Potatoes)', labelEn: 'Potatoes (बटाटे)' },
  { id: 'besan', labelMr: 'बेसन (Besan)', labelEn: 'Besan (बेसन)' },
  { id: 'moong', labelMr: 'मोड आलेले मूग', labelEn: 'Sprouted Moong' },
  { id: 'palak', labelMr: 'पालक (Palak)', labelEn: 'Spinach (पालक)' },
  { id: 'poha', labelMr: 'पोहे (Poha)', labelEn: 'Flattened Rice (पोहे)' },
  { id: 'paneer', labelMr: 'पनीर (Paneer)', labelEn: 'Paneer (पनीर)' },
  { id: 'curd', labelMr: 'दही (Curd)', labelEn: 'Fresh Curd (दही)' },
];

export const RECIPES: Recipe[] = [
  {
    id: 'matar-pohe',
    titleMr: 'झटपट मटार पोहे व लिंबू चव',
    titleEn: 'Quick Matar Kanda Pohe',
    shortDescMr: 'सकाळच्या न्याहारीसाठी मऊ, मोकळे आणि लिंबाची ताजी चव असणारे खमंग कांदे-मटार पोहे.',
    shortDescEn:
      'Fluffy, aromatic Maharashtrian flattened rice tempered with mustard seeds, green peas, roasted peanuts, and fresh lime.',
    image: BRAND_ASSETS.heroPohe,
    imageAlt:
      'Traditional freshly prepared Maharashtrian Matar Pohe in a brass plate with peanuts, coriander, grated coconut, and lemon wedge.',
    badgeMr: "Today's Trending",
    badgeEn: "Today's Trending",
    badgeIcon: 'trending_up',
    badgeTone: 'tertiary',
    totalMins: 12,
    prepTimeText: '4 min prep • 8 min cook',
    cookTimeText: '8 Mins',
    skillLevelMr: 'अतिशय सोपे',
    skillLevelEn: 'Easy',
    rating: 4.9,
    reviewsCount: 3410,
    servings: 3,
    tags: ['under-15', 'school-tiffin', 'traditional'],
    fridgeKeys: ['onion', 'potato', 'poha'],
    isEmergency: true,
    nightPrepMr: 'मटार सोलून व कोथिंबीर निवडून हवाबंद डब्यात ठेवा.',
    nightPrepEn: 'Shell fresh green peas and wash coriander leaves into an airtight box.',
    ingredients: [
      { id: 'mp-1', textMr: '२ वाट्या जाड पोहे', textEn: 'Thick Poha (Flattened Rice)', amount: '2', unitMr: 'वाट्या', unitEn: 'cups' },
      { id: 'mp-2', textMr: '१ मोठा कांदा, बारीक चिरलेला', textEn: 'Finely chopped Onion', amount: '1', unitMr: 'नग', unitEn: 'large' },
      { id: 'mp-3', textMr: '१/२ वाटी ताजे मटार', textEn: 'Fresh Green Peas', amount: '0.5', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'mp-4', textMr: '१ छोटा बटाटा (बारीक फोडी)', textEn: 'Diced Potato', amount: '1', unitMr: 'नग', unitEn: 'small' },
      { id: 'mp-5', textMr: '३ चमचे शेंगदाणे + मोहरी-जिरे', textEn: 'Raw Peanuts & Mustard Seeds', amount: '3', unitMr: 'चमचे', unitEn: 'tbsp' },
      { id: 'mp-6', textMr: 'ओले खोबरे, कोथिंबीर व लिंबू', textEn: 'Grated Coconut, Coriander & Lemon', amount: '2', unitMr: 'चमचे', unitEn: 'tbsp' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'पोहे भिजवून मोकळे करा',
        titleEn: 'Rinse & Drain Poha',
        instructionMr: 'चाळणीत पोहे घेऊन पाण्याने धुवा. लगेच पाणी निथळून त्यात हळद, मीठ व चिमूटभर साखर चोळून ठेवा.',
        instructionEn: 'Rinse thick poha in a colander for 10 seconds, drain completely, and toss with turmeric, salt, and a pinch of sugar.',
        timerSeconds: 120,
      },
      {
        stepNumber: 2,
        titleMr: 'खमंग फोडणी तयार करा',
        titleEn: 'Temper Spices & Veggies',
        instructionMr: 'कढईत तेल गरम करून शेंगदाणे तळून घ्या. मग मोहरी, जिरे, कढीपत्ता, हिरवी मिरची व बारीक बटाटा-कांदा परता.',
        instructionEn: 'Roast peanuts in warm oil, then crackle mustard seeds, cumin, curry leaves, green chili, diced potato, and onions.',
        timerSeconds: 240,
      },
      {
        stepNumber: 3,
        titleMr: 'मटार व वाफेवर पोहे',
        titleEn: 'Steam with Peas & Garnish',
        instructionMr: 'मटार नरम झाल्यावर भिजवलेले पोहे घालून हलक्या हाताने मिसळा. झाकण ठेवून २ मिनिटे वाफ काढा. खोबरे-कोथिंबीर आणि लिंबू पिळून वाढा.',
        instructionEn: 'Add green peas until tender, fold in poha gently, cover and steam for 2 minutes. Finish with fresh coconut, cilantro, and lemon.',
        timerSeconds: 180,
      },
    ],
  },
  {
    id: 'methi-thepla',
    titleMr: 'मेथी थेपला व झटपट छुंदा',
    titleEn: 'Soft Methi Thepla & Instant Chunda',
    shortDescMr: 'दुपारी २ वाजेपर्यंत मऊ राहणारे पौष्टिक मेथीचे थेपले आणि आंबट-गोड छुंदा.',
    shortDescEn: 'Soft spiced fenugreek flatbreads guaranteed to stay ultra-soft till 2 PM school recess.',
    image: BRAND_ASSETS.methiThepla,
    imageAlt: 'Soft freshly rolled golden Methi Thepla stacked neatly next to raw mango chunda in a stainless steel tiffin box.',
    badgeMr: 'High Iron & Fiber',
    badgeEn: 'High Iron & Fiber',
    badgeIcon: 'iron',
    badgeTone: 'tertiary',
    totalMins: 15,
    prepTimeText: '5 min prep • 10 min cook',
    cookTimeText: '10 Mins',
    skillLevelMr: 'सोपे',
    skillLevelEn: 'Easy',
    rating: 4.9,
    reviewsCount: 820,
    servings: 4,
    tags: ['under-15', 'school-tiffin', 'no-onion-garlic'],
    fridgeKeys: ['besan', 'curd'],
    isTiffinCard: true,
    nightPrepMr: 'मेथी रात्रीच धुवून, बारीक चिरून कॉटन कापडात ठेवावी.',
    nightPrepEn: 'Wash, pat dry, and finely chop fresh methi leaves in a cotton cloth overnight.',
    ingredients: [
      { id: 'mt-1', textMr: '१.५ वाटी गव्हाचे पीठ + २ चमचे बेसन', textEn: 'Whole wheat flour + 2 tbsp Besan', amount: '1.5', unitMr: 'वाटी', unitEn: 'cups' },
      { id: 'mt-2', textMr: '१ वाटी बारीक चिरलेली ताजी मेथी', textEn: 'Finely chopped fresh Methi', amount: '1', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'mt-3', textMr: '३ चमचे ताजे दही (मऊपणासाठी)', textEn: 'Fresh Curd (keeps it soft)', amount: '3', unitMr: 'चमचे', unitEn: 'tbsp' },
      { id: 'mt-4', textMr: '१/२ चमचा ओवा, तीळ, हळद, तिखट', textEn: 'Carom seeds, Sesame, Turmeric, Chili', amount: '1', unitMr: 'चमचा', unitEn: 'tsp' },
      { id: 'mt-5', textMr: 'आले-लसूण पेस्ट किंवा हिंग', textEn: 'Ginger paste & Hing', amount: '1', unitMr: 'चमचा', unitEn: 'tsp' },
      { id: 'mt-6', textMr: 'तेल व झटपट कैरीचा छुंदा', textEn: 'Oil & Mango Chunda for serving', amount: '2', unitMr: 'चमचे', unitEn: 'tbsp' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'दह्यात कणिक मळून घ्या',
        titleEn: 'Knead Soft Dough with Curd',
        instructionMr: 'गव्हाचे पीठ, बेसन, मेथी, तीळ, मसाले व दही एकत्र करून मऊ कणिक मळा. पाण्याचा वापर कमी करा.',
        instructionEn: 'Combine wheat flour, besan, methi, spices, and curd. Knead a pliable dough using minimal water.',
        timerSeconds: 180,
      },
      {
        stepNumber: 2,
        titleMr: 'पातळ थेपले लाटा',
        titleEn: 'Roll Thin Rounds',
        instructionMr: 'छोटे गोळे करून कोरड्या पिठावर पातळ गोल थेपले लाटून घ्या.',
        instructionEn: 'Divide into equal portions and roll out into thin, even discs dusting lightly with flour.',
        timerSeconds: 240,
      },
      {
        stepNumber: 3,
        titleMr: 'मध्यम आचेवर भाजा',
        titleEn: 'Roast on Hot Tawa',
        instructionMr: 'गरम तव्यावर दोन्ही बाजूंनी तेल लावून सोनेरी डाग पडेपर्यंत भाजा आणि छुंद्यासोबत डब्यात भरा.',
        instructionEn: 'Cook on a hot griddle with a brush of oil until golden spots appear on both sides. Pack warm with chunda.',
        timerSeconds: 300,
      },
    ],
  },
  {
    id: 'moong-masala-poha',
    titleMr: 'मोड आलेल्या मुगाचे मसाले पोहे',
    titleEn: 'Sprouted Moong Masala Poha',
    shortDescMr: 'प्रथिनेयुक्त आणि लहान मुलांच्या आवडीची कमी तिखटाची झटपट डबा रेसिपी.',
    shortDescEn: 'Packed with plant protein, roasted peanuts, and mild fragrant tempering loved by picky eaters.',
    image: BRAND_ASSETS.moongPoha,
    imageAlt: 'Vibrant spiced Masala Poha mixed with tender sprouted green moong beans and peanuts in a steel Bento tiffin box.',
    badgeMr: 'Kid Approved',
    badgeEn: 'Kid Approved',
    badgeIcon: 'thumb_up',
    badgeTone: 'primary',
    totalMins: 12,
    prepTimeText: '4 min prep • 8 min cook',
    cookTimeText: '8 Mins',
    skillLevelMr: 'अतिशय सोपे',
    skillLevelEn: 'Easy',
    rating: 4.8,
    reviewsCount: 1150,
    servings: 3,
    tags: ['under-15', 'school-tiffin', 'traditional'],
    fridgeKeys: ['onion', 'moong', 'poha'],
    isTiffinCard: true,
    isEmergency: true,
    nightPrepMr: 'मूग उकळून न घेता फक्त वाफवून फ्रीजमध्ये ठेवा.',
    nightPrepEn: 'Lightly steam sprouted moong (do not overboil) and refrigerate overnight.',
    ingredients: [
      { id: 'mm-1', textMr: '१.५ वाटी जाड पोहे', textEn: 'Thick Poha', amount: '1.5', unitMr: 'वाटी', unitEn: 'cups' },
      { id: 'mm-2', textMr: '३/४ वाटी वाफवलेले मोड आलेले मूग', textEn: 'Steamed Sprouted Green Moong', amount: '0.75', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'mm-3', textMr: '१ मध्यम कांदा व १ छोटा टोमॅटो', textEn: 'Chopped Onion & Cherry Tomatoes', amount: '1', unitMr: 'नग', unitEn: 'medium' },
      { id: 'mm-4', textMr: '२ चमचे भाजलेले शेंगदाणे', textEn: 'Roasted Peanuts', amount: '2', unitMr: 'चमचे', unitEn: 'tbsp' },
      { id: 'mm-5', textMr: '१/२ चमचा गोडा मसाला व हळद', textEn: 'Maharashtrian Goda Masala & Turmeric', amount: '0.5', unitMr: 'चमचा', unitEn: 'tsp' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'फोडणी व कांदा परतून घ्या',
        titleEn: 'Sauté Onion & Spices',
        instructionMr: 'मोहरी, जिरे, कढीपत्ता फोडणी करून कांदा गुलाबी होईपर्यंत परता. त्यात हळद व गोडा मसाला घाला.',
        instructionEn: 'Temper mustard seeds, cumin, and curry leaves. Sauté onions until translucent, then add turmeric and Goda Masala.',
        timerSeconds: 180,
      },
      {
        stepNumber: 2,
        titleMr: 'मोड आलेले मूग व पोहे मिसळा',
        titleEn: 'Fold in Sprouts & Poha',
        instructionMr: 'वाफवलेले मूग घालून १ मिनिट परता. नंतर धुतलेले पोहे व मीठ घालून २ मिनिटे वाफ काढा.',
        instructionEn: 'Toss in steamed moong sprouts for 1 minute, add rinsed poha and salt, then steam covered for 2 minutes.',
        timerSeconds: 180,
      },
    ],
  },
  {
    id: 'palak-paneer-roll',
    titleMr: 'पालक पनीर रोल / फ्रँकी',
    titleEn: 'Palak Paneer Frankie Roll',
    shortDescMr: 'हिरव्या पालेभाजीचे पोषण चपातीमध्ये गुंडाळून दिलेला मुलांचा आवडता रोल.',
    shortDescEn: 'Hidden leafy goodness wrapped in warm whole-wheat chapati with seasoned paneer filling.',
    image: BRAND_ASSETS.palakPaneerRoll,
    imageAlt: 'Whole wheat green Palak Paneer Frankie Roll sliced neatly into cylinders in a kids school lunchbox.',
    badgeMr: 'High Protein',
    badgeEn: 'High Protein',
    badgeIcon: 'fitness_center',
    badgeTone: 'tertiary',
    totalMins: 15,
    prepTimeText: '5 min prep • 10 min cook',
    cookTimeText: '10 Mins',
    skillLevelMr: 'सोपे',
    skillLevelEn: 'Easy',
    rating: 4.9,
    reviewsCount: 640,
    servings: 3,
    tags: ['under-15', 'school-tiffin'],
    fridgeKeys: ['onion', 'palak', 'paneer'],
    isTiffinCard: true,
    nightPrepMr: 'पालक प्युरी आणि पनीर किसून हवाबंद डब्यात ठेवा.',
    nightPrepEn: 'Blanch and puree spinach and grate paneer into an airtight container overnight.',
    ingredients: [
      { id: 'pp-1', textMr: '४ मऊ गव्हाच्या चपात्या / पालक कणिक', textEn: 'Whole wheat chapatis or spinach dough', amount: '4', unitMr: 'नग', unitEn: 'pcs' },
      { id: 'pp-2', textMr: '१५० ग्रॅम किसलेले ताजे पनीर', textEn: 'Grated Fresh Paneer', amount: '150', unitMr: 'ग्रॅम', unitEn: 'g' },
      { id: 'pp-3', textMr: '१/२ वाटी पालक प्युरी', textEn: 'Blanched Spinach Puree', amount: '0.5', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'pp-4', textMr: '१/२ वाटी बारीक सिमला मिरची व कांदा', textEn: 'Finely diced Bell Pepper & Onion', amount: '0.5', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'pp-5', textMr: '१ चमचा चाट मसाला व पुदिना चटणी', textEn: 'Chaat Masala & Mild Mint Chutney', amount: '1', unitMr: 'चमचा', unitEn: 'tsp' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'पनीर-पालक सारण परता',
        titleEn: 'Cook Paneer Filling',
        instructionMr: 'तूप/तेलावर कांदा, सिमला मिरची परतून त्यात पालक प्युरी व किसलेले पनीर, चाट मसाला घालून कोरडे करा.',
        instructionEn: 'Sauté onion and bell pepper in ghee, stir in spinach puree, grated paneer, and chaat masala until dry so the roll stays crisp.',
        timerSeconds: 240,
      },
      {
        stepNumber: 2,
        titleMr: 'चपातीवर रोल करा',
        titleEn: 'Assemble & Toast Rolls',
        instructionMr: 'चपातीवर हलकी पुदिना चटणी लावून सारण भरा, घट्ट रोल करा आणि तव्यावर ३० सेकंद खरपूस भाजा.',
        instructionEn: 'Spread mint chutney on warm chapati, layer paneer filling, roll tightly, and toast on tawa for 30 seconds.',
        timerSeconds: 180,
      },
    ],
  },
  {
    id: 'veg-goda-pulao',
    titleMr: 'कुकर स्पेशल वेज गोडा पुलाव',
    titleEn: '1-Whistle Cooker Veg Goda Pulao',
    shortDescMr: 'सकाळी फक्त १ शिट्टीत तयार होणारा घरगुती गोड्या मसाल्याचा सुवासिक पुलाव.',
    shortDescEn: 'Just 1 whistle in the morning pressure cooker! Non-greasy and loaded with fresh diced veggies.',
    image: BRAND_ASSETS.vegGodaPulao,
    imageAlt: 'Aromatic pressure cooker vegetable pulao with peas, carrots, and Maharashtrian goda masala served with raita.',
    badgeMr: 'One-Pot Whistle',
    badgeEn: 'One-Pot Whistle',
    badgeIcon: 'soup_kitchen',
    badgeTone: 'primary',
    totalMins: 15,
    prepTimeText: '5 min prep • 1 whistle',
    cookTimeText: '10 Mins',
    skillLevelMr: 'अतिशय सोपे',
    skillLevelEn: 'Easy',
    rating: 4.7,
    reviewsCount: 910,
    servings: 4,
    tags: ['under-15', 'school-tiffin', 'one-pot', 'no-onion-garlic', 'traditional'],
    fridgeKeys: ['potato', 'onion'],
    isTiffinCard: true,
    nightPrepMr: 'भाज्या (गाजर, फरसबी, मटार) रात्रीच चिरून ठेवा.',
    nightPrepEn: 'Chop carrots, french beans, and shell peas the night before.',
    ingredients: [
      { id: 'vp-1', textMr: '१.५ वाटी बासमती किंवा इंद्रायणी तांदूळ', textEn: 'Basmati or Indrayani Rice (soaked 15m)', amount: '1.5', unitMr: 'वाटी', unitEn: 'cups' },
      { id: 'vp-2', textMr: '१.५ वाटी मिक्स भाज्या (गाजर, मटार, बटाटा)', textEn: 'Mixed Veggies (Carrots, Peas, Potato)', amount: '1.5', unitMr: 'वाटी', unitEn: 'cups' },
      { id: 'vp-3', textMr: '१.५ चमचा अस्सल घरगुती गोडा मसाला', textEn: 'Authentic Maharashtrian Goda Masala', amount: '1.5', unitMr: 'चमचा', unitEn: 'tsp' },
      { id: 'vp-4', textMr: '२ चमचे साजूक तूप, जिरे व तमालपत्र', textEn: 'Pure Ghee, Cumin & Bay Leaf', amount: '2', unitMr: 'चमचे', unitEn: 'tbsp' },
      { id: 'vp-5', textMr: 'बटाटा-काकडीची कोशिंबीर (सोबतीला)', textEn: 'Cucumber Boondi Raita (optional side)', amount: '1', unitMr: 'वाटी', unitEn: 'cup' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'कुकरमध्ये खमंग फोडणी',
        titleEn: 'Ghee Tempering in Cooker',
        instructionMr: 'कुकरमध्ये साजूक तूप गरम करून जिरे, तमालपत्र व सर्व चिरलेल्या भाज्या २ मिनिटे परता.',
        instructionEn: 'Heat pure ghee in a pressure cooker, crackle cumin and bay leaf, then sauté diced vegetables for 2 minutes.',
        timerSeconds: 150,
      },
      {
        stepNumber: 2,
        titleMr: 'गोडा मसाला व १ शिट्टी',
        titleEn: 'Add Rice, Goda Masala & 1 Whistle',
        instructionMr: 'तांदूळ, गोडा मसाला, मीठ व दुप्पट गरम पाणी घालून झाकण लावा. मध्यम आचेवर फक्त १ शिट्टी घ्या.',
        instructionEn: 'Stir in soaked rice, Goda Masala, salt, and hot water (1:2 ratio). Pressure cook for just 1 whistle on medium flame.',
        timerSeconds: 420,
      },
    ],
  },
  {
    id: 'bhajani-thalipeeth',
    titleMr: 'खमंग भाजणीचे थालीपीठ व पांढरे लोणी',
    titleEn: 'Crispy Bhajani Thalipeeth & Homemade Loni',
    shortDescMr: 'बहुधान्य भाजणीपासून तयार होणारे पौष्टिक, खमंग थालीपीठ आणि त्यावर ताजे पांढरे लोणी.',
    shortDescEn:
      'Crispy multi-grain Maharashtrian savory flatbread packed with iron, roasted lentils, spices, and served with a dollop of fresh homemade white butter (लोणी).',
    image: BRAND_ASSETS.bhajaniThalipeeth,
    imageAlt: 'Traditional Maharashtrian Thalipeeth crisp on a cast iron pan with homemade white butter loni and garlic thecha.',
    badgeMr: 'Spotlight Recipe',
    badgeEn: 'Spotlight Recipe',
    badgeIcon: 'award_star',
    badgeTone: 'primary',
    totalMins: 15,
    prepTimeText: '5 Mins',
    cookTimeText: '10 Mins',
    skillLevelMr: 'सोपे',
    skillLevelEn: 'Easy',
    rating: 4.95,
    reviewsCount: 12480,
    servings: 4,
    tags: ['under-15', 'school-tiffin', 'traditional'],
    fridgeKeys: ['onion', 'besan', 'curd'],
    nightPrepMr: 'भाजणीच्या पिठात मीठ-मसाले मोजून डब्यात काढून ठेवा.',
    nightPrepEn: 'Pre-measure bhajani flour with dry spices in a mixing bowl overnight.',
    ingredients: [
      { id: 'bt-1', textMr: '२ वाट्या भाजणीचे पीठ (Bhajani Flour)', textEn: '2 cups Multigrain Bhajani Flour', amount: '2', unitMr: 'वाट्या', unitEn: 'cups', defaultChecked: true },
      { id: 'bt-2', textMr: '१ मध्यम कांदा, बारीक चिरलेला (Onion)', textEn: '1 medium Onion, finely chopped', amount: '1', unitMr: 'नग', unitEn: 'medium', defaultChecked: true },
      { id: 'bt-3', textMr: '२ हिरव्या मिरच्या + आल्याची पेस्ट', textEn: '2 Green Chilies + Ginger paste', amount: '1', unitMr: 'चमचा', unitEn: 'tbsp' },
      { id: 'bt-4', textMr: '१/२ चमचा पांढरे तीळ व ओवा (Sesame & Carom)', textEn: '1/2 tsp White Sesame & Carom seeds', amount: '0.5', unitMr: 'चमचा', unitEn: 'tsp' },
      { id: 'bt-5', textMr: 'बारीक चिरलेली ताजी कोथिंबीर', textEn: 'Fresh chopped Coriander leaves', amount: '0.5', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'bt-6', textMr: 'तवा भाजण्यासाठी शुद्ध साजूक तूप / तेल', textEn: 'Pure Ghee or Oil for roasting', amount: '2', unitMr: 'चमचे', unitEn: 'tbsp' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'भाजणीचे मऊ पीठ मळा',
        titleEn: 'Knead Soft Spiced Dough',
        instructionMr: 'भाजणीच्या पिठात कांदा, कोथिंबीर, हिरवी मिरची-आले पेस्ट, तीळ, ओवा, हळद व कोमट पाणी घालून मऊसर मळा.',
        instructionEn: 'Mix bhajani flour with chopped onion, coriander, chili-ginger paste, sesame, carom seeds, turmeric, and warm water into a soft pliable dough.',
        timerSeconds: 180,
      },
      {
        stepNumber: 2,
        titleMr: 'ओल्या कापडावर थालीपीठ थापा',
        titleEn: 'Pat on Damp Cotton Cloth',
        instructionMr: 'ओल्या मलमल कापडावर पाण्याचा हात लावून पातळ थालीपीठ थापा आणि मध्यभागी ४-५ छोटी छिद्रे पाडा.',
        instructionEn: 'Pat a dough ball evenly onto a damp cotton cloth using wet fingers. Poke 4–5 small steam holes across the center.',
        timerSeconds: 120,
      },
      {
        stepNumber: 3,
        titleMr: 'तव्यावर खरपूस भाजून लोण्यासोबत वाढा',
        titleEn: 'Crisp on Tawa & Serve with Loni',
        instructionMr: 'गरम तव्यावर थालीपीठ उलटे टाकून छिद्रांमध्ये तूप सोडा. झाकण ठेवून २ मिनिटे वाफवा आणि लोण्यासोबत वाढा.',
        instructionEn: 'Transfer onto a hot cast-iron tawa, drizzle ghee into the holes, cover for 2 mins until crisp, and serve with fresh white loni.',
        timerSeconds: 180,
      },
    ],
  },
  {
    id: 'kothimbir-zunka-bhakri',
    titleMr: 'झटपट कोथिंबीर झुणका व ज्वारी बाइट्स',
    titleEn: '10-Min Besan Pithla / Zunka Bowl',
    shortDescMr: 'फ्रीजमध्ये भाज्या नसताना फक्त कांदा व बेसन वापरून होणारी १० मिनिटांची हमखास रेसिपी.',
    shortDescEn: 'No veggies in the fridge? Whip up this hearty spiced gram-flour zunka using pantry staples in 10 minutes.',
    image: BRAND_ASSETS.bhajaniThalipeeth,
    imageAlt: 'Warm Maharashtrian Zunka and Bhakri platter.',
    badgeMr: '10-Min Pantry Rescue',
    badgeEn: '10-Min Pantry Rescue',
    badgeIcon: 'local_fire_department',
    badgeTone: 'secondary',
    totalMins: 10,
    prepTimeText: '3 min prep • 7 min cook',
    cookTimeText: '7 Mins',
    skillLevelMr: 'अतिशय सोपे',
    skillLevelEn: 'Easy',
    rating: 4.85,
    reviewsCount: 1890,
    servings: 3,
    tags: ['under-15', 'traditional'],
    fridgeKeys: ['onion', 'besan'],
    isEmergency: true,
    nightPrepMr: 'कांदा बारीक चिरून किंवा कोथिंबीर निवडून ठेवा.',
    nightPrepEn: 'Keep onions and fresh coriander prepped in the crisper.',
    ingredients: [
      { id: 'kz-1', textMr: '१ वाटी हरभरा डाळीचे बेसन', textEn: '1 cup Gram Flour (Besan)', amount: '1', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'kz-2', textMr: '२ मध्यम कांदे बारीक चिरलेले', textEn: '2 medium Onions, finely chopped', amount: '2', unitMr: 'नग', unitEn: 'medium' },
      { id: 'kz-3', textMr: '१/२ चमचा मोहरी, जिरे, हिंग व लसूण ठेचा', textEn: 'Mustard, Cumin, Hing & Garlic paste', amount: '1', unitMr: 'चमचा', unitEn: 'tsp' },
      { id: 'kz-4', textMr: 'ताजी कोथिंबीर भरपूर', textEn: 'Fresh chopped Coriander', amount: '0.5', unitMr: 'वाटी', unitEn: 'cup' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'कांद्याची खमंग फोडणी',
        titleEn: 'Golden Onion Tempering',
        instructionMr: 'तेलात मोहरी, जिरे, हिंग, कढीपत्ता, लसूण व भरपूर कांदा गुलाबी होईपर्यंत परता.',
        instructionEn: 'Heat oil, temper mustard, cumin, hing, garlic, and sauté chopped onions until golden.',
        timerSeconds: 180,
      },
      {
        stepNumber: 2,
        titleMr: 'बेसन पेरून वाफ काढा',
        titleEn: 'Fold Besan & Steam',
        instructionMr: 'हळद-तिखट घालून कोरडे बेसन पेरा व पाण्याचा हबका मारून झाकणावर पाणी ठेवून ३ मिनिटे वाफवा.',
        instructionEn: 'Add turmeric and chili powder, sprinkle besan evenly, splash warm water, and steam covered for 3 minutes.',
        timerSeconds: 180,
      },
    ],
  },
  {
    id: 'batata-rassa-chawal',
    titleMr: 'बटाट्याची झटपट रस्सा भाजी (कुकर)',
    titleEn: '1-Whistle Batata Masala Bhaji',
    shortDescMr: 'मुलांच्या आवडीची बटाट्याची रस्सा भाजी बिना कांदा-लसूण किंवा कांद्यासोबत अवघ्या १२ मिनिटांत.',
    shortDescEn: 'Comforting potato curry cooked in one cooker whistle with aromatic goda masala and roasted peanut powder.',
    image: BRAND_ASSETS.vegGodaPulao,
    imageAlt: 'Comforting Maharashtrian potato curry with rice.',
    badgeMr: 'One-Pot Rescue',
    badgeEn: 'One-Pot Rescue',
    badgeIcon: 'timer',
    badgeTone: 'primary',
    totalMins: 12,
    prepTimeText: '4 min prep • 8 min cook',
    cookTimeText: '8 Mins',
    skillLevelMr: 'अतिशय सोपे',
    skillLevelEn: 'Easy',
    rating: 4.8,
    reviewsCount: 1420,
    servings: 4,
    tags: ['under-15', 'one-pot', 'no-onion-garlic', 'traditional'],
    fridgeKeys: ['potato', 'onion'],
    isEmergency: true,
    nightPrepMr: 'बटाटे सोलून पाण्यात ठेवा म्हणजे सकाळी काळे पडत नाहीत.',
    nightPrepEn: 'Peel potatoes and submerge in water in the fridge overnight to prevent browning.',
    ingredients: [
      { id: 'br-1', textMr: '३ मध्यम बटाटे (चौकोनी फोडी)', textEn: '3 medium Potatoes, cubed', amount: '3', unitMr: 'नग', unitEn: 'medium' },
      { id: 'br-2', textMr: '२ चमचे दाण्याचे कूट', textEn: '2 tbsp Roasted Peanut Powder', amount: '2', unitMr: 'चमचे', unitEn: 'tbsp' },
      { id: 'br-3', textMr: '१ चमचा गोडा मसाला व तिखट', textEn: '1 tsp Goda Masala & Chili Powder', amount: '1', unitMr: 'चमचा', unitEn: 'tsp' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'कुकरमध्ये बटाटे व मसाले परता',
        titleEn: 'Temper Spices & Potatoes',
        instructionMr: 'तेलात मोहरी, जिरे, हिंग, कढीपत्ता, बटाटा फोडी व गोडा मसाला परता.',
        instructionEn: 'Temper mustard, cumin, hing, and curry leaves; sauté potato cubes and Goda Masala for 2 minutes.',
        timerSeconds: 120,
      },
      {
        stepNumber: 2,
        titleMr: 'दाण्याचे कूट व १ शिट्टी',
        titleEn: 'Add Peanut Powder & 1 Whistle',
        instructionMr: 'दाण्याचे कूट, मीठ व गरम पाणी घालून १ शिट्टी घ्या. कोथिंबीर पेरून सर्व्ह करा.',
        instructionEn: 'Stir in peanut powder, salt, and hot water. Cook for 1 whistle and garnish with fresh coriander.',
        timerSeconds: 300,
      },
    ],
  },
  {
    id: 'dahi-dadpe-pohe',
    titleMr: 'दडपे पोहे (बिना गॅसची ५ मिनिटांची रेसिपी)',
    titleEn: 'No-Cook Maharashtrian Dadpe Pohe',
    shortDescMr: 'सकाळी अगदीच उशीर झाला असेल तर गॅस न लावता होणारे चटपटीत दडपे पोहे!',
    shortDescEn: 'Emergency 5-minute breakfast with thin poha, fresh grated coconut, onion, and sizzling tempering.',
    image: BRAND_ASSETS.heroPohe,
    imageAlt: 'Fresh Maharashtrian Dadpe Pohe with coconut and peanuts.',
    badgeMr: '5-Min Emergency',
    badgeEn: '5-Min Emergency',
    badgeIcon: 'bolt',
    badgeTone: 'secondary',
    totalMins: 8,
    prepTimeText: '5 min prep • 3 min rest',
    cookTimeText: '3 Mins',
    skillLevelMr: 'अतिशय सोपे',
    skillLevelEn: 'Easy',
    rating: 4.9,
    reviewsCount: 2150,
    servings: 2,
    tags: ['under-15', 'no-onion-garlic', 'traditional'],
    fridgeKeys: ['onion', 'poha', 'curd'],
    isEmergency: true,
    nightPrepMr: 'पातळ पोहे चाळून डब्यात तयार ठेवा.',
    nightPrepEn: 'Sift thin poha and keep ready in an airtight jar.',
    ingredients: [
      { id: 'dp-1', textMr: '२ वाट्या पातळ पोहे', textEn: '2 cups Thin Poha', amount: '2', unitMr: 'वाट्या', unitEn: 'cups' },
      { id: 'dp-2', textMr: '१/२ वाटी ताजे ओले खोबरे व नारळ पाणी', textEn: '1/2 cup Fresh Coconut & Coconut Water', amount: '0.5', unitMr: 'वाटी', unitEn: 'cup' },
      { id: 'dp-3', textMr: '१ बारीक चिरलेला कांदा व कोथिंबीर', textEn: 'Finely chopped Onion & Coriander', amount: '1', unitMr: 'नग', unitEn: 'small' },
    ],
    steps: [
      {
        stepNumber: 1,
        titleMr: 'कांदा-खोबरे-साखर चोळून घ्या',
        titleEn: 'Mix Onion, Coconut & Poha',
        instructionMr: 'कांदा, ओले खोबरे, मीठ, साखर व लिंबू हाताने एकत्र करून त्यात पातळ पोहे दडपून ५ मिनिटे झाकून ठेवा.',
        instructionEn: 'Rub onion, fresh coconut, salt, sugar, and lemon together; press in thin poha and cover for 5 minutes to soften.',
        timerSeconds: 300,
      },
      {
        stepNumber: 2,
        titleMr: 'खमंग तडका घाला',
        titleEn: 'Pour Sizzling Tempering',
        instructionMr: 'वरुन मोहरी, जिरे, हिंग, हिरवी मिरची व शेंगदाण्याची गरम फोडणी ओता आणि लगेच सर्व्ह करा.',
        instructionEn: 'Top with a sizzling tempering of mustard seeds, cumin, hing, green chili, and peanuts. Serve immediately.',
        timerSeconds: 90,
      },
    ],
  },
];

export interface TiffinDayPlan {
  dayKey: string;
  dayMr: string;
  dayEn: string;
  breakfastId: string;
  tiffinId: string;
  snackMr: string;
  snackEn: string;
  nightPrepMr: string;
  nightPrepEn: string;
}

export const DEFAULT_WEEKLY_TIFFIN_PLAN: TiffinDayPlan[] = [
  {
    dayKey: 'mon',
    dayMr: 'सोमवार',
    dayEn: 'Monday',
    breakfastId: 'matar-pohe',
    tiffinId: 'bhajani-thalipeeth',
    snackMr: 'राजगिरा लाडू व केळं',
    snackEn: 'Rajgira Ladoo & Banana',
    nightPrepMr: 'भाजणीचे पीठ मळून फ्रीजमध्ये झाकून ठेवा.',
    nightPrepEn: 'Mix dry bhajani spice mix and chop coriander.',
  },
  {
    dayKey: 'tue',
    dayMr: 'मंगळवार',
    dayEn: 'Tuesday',
    breakfastId: 'dahi-dadpe-pohe',
    tiffinId: 'methi-thepla',
    snackMr: 'भाजलेले मखाणे व मनुका',
    snackEn: 'Roasted Makhana & Raisins',
    nightPrepMr: 'मेथी निवडून धुवून कॉटन कापडात गुंडाळून ठेवा.',
    nightPrepEn: 'Wash and chop fresh methi leaves in cotton wrap.',
  },
  {
    dayKey: 'wed',
    dayMr: 'बुधवार',
    dayEn: 'Wednesday',
    breakfastId: 'moong-masala-poha',
    tiffinId: 'palak-paneer-roll',
    snackMr: 'सफरचंद फोडी व बदाम',
    snackEn: 'Apple Slices & Soaked Almonds',
    nightPrepMr: 'पालक प्युरी व किसलेले पनीर तयार ठेवा.',
    nightPrepEn: 'Prepare spinach puree and grate paneer.',
  },
  {
    dayKey: 'thu',
    dayMr: 'गुरुवार',
    dayEn: 'Thursday',
    breakfastId: 'kothimbir-zunka-bhakri',
    tiffinId: 'batata-rassa-chawal',
    snackMr: 'शेंगदाणा चिक्की',
    snackEn: 'Peanut Chikki',
    nightPrepMr: 'बटाटे सोलून पाण्यात ठेवा व तूर डाळ भिजत घाला.',
    nightPrepEn: 'Cube potatoes in water bowl and soak rice.',
  },
  {
    dayKey: 'fri',
    dayMr: 'शुक्रवार',
    dayEn: 'Friday',
    breakfastId: 'matar-pohe',
    tiffinId: 'veg-goda-pulao',
    snackMr: 'डिंक लाडू / खजूर रोल',
    snackEn: 'Date-Nut Ladoo',
    nightPrepMr: 'गाजर, फरसबी व मटार चिरून हवाबंद डब्यात ठेवा.',
    nightPrepEn: 'Dice carrots, beans, and shell peas.',
  },
];

export interface MasalaSpiceRatio {
  nameMr: string;
  nameEn: string;
  gramsPerKg: number;
  roastNoteMr: string;
  roastNoteEn: string;
}

export interface MasalaGuide {
  id: string;
  nameMr: string;
  nameEn: string;
  taglineMr: string;
  taglineEn: string;
  shelfLifeMr: string;
  shelfLifeEn: string;
  bestForMr: string;
  bestForEn: string;
  secretTipMr: string;
  secretTipEn: string;
  spices: MasalaSpiceRatio[];
}

export const MASALA_GUIDES: MasalaGuide[] = [
  {
    id: 'goda-masala',
    nameMr: 'अस्सल पारंपरिक गोडा मसाला',
    nameEn: 'Authentic Maharashtrian Goda Masala',
    taglineMr: 'मसाले भात, आमटी व भरली वांगी यासाठी गोडसर सुवासिक मसाला',
    taglineEn: 'Sweet, nutty aromatic spice blend for Masale Bhat, Amti, and stuffed veggies.',
    shelfLifeMr: '१२ महिने (हवाबंद काचेची बरणी)',
    shelfLifeEn: '12 Months (Airtight Glass Jar)',
    bestForMr: 'आमटी, गोडा पुलाव, भरली वांगी, उकडीचे बटाटे',
    bestForEn: 'Katachi Amti, Goda Pulao, Bharli Vangi, Daily Dal',
    secretTipMr: 'तीळ आणि सुके खोबरे वेगळे कोरडे भाजून थंड झाल्यावरच दळा, म्हणजे मसाला ओलसर होत नाही.',
    secretTipEn: 'Dry-roast sesame and grated dry coconut separately and cool completely before grinding so oil does not clump.',
    spices: [
      { nameMr: 'धणे (Coriander Seeds)', nameEn: 'Coriander Seeds (धणे)', gramsPerKg: 400, roastNoteMr: 'मंद आचेवर खमंग भाजणे', roastNoteEn: 'Dry roast on low flame' },
      { nameMr: 'किसलेले सुके खोबरे (Dry Coconut)', nameEn: 'Grated Dry Coconut', gramsPerKg: 250, roastNoteMr: 'सोनेरी रंगावर कोरडे भाजणे', roastNoteEn: 'Toast until light golden' },
      { nameMr: 'पांढरे तीळ (White Sesame)', nameEn: 'White Sesame Seeds', gramsPerKg: 100, roastNoteMr: 'तडतडेपर्यंत भाजणे', roastNoteEn: 'Toast until aromatic' },
      { nameMr: 'शहाजिरे व साधे जिरे', nameEn: 'Cumin & Shahjeera', gramsPerKg: 80, roastNoteMr: 'थोड्या तेलावर परपणे', roastNoteEn: 'Lightly toast with 1 drop oil' },
      { nameMr: 'दगडफूल, दालचिनी, लवंग, वेलची, तमालपत्र', nameEn: 'Stone Flower, Cinnamon, Clove, Bay Leaf', gramsPerKg: 120, roastNoteMr: '१ चमचा तेलावर खरपूस भाजणे', roastNoteEn: 'Slow-roast in 1 tsp oil' },
      { nameMr: 'ब्याडगी मिरची व हिंग', nameEn: 'Byadgi Chili & Hing', gramsPerKg: 50, roastNoteMr: 'कडक उन्हात वाळवून भाजणे', roastNoteEn: 'Sun-dry and crisp' },
    ],
  },
  {
    id: 'kala-masala',
    nameMr: 'खान्देशी व पुणेरी काळा मसाला',
    nameEn: 'Puneri & Khandeshi Kala Masala',
    taglineMr: 'मिसळ, मटकी उसळ आणि रस्सा भाज्यांना दाटपणा व झणझणीत चव देणारा',
    taglineEn: 'Dark roasted robust spice mix ideal for Misal, Usal, and rich Maharashtrian curries.',
    shelfLifeMr: '१२-१८ महिने',
    shelfLifeEn: '12–18 Months',
    bestForMr: 'झणझणीत मिसळ, कट आमटी, मटकी उसळ, पाटवडी रस्सा',
    bestForEn: 'Spicy Misal, Matki Usal, Patwadi Rassa',
    secretTipMr: 'खोबरे व कांदा काळपट तपकिरी रंगावर भाजताना सतत हलवत राहा; करपू देऊ नका.',
    secretTipEn: 'Stir dry coconut continuously until deep mahogany brown—never burnt—for signature color and aroma.',
    spices: [
      { nameMr: 'गंटूर व ब्याडगी लाल मिरची', nameEn: 'Guntur & Byadgi Red Chilies', gramsPerKg: 350, roastNoteMr: 'उन्हात वाळवून देठ काढणे', roastNoteEn: 'De-stem & crisp on low heat' },
      { nameMr: 'धणे व जिरे', nameEn: 'Coriander & Cumin Seeds', gramsPerKg: 250, roastNoteMr: 'कमी आचेवर तपकिरी भाजणे', roastNoteEn: 'Roast until deep brown' },
      { nameMr: 'सुके खोबरे व तीळ', nameEn: 'Dark-Roasted Coconut & Sesame', gramsPerKg: 200, roastNoteMr: 'गडद तपकिरी रंगावर भाजणे', roastNoteEn: 'Roast to deep mahogany' },
      { nameMr: 'दगडफूल, नागकेशर, त्रिफळा, जायफळ', nameEn: 'Dagadphool, Nagkeshar, Triphala, Nutmeg', gramsPerKg: 120, roastNoteMr: 'थोड्या तेलात परपणे', roastNoteEn: 'Roast gently in oil' },
      { nameMr: 'खडे मीठ व हिंग', nameEn: 'Rock Salt & Asafoetida', gramsPerKg: 80, roastNoteMr: 'शेवटी गरम मसाल्यात मिसळणे', roastNoteEn: 'Blend in warm batch' },
    ],
  },
  {
    id: 'malvani-masala',
    nameMr: 'अस्सल कोकणी मालवणी मसाला',
    nameEn: 'Coastal Konkani Malvani Masala',
    taglineMr: 'मिरचीची लालभडक तरी आणि कोकणी मसाल्यांचा सुगंध असणारा खास मसाला',
    taglineEn: 'Vibrant red coastal blend of 18 sun-dried whole spices for curries, sukka, and festive feasts.',
    shelfLifeMr: '१२ महिने',
    shelfLifeEn: '12 Months',
    bestForMr: 'वाटाणा उसळ, काळा वाटाणा सांबारे, कोकणी भाज्या',
    bestForEn: 'Black Peas Curry, Konkani Usal, Daily Stir-fries',
    secretTipMr: 'ब्याडगी व संकेश्वरी मिरचीचे प्रमाण २:१ ठेवल्यास रंग लालभडक येतो आणि तिखटपणा मध्यम राहतो.',
    secretTipEn: 'A 2:1 ratio of Byadgi to Sankeshwari chilies delivers rich crimson color with kid-friendly heat.',
    spices: [
      { nameMr: 'ब्याडगी व संकेश्वरी मिरची', nameEn: 'Byadgi & Sankeshwari Chilies', gramsPerKg: 500, roastNoteMr: 'थोड्या तेलात भाजणे', roastNoteEn: 'Toast lightly in oil' },
      { nameMr: 'अख्खे धणे व बडीशेप', nameEn: 'Coriander & Fennel Seeds', gramsPerKg: 220, roastNoteMr: 'मंद आचेवर भाजणे', roastNoteEn: 'Slow dry-roast' },
      { nameMr: 'बडी वेलची, मिरी, चक्रफूल, लवंग', nameEn: 'Black Cardamom, Pepper, Star Anise, Cloves', gramsPerKg: 150, roastNoteMr: 'सुवास येईपर्यंत भाजणे', roastNoteEn: 'Roast until fragrant' },
      { nameMr: 'जायपत्री, त्रिफळा, मेथी दाणे', nameEn: 'Mace, Triphala & Fenugreek Seeds', gramsPerKg: 80, roastNoteMr: 'अल्प तेलात परपणे', roastNoteEn: 'Light roast' },
      { nameMr: 'हळकुंड पावडर व हिंग', nameEn: 'Turmeric & Hing', gramsPerKg: 50, roastNoteMr: 'शेवटी मिसळणे', roastNoteEn: 'Mix before grinding' },
    ],
  },
];

export interface RecipeBooklet {
  id: string;
  badgeMr: string;
  badgeEn: string;
  titleMr: string;
  titleEn: string;
  subtitleMr: string;
  subtitleEn: string;
  pages: number;
  downloadsCount: string;
  rating: string;
  highlightsMr: string[];
  highlightsEn: string[];
}

export const RECIPE_BOOKLETS: RecipeBooklet[] = [
  {
    id: 'tiffin-30-days',
    badgeMr: 'मोफत ई-पुस्तिका',
    badgeEn: '100% Free Mom E-Book',
    titleMr: 'सुवर्ण सखी ३० दिवसांचा सकाळचा डबा गाईड',
    titleEn: 'Suvarn Sakhi 30-Day Morning Tiffin Guide',
    subtitleMr: '३० दिवस, ३० नवीन डबा रेसिपीज — फ्रिजवर लावण्यासाठी खास चार्ट्स',
    subtitleEn: '30 wholesome school & office tiffin formulas with night-prep cues and fridge-magnet printouts.',
    pages: 34,
    downloadsCount: '28,000+',
    rating: '4.9',
    highlightsMr: [
      'सकाळी ६ ते ७ वाजेपर्यंतचा १० मिनिटांचा टाईम-टेबल चार्ट',
      'पोळ्या मऊ राहण्याच्या व डबा न गळण्याच्या १२ टिप्स',
      'सोमवार ते शनिवार भाजी-पोळी कॉम्बो तक्ता',
    ],
    highlightsEn: [
      '10-minute morning assembly timeline (6 AM – 7 AM)',
      '12 non-soggy chapati & zero-spill packing secrets',
      'Monday to Saturday nutrition-balanced combo grid',
    ],
  },
  {
    id: 'aaji-masala-vatans',
    badgeMr: 'आजीचा खजिना',
    badgeEn: 'Heritage Guide',
    titleMr: 'आजीचे १२ अस्सल घरगुती मसाले व १५ दिवसांचे वाटण',
    titleEn: "Aaji's 12 Authentic Masalas & 15-Day Vatan",
    subtitleMr: 'गोडा मसाला, काळा मसाला व झटपट वाटण टिकवण्याचे अचूक प्रमाण',
    subtitleEn: 'Exact gram ratios for sun-dried Maharashtrian masalas and freezer-cube onion-coconut vatan.',
    pages: 22,
    downloadsCount: '19,400+',
    rating: '4.95',
    highlightsMr: [
      '२५० ग्रॅम ते २ किलो मसाल्याचे अचूक कोष्टक',
      'फ्रीजशिवाय ७ दिवस आणि फ्रीझरमध्ये ३० दिवस वाटण कसे टिकवावे',
      'कोणत्या भाजीला कोणता मसाला वापरावा याचा सोपा तक्ता',
    ],
    highlightsEn: [
      'Exact gram tables from 250g to 2kg batches',
      'Zero-preservative 15-day vatan cube storage method',
      'Quick pairing guide: Goda vs Kala vs Malvani Masala',
    ],
  },
  {
    id: 'festival-naivedya',
    badgeMr: 'सण आणि उत्सव विशेष',
    badgeEn: 'Festive Edition',
    titleMr: 'मराठमोळा सणांचा नैवेद्य व उपवास स्पेशल पुस्तिका',
    titleEn: 'Maharashtrian Festival Naivedya & Fasting Booklet',
    subtitleMr: 'उकडीचे मोदक, पुरणपोळी, कटाची आमटी आणि खमंग उपवासाचे पदार्थ',
    subtitleEn: 'Lump-free Puran Poli, steamed Ukadiche Modak, Katachi Amti, and crisp Sabudana classics.',
    pages: 28,
    downloadsCount: '15,200+',
    rating: '4.9',
    highlightsMr: [
      'पुरण मऊ व एकसारखे होण्याची हमखास पद्धत',
      'उकडीचे मोदक न फाटता सुबक वळण्याच्या टिप्स',
      'दिवाळी फराळ — चकली व करंजी अचूक प्रमाण',
    ],
    highlightsEn: [
      'Lump-free silky Puran & tangy Katachi Amti secrets',
      'Crack-free Ukadiche Modak steaming & pleating steps',
      'Crispy non-oily Chakli & Diwali Faral proportions',
    ],
  },
];

export const SMART_MOM_HACKS = [
  {
    titleMr: 'गव्हाची पोळी मऊ राहण्यासाठी:',
    titleEn: 'Keep Tiffin Chapatis Soft Till 2 PM:',
    descMr: 'डब्यात ठेवण्यापूर्वी खाली १ पातळ मलमल कापड किंवा टिश्यू ठेवा.',
    descEn: 'Line the steel tiffin box with a clean cotton muslin cloth or parchment sheet to absorb steam.',
  },
  {
    titleMr: 'कढी फुटू नये म्हणून:',
    titleEn: 'Prevent Curd Kadhi from Splitting:',
    descMr: 'गॅस बंद केल्यानंतरच सर्वात शेवटी मीठ घालावे.',
    descEn: 'Always turn off the flame before stirring in salt at the very end.',
  },
  {
    titleMr: 'झटपट वाटण:',
    titleEn: '15-Day Instant Gravy Cube Hack:',
    descMr: 'भाजलेला कांदा आणि खोबरे मिक्सरमध्ये वाटून फ्रिझरमध्ये बर्फाच्या ट्रेमध्ये ठेवा.',
    descEn: 'Blend roasted onion and dry coconut into a thick paste and freeze in ice-cube trays for 5-min curries.',
  },
];
