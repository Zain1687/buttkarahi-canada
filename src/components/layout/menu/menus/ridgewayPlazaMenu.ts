import type { MenuStructure } from "./sharedMenu";
import channaChat from "@/public/menu/chana chat.webp";
import freshVegSalad from "@/public/menu/FRESH VEGETABLE SALAD.png";
import OnionSalad from "@/public/menu/Onion Salad.png";
import ICELANDSALAD from "@/public/menu/ICELANDSALAD.png";
import GRILLEDCHICKENSALAD from "@/public/menu/Grilled Chicken Salad.png";
import villageFries from "@/public/menu/VILLAGE FRIES.webp";
import crispyGarlicFries from "@/public/menu/CRISPY GARLIC FRIES.webp";
import CRISPYDELIGHTTENDERS from "@/public/menu/CRISPYDELIGHTTENDERS.png";
import Naggest from "@/public/menu/nuggetsandfries.png";
import ParathaRole from "@/public/menu/PARATHA_ROLL_Tikka_Boti__Kabab-removebg-preview.png";
import buttSpecialGoatKarahi from "@/public/menu/Butt special goat karahi.webp";
import CharsiGoatKarahi from "@/public/menu/Charsi goat karahi.webp";
import Beefkarahi from "@/public/menu/Butt special beef karahi.webp";
import BeefCharsiKarahi from "@/public/menu/BEEFCHARSIKARAHI.webp";
import ButtSpecialBoneInChicken from "@/public/menu/Butt special chicken karahi boon in.webp";
import ButtSpecialBoneLessChicken from "@/public/menu/Butt special boneless chicken karahi.webp";
import MakhmaliChickenKarahi from "@/public/menu/MakhmaliChickenKarahi.webp";
import CharsiChickenBoneInKarahi from "@/public/menu/Charsi Chicken Karahi.webp";
import MalaiTikkaKarahi from "@/public/menu/MalaiTikkaKarahi.png";
import chickenSeekhKabab from "@/public/menu/CHICKEN SEEKH KEBAB (3 PIECES).webp";
import chickenTikeBoti from "@/public/menu/chickenTikeBoti.webp";
import chicknMalaiBoti from "@/public/menu/CHICKEN MALAI BOTI.webp";
import chickenBiryani from "@/public/menu/CHICKEN BIRYANI.webp";
import chickenTikkaBiryani from "@/public/menu/chickenTikkaBiryani.webp";
import MatarPulao from "@/public/menu/Matar Pulao.png";
import Raita from "@/public/menu/Raita.webp";
import mintRaita from "@/public/menu/mintRaita.webp";
import KhatiMeethiChatni from "@/public/menu/KhatiMeethiChatni.webp";
import YakhniPulao from "@/public/menu/YAKHNI PULAO.webp";
import NyStyleGyro from "@/public/menu/NEW YORK STYLE GYRO.png";
import TikkaOnRice from "@/public/menu/TikkaOnRice.webp";
import sizzlingKababOnRice from "@/public/menu/sizzlingKababOnRice2.webp";
import FishOnRice from "@/public/menu/FishOnRice2.webp";
import paneerKarahi from "@/public/menu/Paneer KarahiNew.png";
import daalChanna from "@/public/menu/Daal Chana.webp";
import lahoriChanna from "@/public/menu/Lahori ChannaNew.png";
import plainNaan from "@/public/menu/plainNaan2.webp";
import tandooriRoti from "@/public/menu/Tandoori roti.png";
import khameeriRoti from "@/public/menu/Khameeri roti.png";
import seaSameNaan from "@/public/menu/Sesame naan.png";
import kalvanjiNaan from "@/public/menu/kalvanjiNaan.webp";
import butterNaan from "@/public/menu/BUTTER NAAN.png";
import garlicNaan from "@/public/menu/Garlic naan.png";
import kheer from "@/public/menu/kheer2.webp";
import gulabJaman from "@/public/menu/GULAB JAMUN (3 PIECES).png";
import rabriGulabJamun from "@/public/menu/RabriGulabJamun.png";
import rabriFalooda from "@/public/menu/rabriFalooda.webp";
import khoyeWaliKulfi from "@/public/menu/KHOYE WALI QULFI.png";
import BROWNIESUNDAE from "@/public/menu/BROWNIE SUNDAE.png";
import mangoLassi from "@/public/menu/mangoLassi2.webp";
import mangoShake from "@/public/menu/Mango Shake.png";
import mintMargrita from "@/public/menu/MINT MARGARITA.png";
import Lassi from "@/public/menu/SWEET LASSI.png";
import pakola from "@/public/menu/pakola.webp";
import peshawriKehwa from "@/public/menu/peshawriKehwa2.webp";
import karakChai from "@/public/menu/karakChai2.webp";
import popCan from "@/public/menu/popCan.webp";
import barbican from "@/public/menu/barbican.png";
import springWater from "@/public/menu/springWater.webp";
import midnightWave from "@/public/menu/midnight_wave.png";
import biscoffeShake from "@/public/menu/Biscoffe_Shake.png";
import chocolateHazelnut from "@/public/menu/Chocolate_Hazelnut.png";
import fishPakora from "@/public/menu/Fish_Pakora.png";
import honeyGarlicWings from "@/public/menu/Honey_Garlic_Wings.png";
import royalCream from "@/public/menu/Royal_Cream.png";
import stawberryCakeShake from "@/public/menu/Stawberry_Cake_Shake.png";
import tandooriChickenLeg from "@/public/menu/Tandoori_Chicken_Leg.png";
import NargassiKofta from "@/public/menu/NargassiKofta.png";
import ChickenKababKarahi from "@/public/menu/ChickenKababKarahi.webp";
import whiteRice from "@/public/menu/WHITE RICE.webp";
import lemonade from "@/public/menu/lemonade.webp";
import BeefSeekhKabab from "@/public/menu/BeefSeekhKabab.webp";
import BarBQPlatter from "@/public/menu/BARBQPLATTER_Ridgeway.png";
import FishWithFries from "@/public/menu/FISH AND FRIES.png";
import iceCream from "@/public/menu/iceCream.webp";
import LahoreFish from "@/public/menu/LAHORI FRIED FISH.webp";
import buttSpecialLambKarahi from "@/public/menu/Butt special lamb karahi.webp";

const ridgewayPlazaMenu: MenuStructure = {
    Appetizers: [
        // {
        //     id: 1,
        //     title: "LAHORI FRIED FISH (2 Pieces)",
        //     price: 16.99,
        //     category: "Appetizers",
        //     image: LahoreFishRidgeway,
        //     description:
        //         "Savor our Lahori Fried Fish, featuring succulent fish bites coated in a spiced batter and deep-fried to golden perfection. Each crunchy piece bursts with flavors that capture the vibrant essence of Lahore's street food for an unforgettable experience.",
        // },
        {
            id: 1,
            title: "LAHORI FRIED FISH",
            price: 22.99,
            category: "Appetizers",
            image: LahoreFish,
            description:
                "Savor our Lahori Fried Fish, featuring succulent fish bites coated in a spiced batter and deep-fried to golden perfection. Each crunchy piece bursts with flavors that capture the vibrant essence of Lahore's street food for an unforgettable experience.",
        },
        {
            id: 9,
            title: "FISH PAKORA",
            price: 10.99,
            category: "Appetizers",
            image: fishPakora,
            description:
                "Savor our Lahori-style Fish Pakora, featuring succulent fish bites coated in a flavorful, spiced gram-flour batter and deep-fried to golden perfection. Each crunchy piece delivers bold, aromatic flavors inspired by the vibrant street food culture of Lahore, offering a crispy exterior and tender, juicy center for an unforgettable taste experience.",
        },
        {
            id: 10,
            title: "FISH AND FRIES ",
            price: 16.99,
            category: "Appetizers",
            image: FishWithFries,
            description:
                "Crispy, golden-battered fish fillets paired with perfectly seasoned, golden fries offer a delightful combination of textures and flavors. This classic dish is elevated with the bold, tangy taste of our special khatti-meethi chutney, adding a unique Pakistani twist. A perfect balance of savory, sweet, and spice in every bite.",
        },
        {
            id: 2,
            title: "CHANNA CHAT",
            price: 9.99,
            category: "Appetizers",
            image: channaChat,
            description:
                "Indulge in our Channa Chaat, a colorful medley of tender potatoes, hearty chickpeas, juicy tomatoes, and zesty green chilies. Enhanced with special chaat masala and a drizzle of tangy chutney, every bite offers a sensational mix of exciting flavors.",
        },
        {
            id: 3,
            title: "HONEY GARLIC WINGS",
            price: 11.99,
            image: honeyGarlicWings,
            category: "Appetizers",
            description:
                "Crispy, tender chicken wings tossed in a sweet and savory honey-garlic glaze. Bursting with flavor, perfectly balanced between sticky sweetness and aromatic garlic, these wings are an irresistible treat for any appetite.",
        },
        // {
        //     id: 4,
        //     title: "LADDU PEETHI",
        //     price: 12.99,
        //     image: ladduPeethi,
        //     category: "Appetizers",
        //     description:
        //         "A special Lahori street food favorite featuring crispy deep-fried lentil patties, served with a medley of tangy and sweet chutneys, and garnished with fresh shredded radish. Savory, flavorful, and delightfully crunchy, this dish captures the authentic taste of Lahore’s bustling streets.",
        // },
        {
            id: 5,
            title: "GRILLED CHICKEN SALAD",
            price: 11.99,
            image: GRILLEDCHICKENSALAD,
            category: "Appetizers",
            description:
                "Juicy grilled boneless chicken served over a fresh mix of lettuce, tomatoes, cucumber and olives, topped with our signature house dressing.",
        },
        {
            id: 6,
            title: "ICELAND SALAD",
            price: 9.99,
            image: ICELANDSALAD,
            category: "Appetizers",
            description:
                "Iceland Salad is a fresh blend of crisp lettuce, juicy tomatoes, crunchy cucumbers, and savory olives. It’s topped with a tangy house special sauce that enhances the natural flavors. Light and refreshing, it’s the perfect choice for a healthy and satisfying meal.",
        },
        {
            id: 7,
            title: "FRESH VEGETABLE SALAD",
            price: 6.99,
            category: "Appetizers",
            image: freshVegSalad,
            description:
                "A refreshing blend of crisp cucumber, ripe tomato, crunchy onion, and fresh lettuce, complemented by tangy olives and a hint of zesty lemon. Light, flavorful, and the perfect accompaniment to any meal.",
        },
        {
            id: 8,
            title: "ONION SALAD",
            price: 2.99,
            image: OnionSalad,
            category: "Appetizers",
            description:
                "Elevate your dining experience with our Onion Salad, featuring crisp diced onions and zesty green chilies. A generous squeeze of fresh lemon adds a tangy brightness, creating a refreshing side that complements your meal with satisfying crunch.",
        },
    ],
    kidsMenu: [
        {
            id: 1,
            title: "VILLAGE FRIES",
            price: 6.99,
            category: "Kids Menu",
            image: villageFries,
            description:
                "Crafted from premium potatoes and expertly seasoned, these fries deliver a perfectly crisp, golden crunch in every bite. Enjoy them as a delightful snack or side that adds fun to mealtime for kids and adults alike, making them a family favorite.",
        },
        {
            id: 2,
            title: "CRISPY GARLIC FRIES",
            price: 9.99,
            image: crispyGarlicFries,
            category: "Kids Menu",
            description:
                "Golden, crispy fries drizzled with a rich garlic sauce and lightly seasoned with our signature mild masala blend for an extra burst of flavor. These fries are sure to be a hit with kids, transforming a classic favorite into a savory treat they’ll adore.",
        },
        {
            id: 3,
            title: "CRISPY DELIGHT CHICKEN TENDERS",
            price: 10.99,
            image: CRISPYDELIGHTTENDERS,
            category: "Kids Menu",
            description:
                "Juicy chicken strips wrapped in a golden, crunchy coating tender inside, crispy outside, and perfect with any dip.",
        },
        {
            id: 4,
            title: "CHICKEN NUGGETS AND FRIES",
            image: Naggest,
            price: 9.99,
            category: "Kids Menu",
            description:
                "Crispy chicken nuggets served hot with golden fries, making a classic comfort-food combo.Perfectly seasoned, crunchy on the outside and tender inside—great for a quick, satisfying snack or meal .",
        },
        {
            id: 5,
            title: "PARATHA ROLL (Tikka Boti / Kabab)",
            image: ParathaRole,
            price: 11.99,
            category: "Kids Menu",
            description:
                "Succulent grilled chicken tikka or chicken/beef kabab paired with a fresh veggie medley, wrapped in warm paratha and served alongside crispy fries. This tasty roll is a fun and flavorful way for kids to enjoy their meal, combining protein and veggies in one delicious bite.",
        },
    ],
    Karahi: [
        {
            id: 1,
            title: "BUTT SPECIAL GOAT KARAHI",
            priceFull: 75.99,
            priceHalf: 44.99,
            category: "Karahi",
            image: buttSpecialGoatKarahi,
            description:
                "Experience tender goat simmered in our signature style, enriched with a unique fusion of aromatic spices. Each savory bite showcases the best of traditional cooking, delivering a delightful experience that will keep you returning for more.",
        },
        {
            id: 2,
            title: "CHARSI GOAT KARAHI",
            priceFull: 75.99,
            priceHalf: 44.99,
            category: "Karahi",
            image: CharsiGoatKarahi,

            description:
                "Savor tender goat pieces prepared in a traditional wok, capturing the famous Charsi essence with simple seasoning of salt and black pepper. Each bite reflects the authenticity of this classic dish, a must-try for meat lovers.",
        },
        {
            id: 3,
            title: "BUTT SPECIAL LAMB KARAHI",
            priceFull: 69.99,
            priceHalf: 39.99,
            image: buttSpecialLambKarahi,

            category: "Karahi",
            description:
                "Indulge in succulent lamb, tenderly simmered in a traditional wok and infused with our exclusive blend of spices. This dish promises mouthwatering flavors that will leave you craving more with every delicious bite.",
        },
        {
            id: 4,
            title: "BUTT SPECIAL VEAL KARAHI",
            priceFull: 54.99,
            image: Beefkarahi,
            priceHalf: 36.99,
            category: "Karahi",
            description:
                "Savor savory veal seasoned and stir-cooked in a wok using our signature technique. This dish captures traditional flavors, offering a satisfying experience that showcases the richness of veal in every bite, ideal for meat lovers.",
        },
        {
            id: 5,
            title: "VEAL CHARSI KARAHI",
            image: BeefCharsiKarahi,
            priceFull: 54.99,
            priceHalf: 36.99,
            category: "Karahi",
            description:
                "Enjoy tender veal prepared in the traditional Charsi method, stir-fried with a savory blend of salt and black pepper. The bold flavors highlight the meat's natural goodness, making it a favorite for sharing with friends and family",
        },
        {
            id: 6,
            title: "BUTT SPECIAL CHICKEN KARAHI (BONE-IN)",
            priceFull: 46.99,
            priceHalf: 30.99,
            image: ButtSpecialBoneInChicken,

            category: "Karahi",
            description:
                "Enjoy bone-in chicken simmered in a rich, tangy gravy infused with our signature spices. This dish offers a hearty, flavorful experience, making it a popular choice for chicken lovers seeking something special with every bite.",
        },
        {
            id: 7,
            title: "BUTT SPECIAL CHICKEN KARAHI (BONELESS)",
            image: ButtSpecialBoneLessChicken,

            priceFull: 52.99,
            priceHalf: 34.99,
            category: "Karahi",
            description:
                "Butt Special Chicken Karahi Boneless is a flavorful, rich dish where tender boneless chicken is cooked in a wok with a blend of aromatic spices, fresh tomatoes, and green chilies. The dish is finished with a touch of ginger, cilantro, and a splash of lemon juice, creating a savory and spicy experience.",
        },
        {
            id: 8,
            title: "CHARSI CHICKEN KARAHI (BONE-IN)",
            priceFull: 46.99,
            priceHalf: 30.99,
            category: "Karahi",
            image: CharsiChickenBoneInKarahi,

            description:
                "Enjoy Bone in Chicken prepared in traditional charsi style, seasoned simply with salt and black pepper. This dish emphasizes natural chicken flavors, delivering a comforting meal that pair wonderfully with naan/bread.",
        },
        {
            id: 9,
            title: "MAKHMALI CHICKEN KARAHI",
            image: MakhmaliChickenKarahi,
            priceFull: 46.99,
            priceHalf: 30.99,
            category: "Karahi",
            description:
                "Experience the tender chicken immersed in a buttery, creamy sauce with a perfect blend of spices, all served in a sizzling karahi. Each bite offers a luxurious, comforting taste that pairs beautifully with freshly baked naan or steamed rice. A dish that brings the authentic flavors of the Pakistani kitchen right to your table.",
        },
        {
            id: 10,
            title: "TIKKA KARAHI",
            price: 29.99,
            category: "Karahi",
            image: MalaiTikkaKarahi,
            description:
                "Tender boneless chicken simmered in a rich blend of creamy butter, fresh cream, and a signature special sauce, delivering a decadent and aromatic delight.",
        },
        {
            id: 11,
            title: "KABAB KARAHI (Chicken/Beef)",
            price: 29.99,
            category: "Karahi",
            image: ChickenKababKarahi,
            description:
                "Chicken/Beef cooked in our authentic savory and tangy sauce in our authentic style, tossed with our special blend of spices.",
        }
    ],
    BBQ: [
        {
            id: 1,
            title: "TANDOORI CHICKEN LEG (2 Legs)",
            price: 19.99,
            category: "BBQ",
            image: tandooriChickenLeg,
            description:
                "Tender chicken leg marinated in a traditional Pakistani spice blend and slow cooked in a Grill to deliver a rich, vibrant flavor. Juicy, perfectly roasted, and infused with authentic taste, this timeless classic offers an unforgettable culinary experience.",
        },
        {
            id: 2,
            title: "CHICKEN SEEKH KEBAB (3 PIECES)",
            price: 17.99,
            category: "BBQ",
            image: chickenSeekhKabab,
            description:
                "Ground chicken mixed with onion, ginger, garlic, and a medley of spices, expertly grilled in a traditional clay oven. Each kebab is juicy and flavorful, perfectly paired with our delicious chutney that enhances its rich taste and offers a delightful experience.",
        },
        {
            id: 3,
            title: "BEEF SEEKH KEBAB ( 3 PIECES )",
            price: 18.99,
            category: "BBQ",
            image: BeefSeekhKabab,
            description:
                "Savory, spiced beef mince, skillfully grilled in a traditional clay oven, ensuring a juicy and aromatic experience. Each kebab is paired with zesty chutney that enhances the flavor profile, making it a perfect appetizer that will leave you wanting more.",
        },
        {
            id: 4,
            title: "CHICKEN TIKKA BOTI (Boneless)",
            price: 17.99,
            category: "BBQ",
            image: chickenTikeBoti,
            description:
                "Savor five pieces of tender chicken, marinated in our signature tandoori spices, and grilled to perfection in a traditional clay oven. This dish offers a delightful combination of smokiness and spices, served with flavorful chutney that complements each bite.",
        },
        {
            id: 5,
            title: "CHICKEN MALAI BOTI ( 5 PIECES )",
            price: 18.99,
            category: "BBQ",
            image: chicknMalaiBoti,
            description:
                "Tender, creamy-marinated chicken bites, perfectly grilled in a traditional clay oven. Each bite is infused with rich flavors that melt in your mouth, accompanied by flavorful chutney that complements the dish beautifully, enhancing your BBQ experience.",
        },
        {
            id: 6,
            title: "MIX BAR B Q PLATTER",
            price: 54.99,
            category: "BBQ",
            image: BarBQPlatter,
            description:
                "A hearty and flavorful BBQ feast featuring two fish fillets, two chicken seekh kababs, two flavorful beef seekh kababs. The platter also includes three tikka boti, and one tandoori Chicken Leg all grilled to perfection. Served with a generous portion of rice, crispy fries, and a side of fresh salad for a complete and satisfying meal. Perfect for sharing or indulging solo!",
        }
    ],
    RiceCreations: [
        {
            id: 1,
            title: "CHICKEN BIRYANI",
            price: 18.99,
            image: chickenBiryani,
            category: "Rice Creations",
            description:
                "Fragrant Basmati rice infused with succulent chicken and a blend of our unique, signature spices for an unforgettable taste. Each bite transports you to a realm of rich flavors, making this biryani a timeless favorite that rice lovers can't resist enjoying",
        },
        {
            id: 2,
            title: "CHICKEN TIKKA BIRYANI",
            price: 18.99,
            image: chickenTikkaBiryani,
            category: "Rice Creations",
            description:
                "Aromatic Basmati rice layered with tender, spiced chicken tikka and a distinctive mix of our handpicked seasonings for an unforgettable taste. The robust flavors of chicken tikka beautifully complement the rice, creating a harmonious and satisfying meal.",
        },
        {
            id: 3,
            title: "VEAL PULAO",
            price: 22.99,
            image: YakhniPulao,
            category: "Rice Creations",
            description:
                "Aromatic long-grain rice simmered in a flavorful veal yakhni, infused with whole spices for a deep, traditional taste. Tender veal pieces and fragrant broth come together to create a warm, comforting pulao with rich, soulful flavor in every spoonful.",
        },
        {
            id: 4,
            title: "MATAR PULAO",
            price: 10.99,
            image: MatarPulao,
            category: "Rice Creations",
            description:
                "Fragrant basmati rice dish cooked with tender green peas and a blend of aromatic spices creating a light and flavorful dish, served with refreshing mint Raita for a perfect balance of taste and texture.",
        },
        {
            id: 5,
            title: "NEW YORK STYLE GYRO",
            price: 17.99,
            category: "Rice Creations",
            image: NyStyleGyro,
            description:
                "Tender chicken served over seasoned rice, drizzled with a tangy garlic-spice sauce, garnished with olives, crisp lettuce, juicy tomatoes, and refreshing cucumber for the perfect crunch. This dish is a delightful fusion of flavors and textures in every bite.",
        },
        {
            id: 6,
            title: "TIKKA ON THE RICE",
            price: 18.99,
            category: "Rice Creations",
            image: TikkaOnRice,
            description:
                "Savory tikka served over fragrant rice, paired with a crisp garden salad and our house-made sauce. This combination delivers a satisfying crunch, rich flavors, and refreshing balance, making each element complement the other in a delightful dining experience.",
        },
        {
            id: 7,
            title: "SIZZLING KEBAB ON THE RICE",
            price: 18.99,
            category: "Rice Creations",
            image: sizzlingKababOnRice,
            description:
                "Grilled Chicken kebab served over fragrant rice, accompanied by a crisp garden salad and our house-special sauce. This dish offers a perfect balance of savory warmth, vibrant flavor, and refreshing texture.",
        },
        {
            id: 8,
            title: "CRISPY FISH ON THE RICE",
            price: 18.99,
            category: "Rice Creations",
            image: FishOnRice,
            description:
                "Succulently seasoned, crunchy fried fish served on a bed of fragrant rice, paired with a vibrant garden salad and our signature sauce. This dish delivers a delightful crunch, rich flavor, and refreshing contrast that elevates your meal to a new level of satisfaction.",
        },
        {
            id: 9,
            title: "WHITE RICE",
            image: whiteRice,
            price: 5.99,
            category: "Rice Creations",
            description:
                "Long grain Basmati rice cooked to perfection, offering a delicate, fluffy consistency. This simple yet essential side complements any dish beautifully, making it a versatile choice for those who appreciate the finer qualities of rice with every meal.",
        }
    ],
    Vegetarian: [
        {
            id: 1,
            title: "PANEER KARAHI",
            price: 21.99,
            category: "Vegetarian",
            image: paneerKarahi,
            description:
                "Tender paneer (cheese) cubes simmered in a rich gravy infused with aromatic Karahi Masala. This delightful dish pairs perfectly with naan, roti, or basmati rice, delivering a fusion of flavors and satisfying textures that will leave you craving more.",
        },
        {
            id: 2,
            title: "DAAL CHANNA KARAHI",
            price: 14.99,
            category: "Vegetarian",
            image: daalChanna,
            description:
                "Lentils are cooked to perfection for vegetable lovers, seasoned with fragrant spices, and topped with a dollop of butter. This wholesome dish is hearty and nutritious, making it an ideal choice for anyone seeking a comforting vegetarian meal.",
        },
        {
            id: 3,
            title: "KHOYE WALY CHANNY",
            price: 14.99,
            category: "Vegetarian",
            image: lahoriChanna,
            description:
                "Chickpeas are prepared overnight in traditional Lahori style, seasoned with a blend of spices, and enriched with butter and khoya. Each bite offers a taste of Lahore's rich culinary heritage, providing warmth and satisfaction with its authentic and comforting flavors.",
        },
    ],
    SeaFood: [],
    Handi: [
        {
            id: 1,
            title: "NARGASSI KOFTA HANDI (CHICKEN)",
            price: 22.99,
            category: "Handi",
            image: NargassiKofta,
            description:
                "Delicately crafted chicken koftas with a soft, egg-filled center, simmered in luxuriously spiced handi gravy. Infused with yogurt, aromatic spices, and slowly cooked for depth of flavor, this classic dish offers a rich, comforting, and unforgettable taste experience.",
        },
        {
            id: 2,
            title: "ROYAL CREAMY WHITE HANDI (CHICKEN BONELESS)",
            price: 29.99,
            category: "Handi",
            image: royalCream,
            description:
                "Tender, succulent chicken pieces simmered in a luxuriously smooth white gravy, delicately spiced and enriched with cream, almonds, and cashew nuts. Velvety, aromatic, and indulgently rich, this royal delicacy promises a melt-in-the-mouth experience that captivates every palate.",
        },
    ],
    NaanAndBreads: [
        {
            id: 1,
            title: "BUTTER NAAN",
            price: 2.99,
            image: butterNaan,
            category: "Naan and Breads",
            description:
                "A buttery, golden-brown delight that pairs perfectly with rich, hearty dishes. The luxurious flavor of butter adds an indulgent touch, making it a beloved favorite that complements various bold curries and stews.",
        },
        {
            id: 2,
            title: "PLAIN NAAN",
            price: 2.99,
            category: "Naan and Breads",
            image: plainNaan,
            description:
                "Soft, unleavened bread that is ideal for pairing with various dishes. Its pillowy texture enhances everything from rich curries to grilled meats, providing a satisfying base that complements and elevates each meal to new heights.",
        },
        {
            id: 3,
            title: "SESAME NAAN (KULCHA)",
            price: 3.49,
            category: "Naan and Breads",
            image: seaSameNaan,
            description:
                "Nutty and aromatic, adorned with toasted sesame seeds. This bread combines a soft texture with a delightful crunch, enhancing your meal with an extra layer of flavor that pairs beautifully with both savory and sweet dishes.",
        },
        {
            id: 4,
            title: "GARLIC NAAN",
            price: 4.49,
            category: "Naan and Breads",
            image: garlicNaan,
            description:
                "An aromatic flatbread bursting with rich garlic flavor. This naan enhances your meal with its bold taste and serves as a delectable treat on its own, perfect for dipping or enjoying alongside your favorite dishes.",
        },
        {
            id: 5,
            title: "TANDOORI ROTI",
            price: 2.99,
            category: "Naan and Breads",
            image: tandooriRoti,
            description:
                "Classic charred flatbread, authentically cooked in a tandoor for exceptional flavor. The smoky aroma and slightly crisp edges make it a delightful partner for your favorite dishes, adding an authentic touch to every dining experience.",
        },
        {
            id: 6,
            title: "KHAMEERI ROTI",
            price: 2.99,
            category: "Naan and Breads",
            image: khameeriRoti,
            description:
                "Mughal yeast bread that is light and fluffy, making it perfect for curries. Its airy texture and subtle tang complement rich sauces beautifully, ideal for sopping up gravies while providing a deliciously satisfying chew.",
        },
        {
            id: 7,
            title: "KALVANJI NAAN",
            price: 3.49,
            category: "Naan and Breads",
            image: kalvanjiNaan,
            description:
                "Infused with nigella seeds for a distinct, savory twist. This naan features a unique flavor profile that enhances its softness, making it an excellent choice for those looking to elevate their meal with aromatic flair.",
        },
    ],
    Desserts: [
        {
            id: 1,
            title: "RABRI FALOODA",
            price: 12.99,
            category: "Desserts",
            image: rabriFalooda,
            description:
                "Experience the fusion of silky falooda seviyan enveloped in rich, aromatic Rabri. This unique dessert blends creamy and chewy textures, providing a luxurious finish to any meal, ensuring a memorable sweet treat.",
        },
        {
            id: 2,
            title: "KHEER",
            price: 9.99,
            category: "Desserts",
            image: kheer,
            description:
                "A rich dessert made from rice and whole milk, garnished with a mix of nuts. This creamy treat perfectly balances sweetness and texture, making it a comforting end to any meal, whether for celebrations or as an everyday indulgence.",
        },
        {
            id: 3,
            title: "KHOYE WALI QULFI",
            price: 3.99,
            category: "Desserts",
            image: khoyeWaliKulfi,
            description:
                "Traditional Pakistani dessert made with rich, slow cooked milk, khoya and nuts, delivering a smooth and creamy texture infused with aromatic cardamom. Topped with finely chopped nuts and rose petals for a luxurious finish.",
        },
        {
            id: 4,
            title: "BROWNIE SUNDAE",
            price: 6.99,
            category: "Desserts",
            image: BROWNIESUNDAE,
            description:
                "Hot meets cold in this epic dessert clash! Fudgy brownie, vanilla ice cream, and a chocolatey drizzle—fun, messy, and dangerously delicious.",
        },
        {
            id: 5,
            title: "ICE-CREAM",
            image: iceCream,
            price: 4.99,
            category: "Desserts",
            description:
                "Enjoy two scoops of your favorite ice cream! This treat promises creamy, refreshing indulgence, perfect for satisfying any sweet tooth while offering a variety of flavors to suit every palate and preference.",
        },
        {
            id: 6,
            title: "RABRI GULAB JAMAN",
            price: 9.99,
            category: "Desserts",
            image: rabriGulabJamun,
            description:
                "Soft, warm Gulab jamuns soaked in fragrant sugar syrup and served over thick, creamy rabri. This rich fusion of velvety sweetness and traditional flavor creates a decadent dessert that melts in every bite.",
        },
        {
            id: 7,
            title: "PAKISTANI GULAB JAMAN (3 Pieces)",
            price: 5.99,
            category: "Desserts",
            image: gulabJaman,
            description:
                "Golden-hued, deep-fried dessert balls soaked in luscious sugar syrup. These soft, melt-in-your-mouth treats are a staple of Indian cuisine, balancing sweetness and warmth, ensuring each bite is a delightful experience.",
        },
    ],
    ADDONS: [
        {
            id: 1,
            title: "RAITA",
            price: 2.99,
            category: "BBQ",
            image: Raita,
            description:
                "Creamy yogurt blended with cumin and select spices for a refreshing complement. This raita adds a cool and tangy flavor that balances out spicy dishes, making it an essential side for your BBQ experience, enhancing every bite with its freshness.",
        },
        {
            id: 2,
            title: "MINT RAITA",
            price: 2.99,
            category: "BBQ",
            image: mintRaita,
            description:
                "A refreshing blend of cilantro, fresh mint, green chilies, and spices folded into creamy yogurt. This raita is a perfect accompaniment to grilled items, providing a burst of freshness and enhancing your meal’s overall flavor with each dip.",
        },
        {
            id: 3,
            title: "KHATTI MEETHI CHATNI",
            price: 2.99,
            category: "BBQ",
            image: KhatiMeethiChatni,
            description:
                "A tangy-sweet chutney crafted from tamarind, dried damsons, apricots, and dates. This chutney provides a perfect contrast to the savory dishes, adding a delightful zing that elevates your BBQ dining experience to new heights of flavor.",
        },
    ],
    ColdAndHotDrinks: [
        {
            id: 1,
            title: "MINT MARGARITA",
            price: 8.99,
            image: mintMargrita,
            category: "Beverages",
            description:
                "Refresh yourself with our Mint Margarita! This invigorating cocktail blends fresh mint with zesty lime, offering a cool twist that's perfect for any occasion. It’s the ultimate pick-me-up that leaves you feeling revitalized and energized.",
        },
        {
            id: 2,
            title: "MIDNIGHT WAVE",
            price: 8.99,
            image: midnightWave,
            category: "Beverages",
            description:
                "A refreshing fusion of zesty lemon, cool mint, and vibrant blue and white hues, this fizzy drink is as visually stunning as it is delicious. With a sugar-rimmed glass, ice cubes, and a hint of citrus, the midnight wave is the perfect balance of sweetness and tanginess, transporting you to a tropical paradise with every sip.",
        },
        {
            id: 3,
            title: "MANGO LASSI",
            price: 6.99,
            image: mangoLassi,
            category: "Beverages",
            description:
                "Indulge in our Mango Lassi, a creamy yogurt drink bursting with the luscious flavor of ripe mangoes. Perfectly blended for a refreshing experience, it adds a sweet twist to any meal, making it a delightful tropical treat you won't want to miss.",
        },
        {
            id: 4,
            title: "MANGO SHAKE",
            price: 6.99,
            image: mangoShake,
            category: "Beverages",
            description:
                "Experience bliss with our Mango Shake, a delightful mix of sweet, ripe mangoes and creamy goodness. Each sip is smooth and satisfying, perfect for cooling off on hot days or enjoying as a delicious dessert that tantalizes your taste buds.",
        },
        {
            id: 5,
            title: "LASSI ( SWEET / SALTY )",
            price: 6.99,
            image: Lassi,
            category: "Beverages",
            description:
                "Savor the refreshing delight of Lassi! Our traditional yogurt drink comes in sweet and salty varieties, each offering a unique taste experience that cools you down and perfectly complements your meal, making it a must-try beverage.",
        },
        {
            id: 6,
            title: "CHOCOLATE HAZELNUT SHAKE",
            price: 10.99,
            image: chocolateHazelnut,
            category: "Beverages",
            description:
                "A rich, velvety blend of whole milk, chocolate hazelnut syrup, and chocolate ice cream. Served chilled and topped with a swirl of whipped cream.",
        },
        {
            id: 7,
            title: "STRAWBERRY SHORT CAKE SHAKE",
            price: 10.99,
            image: stawberryCakeShake,
            category: "Beverages",
            description:
                "A dreamy blend of vanilla ice cream, strawberry sauce and short cake pieces, finished with whipped cream on top.",
        },
        {
            id: 8,
            title: "BISCOFFE SHAKE",
            price: 10.99,
            image: biscoffeShake,
            category: "Beverages",
            description:
                "Biscoff Shake combines vanilla ice cream, whole milk, and crushed Biscoff cookies into a rich, spiced beverage that’s more than just a drink. It’s an enjoyable treat.",
        },
        {
            id: 9,
            title: "PAKOLA",
            price: 2.99,
            image: pakola,
            category: "Beverages",
            description:
                "Experience Pakola, a classic Pakistani soft drink known for its unique flavor. This refreshing beverage pairs beautifully with your meal or can be enjoyed on its own, capturing the essence of Pakistani culture and loved by all ages.",
        },
        {
            id: 10,
            title: "POP",
            price: 2.49,
            image: popCan,
            category: "Beverages",
            description:
                "Choose from a variety of soft drinks in pop cans! Enjoy your favorite fizzy flavors alongside your meal or as a refreshing treat any time. Perfect for those who crave something sweet and bubbly to complement their dining experience.",
        },
        {
            id: 11,
            title: "BARBICAN",
            price: 2.99,
            image: barbican,
            category: "Beverages",
            description: "Barbican is a refreshing sparkling beverage with a crisp, clean taste and lively bubbles. Lightly fruity and perfectly balanced, it offers a sophisticated alternative to traditional soft drinks. Served chilled, it’s an elegant, thirst-quenching choice for any occasion."
        },
        {
            id: 12,
            title: "SPRING WATER",
            largePrice: 3.49,
            smallPrice: 1.49,
            image: springWater,
            category: "Beverages",
            description:
                "Stay refreshed with our pure spring water, perfect for hydrating and revitalizing. This crisp, clean beverage is ideal for cleansing your palate or quenching your thirst, making it the perfect accompaniment to any meal.",
        },
        {
            id: 13,
            title: "KARAK CHAI",
            price: 4.99,
            image: karakChai,
            category: "Beverages",
            description:
                "Indulge in our robust Karak Chai, a spiced tea that delivers a powerful flavor experience. Each sip blends rich tea leaves with aromatic spices and milk, creating a delightful drink that's perfect for tea lovers seeking something special.",
        },
        {
            id: 14,
            title: "PESHAWRI KAHWA",
            price: 2.99,
            image: peshawriKehwa,
            category: "Beverages",
            description:
                "Indulge in Peshawri Kahwa, a fragrant green tea infused with exotic spices. This aromatic beverage offers soothing warmth and comfort, making it perfect for any time of day, whether you're looking for refreshment or relaxation.",
        },
        {
            id: 15,
            title: "LEMONADE",
            image: lemonade,

            price: 4.99,
            category: "Beverages",
            description:
                "Enjoy a zesty explosion of flavor with our freshly squeezed lemonade! Made with ripe lemons and just the right amount of sweetness, this invigorating drink is perfect for quenching your thirst and uplifting your spirits on sunny days.",
        }
    ],
};

export default ridgewayPlazaMenu;
