/**
 * Passos/etapas do quiz
 * Contém todas as perguntas e opções que o usuário verá durante o quiz
 */

import { QuizStepType } from "@/types/quiz";
import { RecipeImages, ChefImages, landImages } from '@/assets/imageExports';

export const quizSteps: QuizStepType[] = [
  // Step 0 - Landing Page
  {
    name: "landing",
    title: "On vous a menti.",
    textBlocks: [
      {
        content: "<i class= 'text-[#7A7A7A] text-[14px]'>Vous pouvez manger une <strong> pizza gratinée</strong>, des <strong>lasagnes fondantes</strong>, un <strong>plat de pâtes savoureuses,</strong> ou un <strong>tiramisu crémeux</strong> — <em>sans sucre, sans gluten, sans lactose.</em><br/><span class= 'text-[#7A7A7A]'>Et vous resservir. Sans culpabilité.</span><i>"
      },
      {
        content: "🎁 <span class= 'text-[#e03e3e] text-[14px]'>En 60 secondes, découvre ton profil gourmand et accède à la collection privée de plus de 500 recettes créées par la <span class='text-[#e03e3e] font-serif italic relative after:content-['.'] after:text-[#7A7A7A]'><strong>Cheffe Amélie<strong></span>.<span>"
      }
    ],
    // image: "https://cdn.xquiz.co/images/94f2084a-557c-43be-abcc-2ba23141cb46",
    image: landImages.landGif,
    imageAlt: "Desserts sans sucre, sans gluten, sans lactose",
    buttonText: "Découvrir mon profil gourmand",
    footerText: "💬 <span class= 'text-[#7A7A7A]'>Plus de <strong>170 000 femmes</strong> femmes ont déjà découvert leur profil gourmand.<br>Rejoins-les — ce test prend moins de 60 secondes.</span>"
  },
  
  // Step 1
  {
    name: "discourage",
    title: "<span class='text-[#e03e3e] italic'>As-tu des intolérances ou sensibilités alimentaires ?</span>",
    options: [
      {
        value: "fades",
        label: "🌾 Oui, au gluten"
      },
      {
        value: "faim",
        label: "🥛Oui, au lactose"
      },
      {
        value: "idees",
        label: "🍚 Oui, au sucre"
      },
      {
        value: "abandon",
        label: "🥚Oui, autre "
      },
      {
        value: "manger",
        label: "🍓 Non, mais je veux mieux manger"
      }
    ]
  },
  
  // Step 2
  {
    name: "dessert",
    title: "<span class='font-semibold text-[#7A7A7A] text-[16px] italic'>Merci de ta réponse.<br>Ce sont des phrases que j’entends chaque semaine…<br> Et peut-être qu'en silence, toi aussi tu t’es déjà dit l’une d’elles.</span><br/><span class='text-[#e03e3e] text-[16px] italic font-Interbold'>Dis-moi : laquelle te ressemble le plus ?</span>",
    // image: RecipeImages.grid,
    imageAlt: "Collection de desserts sans sucre, sans gluten, sans lactose",
    options: [
      {
        value: "brownie",
        label: "😕 <span class= 'text-[#7A7A7A]'>« J’ai essayé de manger sain… mais c’est toujours compliqué, cher ou sans goût. »</span>"
      },
      {
        value: "brioche",
        label: "😣 <span class= 'text-[#7A7A7A]'>« Avec mes intolérances, chaque repas est un risque. »</span>"
      },
      {
        value: "tartelette",
        label: "😒 <span class= 'text-[#7A7A7A]'>« J’ai acheté un ebook… reçu un PDF froid, sans âme. »</span>"
      },
      {
        value: "baguette",
        label: "🥱 <span class= 'text-[#7A7A7A]'>« Je voudrais cuisiner… mais je suis épuisée. »</span>"
      },
      {
        value: "baguette",
        label: "😔 <span class= 'text-[#7A7A7A]'>« Je sors moins, juste pour éviter la frustration. »</span>"
      },
      {
        value: "baguette",
        label: "😵‍💫 <span class= 'text-[#7A7A7A]'>« J’ai testé des recettes d’Instagram… chaos total. »</span>"

      },
      {
        value: "baguette",
        label: "😩 <span class= 'text-[#7A7A7A]'>« Bien manger me semble trop difficile. Je mange ce que je peux, pas ce que je veux. »</span>"
      },
      {
        value: "baguette",
        label: "🤔 <span class= 'text-[#7A7A7A]'>« Je me reconnais dans presque toutes les options. »</span>"
      }
    ]
  },
  
  // Step 3
  {
    name: "tried_recipes",
    title: "<span class='font-semibold text-[#e03e3e] italic'>Même avec des restrictions… quel plat te manque le plus, celui que tu rêverais de savourer sans douleur ?</span>",
    image: landImages.etapaGif,
    imageAlt: "Collection de desserts sans sucre, sans gluten, sans lactose",
    options: [
      {
        value: "Pizza",
        label: "🍕 Pizza"
      },
      {
        value: "Lasagnes",
        label: "🍲 Lasagnes"
      },
      {
        value: "Pâtes",
        label: "🍝 Pâtes"
      },
      {
        value: "Tiramisu",
        label: "🍰 Tiramisu"
      },
      {
        value: "Viennoiseries",
        label: "🥐 Viennoiseries "
      },
      {
        value: "Tartes",
        label: "🥧 Tartes & Quiches"
      }
    ]
  },
  
  
  // Step 4
  {
    name: "chef_profile",
    image: landImages.RenataImage,
    imageAlt: "Chef Amélie Dupont",
    title: "🌿 <span class='font-serif italic'>Une histoire avec la Cheffe Amélie Dupont<br>Son histoire, sa mission, ses recettes.</span> <br><span class='text-[13px] font-serif italic text-[#7A7A7A]'>Son histoire, sa mission, ses recettes.</span>",
    description: "",
    textBlocks: [
      {
        content: "<span class= 'text-[14px]'>Née à Aix-en-Provence, Amélie a grandi entourée de saveurs et de recettes familiales.</span>"
      },
      {
        content: "<span class= 'text-[14px]'>Mais en découvrant ses propres intolérances, elle a connu la frustration de ne plus pouvoir manger ce qu’elle aimait.</span>"
      },
      {
        content: "<span class= 'text-[14px]'>Elle a longtemps cru que la solution était de tout éliminer : gluten, lactose, sucre…</span>"
      },
      {
        content: "<span class= 'text-[14px]'>Le résultat? Des plats fades, compliqués… et trop souvent le silence de passer envie en famille ou entre amis.</span>",
      },
      {
        content: "<span class= 'text-[14px]'>Jusqu’au jour où elle a trouvé une autre voie: <strong>prendre chaque recette “interdite”, en analyser les composants et la recréer avec des substitutions intelligentes et stratégiques.</strong></span>"
      },
      {
        content: "<span class= 'text-[14px]'>Ainsi, elle a retrouvé la même saveur, le même plaisir… mais sans douleur, sans inconfort et sans culpabilité.</span>"
      },
      {
        content: "<span class= 'text-[14px] text-[#e03e3e]'><strong>Plus de 500 études ont déjà été transformées en recettes délicieuses.</strong></span>"
      },
      {
        content: "<span class= 'text-[14px]'>Vous n’avez pas besoin d’être experte, ni de passer des heures en cuisine ou de dépenser une fortune en ingrédients: <strong>Amélie a déjà rendu tout simple, pratique et accessible pour vous.</strong></span>"
      },
      {
        content: "<span class= 'text-[14px]'>Cette collection a déjà redonné liberté et plaisir à table à des milliers de familles.<br>Et elle peut faire la même chose pour la vôtre.</span>"
      },
    ],
    buttonText: "Lire les témoignages réels des élèves"
  },
  
  // Step 5
  {
    name: "testimonials",
    title: "<span class='text-red-500 font-semibold'>Ce qu’elles ont à partager</span> <br> <span class='text-[#7A7A7A] italic font-serif text-[20px]'> Découvrez les récits inspirants derrière chaque recette.</span>",
    description: "<span class='text-primary'>Faites glisser ➤ pour voir ce qu'elles disent.</span>",
    isTestimonialStep: true,
    buttonText: "🔍 DÉCOUVRIR MON PROFIL"
  },
  
// Step 6
  {
    name: "improve",
    title: "<span class='text-red-500 italic font-semibold'>Maintenant, dis-moi avec sincérité : <br>Qu’aimerais-tu changer AUJOURD’HUI ?</span>",
    options: [
      {
        value: "digestion",
        label: "😣 Réduire les ballonnements et remettre tes vêtements sans te sentir gonflée"
      },
      {
        value: "sugar",
        label: "😬 Contrôler ton envie de sucre, sans culpabilité"
      },
      {
        value: "weight",
        label: "😌 Perdre du poids sans supprimer ce que tu aimes"
      },
      {
        value: "energy",
        label: "😴 Retrouver ton énergie, mieux dormir, être en paix"
      },
      {
        value: "all",
        label: "😋 Regoûter à un plat que tu adores, sans douleur"
      },
      {
        value: "all",
        label: "✨ Tout cela. Je veux la paix avec mon corps ET avec la nourriture."
      }
    ]
  },

  // Step 7
  {
    name: "testimonials",
    title: "<span class='text-red-500 font-semibold'>🍽️ Ton Profil Gourmand :</span><span class='text-red-500 italic font-serif'> La Sensible Épicurienne</span>",
    description: "<span class='text-primary'>Faites glisser ➤ pour voir ce qu'elles disent.</span>",
    isTestimonialStep: true,
    buttonText: "🔍 DÉCOUVRIR MON PROFIL"
  }
];