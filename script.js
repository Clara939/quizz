import {Question} from "./question.js";
import {Quiz} from "./quiz.js";
//
let quiz = new Quiz()
let q1 = new Question("ca va ?", ['oui', 'non', 'je ne sais pas'], 2)
let q2 = new Question("Pain au chocolat ou chocolatine ?", ['Pain au chocolat', 'chocolatine', 'je ne sais pas'], 0)
let q3 = new Question("Camembert ou maroilles ?", ["Camembert (civilisé)", "Maroilles (arme chimique)", "Les deux !"], 0)
let q4 = new Question("Riche ou pauvre ?", ["Riche (pastis + cacahuètes)", "Pauvre (bière + chips)", "Chic (vin + saucisson)"], 2)
let q5 = new Question("La mer ou la montagne ?", ["Mer (bronzage)", "Montagne (fondue)", "Camping (souffrance)"], 0)
let q6 = new Question("Café ou thé ?", ["Café ", "Thé ", "Chicorée (papi)"], 1)
let q7 = new Question("Foot ou Rugby ?", ["Foot (PSG)", "Rugby (Toulouse)", "Vélo (Tour de France)"], 1)
let q8 = new Question("Crêpes ou gaufres ?", ["Crêpes (Bretagne)", "Gaufres (Belgique infiltrée)", "Rien (régime)"], 0)
let q9 = new Question("Fromage râpé : quel est LE vrai débat ?", ["Emmental (classique)", "Comté (gourmet)", "Parmesan (étranger !)"], 0)
let q10 = new Question("Le VRAI jambon-beurre, c'est :", ["Baguette molle (confort)", "Baguette croustillante (tradition)", "Pain de mie (hérésie !)"], 1)

quiz.addQuestion(q1)
quiz.addQuestion(q2)
quiz.addQuestion(q3)
quiz.addQuestion(q4)
quiz.addQuestion(q5)
quiz.addQuestion(q6)
quiz.addQuestion(q7)
quiz.addQuestion(q8)
quiz.addQuestion(q9)
quiz.addQuestion(q10)
quiz.displayQuestion(q1)

document.getElementById('submit').addEventListener('click', function () {
    quiz.collectAnswer()
})