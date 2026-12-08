import type { Locale } from "@/i18n/config";
import type { FaqGroup } from "@/types";

/**
 * FAQ content. `id` is the stable anchor for each group (the same in every
 * language).
 *
 * Price, payment, warranty and delivery time hold the questions buyers ask
 * most. Their answers are SAMPLE copy written to show the structure: they
 * avoid exact figures, but each one still needs checking. CONFIRM every
 * answer with Nigat's sales team (deposit amount, accepted payment methods,
 * what the quote includes, warranty terms, lead times) before launch.
 * An item whose `answer` is `null` is hidden on the site, and a group with
 * no answered items is hidden too.
 */
type DraftFaqGroup = Omit<FaqGroup, "items"> & { items: { question: string; answer: string | null }[] };

const FAQ_GROUPS: Record<Locale, DraftFaqGroup[]> = {
  en: [
    {
      id: "price",
      title: "Price",
      items: [
        {
          question: "How much does a vehicle cost?",
          answer:
            "Where a price is confirmed it is shown on the model's page. For other models, call or message us and we will send you a written quote for the model and trim you want.",
        },
        {
          question: "What does the price include?",
          answer:
            "Your quote lists everything you pay, including the vehicle, customs duty and taxes, so you know the full cost before you commit.",
        },
        {
          question: "Do prices change?",
          answer:
            "Prices can change with exchange rates and duty. The price on your written quote is held for the period stated on it.",
        },
      ],
    },
    {
      id: "payment",
      title: "Payment",
      items: [
        {
          question: "How do I pay?",
          answer:
            "Payment is made by bank transfer to Nigat Fanawi Trading PLC's company account. We never ask for payment to a personal account.",
        },
        {
          question: "Do I need to pay a deposit?",
          answer:
            "For vehicles on order, a deposit confirms your order and the balance is paid before delivery. For vehicles in stock, you pay in full when you collect. We confirm the amounts in writing.",
        },
        {
          question: "Can I pay in instalments or with a bank loan?",
          answer:
            "Ask our team about the options available for your purchase, including payment through your bank.",
        },
      ],
    },
    {
      id: "warranty",
      title: "Warranty",
      items: [
        {
          question: "What warranty do I get?",
          answer:
            "Every vehicle comes with a warranty. Its length and what it covers depend on the model, and we give you the terms in writing when you buy.",
        },
        {
          question: "Where is warranty work done?",
          answer:
            "Our after-sales team handles warranty service and maintenance at our garage, so you deal with the same company that sold you the car.",
        },
        {
          question: "Is the battery of an electric vehicle covered?",
          answer:
            "Yes. Battery cover for electric and hybrid models is included in the warranty terms we give you, which state its length and conditions.",
        },
      ],
    },
    {
      id: "delivery",
      title: "Delivery time",
      items: [
        {
          question: "How long until I get my vehicle?",
          answer:
            "Vehicles marked \"Available now\" can be handed over within days of payment. Vehicles on order usually take 6 to 10 weeks, depending on the model; each model page shows its typical lead time.",
        },
        {
          question: "Will I know where my vehicle is while I wait?",
          answer:
            "Yes. We keep you updated at each step, from order to shipping, customs clearance and handover.",
        },
        {
          question: "Where do I collect my vehicle?",
          answer:
            "You collect it from us in Addis Ababa, where we walk you through the vehicle and its documents.",
        },
      ],
    },
    {
      id: "vehicles",
      title: "Vehicles",
      items: [
        {
          question: "Can you import a specific vehicle for me?",
          answer:
            "Yes. Tell us the vehicle you are looking for and your preferences, and our team will explain the options and next steps for importing it.",
        },
        {
          question: "How can I find out which vehicles are available?",
          answer:
            "Browse the Vehicles page: each model shows its price and availability where confirmed. For anything else, call us, message us on Telegram or WhatsApp, or send an enquiry about the model.",
        },
        {
          question: "Can you help me choose between vehicle types?",
          answer:
            "Yes. Tell us how you plan to use the vehicle — commuting, family travel or work — and we will talk you through the models that suit you best.",
        },
        {
          question: "Can I arrange to see a vehicle in person?",
          answer:
            "Get in touch through the contact page or by phone and we will discuss arranging a visit at a convenient time.",
        },
      ],
    },
    {
      id: "services",
      title: "Services",
      items: [
        {
          question: "How do I book a service or inspection?",
          answer:
            "Send an enquiry choosing the service you need, or call us. Share your vehicle details and we will confirm the next steps with you.",
        },
        {
          question: "Can you help me source a specific part?",
          answer:
            "Yes — send us your vehicle details and a description of the part or accessory you need, and we will let you know what options are available.",
        },
      ],
    },
    {
      id: "getting-in-touch",
      title: "Getting in touch",
      items: [
        {
          question: "What is the best way to contact NF Car Importer?",
          answer:
            "Call us, message us on Telegram or WhatsApp, or use the enquiry form on our contact page. Including the model or part you are looking for helps us respond faster.",
        },
        {
          question: "What happens after I send an enquiry?",
          answer:
            "A member of our team reviews your message and gets back to you using the contact details you provided.",
        },
      ],
    },
  ],
  am: [
    {
      id: "price",
      title: "ዋጋ",
      items: [
        {
          question: "የተሽከርካሪ ዋጋ ስንት ነው?",
          answer:
            "ዋጋው የተረጋገጠ ከሆነ በሞዴሉ ገጽ ላይ ይታያል። ለሌሎች ሞዴሎች ይደውሉልን ወይም ይጻፉልን፤ ለሚፈልጉት ሞዴል እና ዓይነት የጽሑፍ የዋጋ ማቅረቢያ እንልክልዎታለን።",
        },
        {
          question: "ዋጋው ምን ያካትታል?",
          answer:
            "የዋጋ ማቅረቢያው የሚከፍሉትን ሁሉ ይዘረዝራል፤ ተሽከርካሪውን፣ የጉምሩክ ቀረጥ እና ታክስን ጨምሮ። ስለዚህ ከመወሰንዎ በፊት ሙሉ ወጪውን ያውቃሉ።",
        },
        {
          question: "ዋጋዎች ይለወጣሉ?",
          answer:
            "ዋጋዎች በምንዛሪ ተመን እና በቀረጥ ሊለወጡ ይችላሉ። በጽሑፍ የዋጋ ማቅረቢያዎ ላይ ያለው ዋጋ በላዩ ላይ ለተገለጸው ጊዜ ይጸናል።",
        },
      ],
    },
    {
      id: "payment",
      title: "ክፍያ",
      items: [
        {
          question: "እንዴት እከፍላለሁ?",
          answer:
            "ክፍያ የሚፈጸመው በባንክ ዝውውር ወደ ንጋት ፋናዊ ትሬዲንግ ኃ.የተ.የግ.ማ. የድርጅት ሂሳብ ነው። ወደ ግል ሂሳብ እንዲከፍሉ በፍጹም አንጠይቅም።",
        },
        {
          question: "ቅድመ ክፍያ መክፈል አለብኝ?",
          answer:
            "በትዕዛዝ ለሚመጡ ተሽከርካሪዎች ቅድመ ክፍያ ትዕዛዝዎን ያረጋግጣል፤ ቀሪው ከርክክብ በፊት ይከፈላል። ለተዘጋጁ ተሽከርካሪዎች ሲረከቡ ሙሉ ክፍያ ይፈጽማሉ። መጠኑን በጽሑፍ እናረጋግጥልዎታለን።",
        },
        {
          question: "በክፍፍል ወይም በባንክ ብድር መክፈል እችላለሁ?",
          answer: "በባንክዎ በኩል መክፈልን ጨምሮ ለግዢዎ ያሉትን አማራጮች ቡድናችንን ይጠይቁ።",
        },
      ],
    },
    {
      id: "warranty",
      title: "ዋስትና",
      items: [
        {
          question: "ምን ዓይነት ዋስትና አገኛለሁ?",
          answer:
            "እያንዳንዱ ተሽከርካሪ ዋስትና አለው። የዋስትናው ጊዜ እና የሚሸፍነው እንደ ሞዴሉ ይለያያል፤ ሲገዙ ውሉን በጽሑፍ እንሰጥዎታለን።",
        },
        {
          question: "የዋስትና አገልግሎት የት ይሰጣል?",
          answer:
            "ከሽያጭ በኋላ አገልግሎት ቡድናችን የዋስትና አገልግሎት እና ጥገናን በጋራዣችን ይሰጣል፤ መኪናውን ከሸጠልዎ ድርጅት ጋር ነው የሚሠሩት።",
        },
        {
          question: "የኤሌክትሪክ ተሽከርካሪ ባትሪ በዋስትና ይሸፈናል?",
          answer:
            "አዎ። ለኤሌክትሪክ እና ሃይብሪድ ሞዴሎች የባትሪ ሽፋን በምንሰጥዎ የዋስትና ውል ውስጥ ተካትቷል፤ ጊዜውንና ሁኔታዎቹን ይገልጻል።",
        },
      ],
    },
    {
      id: "delivery",
      title: "የርክክብ ጊዜ",
      items: [
        {
          question: "ተሽከርካሪዬን በምን ያህል ጊዜ እረከባለሁ?",
          answer:
            "\"አሁን ይገኛል\" የተባሉ ተሽከርካሪዎች ከክፍያ በኋላ በጥቂት ቀናት ውስጥ ይረከባሉ። በትዕዛዝ የሚመጡ ተሽከርካሪዎች እንደ ሞዴሉ ብዙውን ጊዜ ከ6 እስከ 10 ሳምንት ይወስዳሉ፤ እያንዳንዱ የሞዴል ገጽ የተለመደውን የመጠበቂያ ጊዜ ያሳያል።",
        },
        {
          question: "በምጠብቅበት ጊዜ ተሽከርካሪዬ የት እንዳለ አውቃለሁ?",
          answer: "አዎ። ከትዕዛዝ እስከ ጭነት፣ የጉምሩክ ሂደት እና ርክክብ ድረስ በእያንዳንዱ ደረጃ እናሳውቅዎታለን።",
        },
        {
          question: "ተሽከርካሪዬን የት እረከባለሁ?",
          answer: "አዲስ አበባ ከእኛ ይረከባሉ፤ ተሽከርካሪውን እና ሰነዶቹን እናስረዳዎታለን።",
        },
      ],
    },
    {
      id: "vehicles",
      title: "ተሽከርካሪዎች",
      items: [
        {
          question: "የምፈልገውን የተወሰነ ተሽከርካሪ ልታስመጡልኝ ትችላላችሁ?",
          answer:
            "አዎ። የሚፈልጉትን ተሽከርካሪ እና ምርጫዎችዎን ይንገሩን፤ ቡድናችን አማራጮቹን እና ለማስመጣት ቀጣይ እርምጃዎችን ያብራራልዎታል።",
        },
        {
          question: "የትኞቹ ተሽከርካሪዎች እንዳሉ እንዴት ማወቅ እችላለሁ?",
          answer:
            "የተሽከርካሪዎች ገጽን ይመልከቱ፤ እያንዳንዱ ሞዴል የተረጋገጠ ዋጋ እና ተገኝነት ካለ ያሳያል። ለሌላ ማንኛውም ጥያቄ ይደውሉልን፣ በቴሌግራም ወይም በዋትስአፕ ይጻፉልን፣ ወይም ስለ ሞዴሉ ጥያቄ ይላኩ።",
        },
        {
          question: "ከተሽከርካሪ ዓይነቶች መካከል እንድመርጥ ልትረዱኝ ትችላላችሁ?",
          answer:
            "አዎ። ተሽከርካሪውን እንዴት ለመጠቀም እንዳሰቡ ይንገሩን — ለዕለት ጉዞ፣ ለቤተሰብ ወይም ለሥራ — የሚስማሙዎትን ሞዴሎች እናስረዳዎታለን።",
        },
        {
          question: "ተሽከርካሪውን በአካል ማየት እችላለሁ?",
          answer: "በአድራሻ ገጻችን ወይም በስልክ ያግኙን፤ በሚመችዎ ጊዜ ጉብኝት ስለማመቻቸት እንወያያለን።",
        },
      ],
    },
    {
      id: "services",
      title: "አገልግሎቶች",
      items: [
        {
          question: "አገልግሎት ወይም ምርመራ እንዴት ማስያዝ እችላለሁ?",
          answer:
            "የሚፈልጉትን አገልግሎት መርጠው ጥያቄ ይላኩ ወይም ይደውሉልን። የተሽከርካሪዎን ዝርዝር ያጋሩን፤ ቀጣይ እርምጃዎችን እናረጋግጥልዎታለን።",
        },
        {
          question: "የተወሰነ መለዋወጫ እንዳገኝ ልትረዱኝ ትችላላችሁ?",
          answer:
            "አዎ — የተሽከርካሪዎን ዝርዝር እና የሚፈልጉትን መለዋወጫ ወይም ተጨማሪ ዕቃ መግለጫ ይላኩልን፤ ያሉትን አማራጮች እናሳውቅዎታለን።",
        },
      ],
    },
    {
      id: "getting-in-touch",
      title: "እኛን ማግኘት",
      items: [
        {
          question: "ኤንኤፍ የመኪና አስመጪን ለማግኘት የተሻለው መንገድ ምንድነው?",
          answer:
            "ይደውሉልን፣ በቴሌግራም ወይም በዋትስአፕ ይጻፉልን፣ ወይም በአድራሻ ገጻችን ያለውን የጥያቄ ቅጽ ይጠቀሙ። የሚፈልጉትን ሞዴል ወይም መለዋወጫ ማካተት በፍጥነት ምላሽ እንድንሰጥ ይረዳናል።",
        },
        {
          question: "ጥያቄ ከላክሁ በኋላ ምን ይሆናል?",
          answer: "ከቡድናችን አንድ ባለሙያ መልእክትዎን ይመለከትና በሰጡት አድራሻ ያገኝዎታል።",
        },
      ],
    },
  ],
};

/** Groups with answered questions only; unanswered drafts stay hidden. */
export function getFaqGroups(locale: Locale): FaqGroup[] {
  return FAQ_GROUPS[locale]
    .map((group) => ({
      ...group,
      items: group.items.filter((item): item is { question: string; answer: string } => item.answer !== null),
    }))
    .filter((group) => group.items.length > 0);
}
