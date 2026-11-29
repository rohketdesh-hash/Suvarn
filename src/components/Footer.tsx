import { BRAND_ASSETS, Language, NavTab } from '../data/recipes';
import { SafeImage } from './SafeImage';

interface FooterProps {
  language: Language;
  onNavigateTab: (tab: NavTab) => void;
  onShowToast: (msg: string) => void;
}

export function Footer({ language, onNavigateTab, onShowToast }: FooterProps) {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface mt-10 pt-10 pb-6 shadow-[0_-4px_24px_rgba(141,75,0,0.03)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-outline-variant/30">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="Suvarn Sakhi Logo"
                className="h-8 w-8 rounded-md object-contain"
                fallbackIcon="soup_kitchen"
              />
              <span className="font-headline text-[20px] font-semibold text-primary">
                Suvarn Sakhi (सुवर्ण सखी)
              </span>
            </div>
            <p className="text-[16px] leading-6 text-on-surface-variant max-w-md">
              {language === 'mr'
                ? 'व्यस्त मातांसाठी अस्सल महाराष्ट्रीयन पाककला, ताण-मुक्त सकाळचा डबा चार्ट, घरगुती मसाल्यांचे अचूक प्रमाण आणि पिढ्यानपिढ्याचा अन्नसंस्कार.'
                : 'Empowering busy mothers with authentic Maharashtrian culinary wisdom, stress-free morning tiffin plans, aromatic spice ratios, and wholesome generational food heritage.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <button
                type="button"
                onClick={() =>
                  onShowToast(
                    language === 'mr'
                      ? 'WhatsApp Mom Circle निमंत्रण लिंक कॉपी केली आहे!'
                      : 'WhatsApp Mom Circle invite link copied!'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tertiary text-on-tertiary hover:bg-tertiary-container text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>WhatsApp Mom Circle</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onShowToast(
                    language === 'mr'
                      ? 'Telegram Community लिंक कॉपी केली आहे!'
                      : 'Telegram Community invite link copied!'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container text-primary hover:bg-surface-container-high text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>Telegram Community</span>
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-headline text-[20px] font-semibold text-on-surface mb-4">
              Traditional Festivals (सण आणि उत्सव)
            </h4>
            <ul className="space-y-2 text-[14px] text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('recipe-books-and-pdfs')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Ganesh Chaturthi Naivedya (मोदक &amp; नैवेद्य)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('recipe-books-and-pdfs')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Diwali Faral Masters (पारंपरिक दिवाळी फराळ)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('quick-20-min-recipes')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Gudi Padwa &amp; Puran Poli (गुढीपाडवा विशेष)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('recipe-books-and-pdfs')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Makar Sankranti Tilgul (संक्रांत तिळगूळ)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('quick-20-min-recipes')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Navratri Fasting Recipes (उपवासाचे पदार्थ)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-[20px] font-semibold text-on-surface mb-4">
              Kitchen Hacks (स्वयंपाकघर युक्त्या)
            </h4>
            <ul className="space-y-2 text-[14px] text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('traditional-masala-guides')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  15-Day Onion-Coconut Vatan Prep
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('traditional-masala-guides')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Instant Maharashtrian Goda Masala Balance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('busy-mom-tiffin-box')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Crispy Non-Soggy Tiffin Chapati Secrets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('weekly-meal-planner')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Smart Sunday Meal Prepping Rituals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('traditional-masala-guides')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Iron Kadhai Seasoning &amp; Care
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-[20px] font-semibold text-on-surface mb-4">
              Cookbook &amp; Tools
            </h4>
            <ul className="space-y-2 text-[14px] text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('weekly-meal-planner')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Printable Weekly Planner PDF
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('traditional-masala-guides')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Gharghuti Masala Ratio Calculator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('busy-mom-tiffin-box')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Nutrition Chart for School Tiffin
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('recipe-books-and-pdfs')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Grandmother's Health Soups (कढण)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateTab('weekly-meal-planner')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Kitchen Grocery Checklist
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-on-surface-variant text-[14px]">
          <p>© 2025 Suvarn Sakhi (पाककला सखी). Made with maternal love &amp; pure ghee for every hardworking mother.</p>
          <p className="flex items-center gap-1 text-primary font-medium">
            <span className="material-symbols-outlined text-[16px]">favorite</span>
            <span>अन्नपूर्णा सदा पूर्ण शङ्कर प्राणवल्लभे</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
