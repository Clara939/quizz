export class Question {
    enonce;
    reponses;
    reponseCorrecte;

    constructor(enonce, reponses = [], reponseCorrecte) {
        this.enonce = enonce;
        this.reponses = reponses;
        this.reponseCorrecte = reponseCorrecte;
    }

    afficher(){
        // création de la div question et du h2 de l'intituler
        const question = document.createElement('div');
        const intitule = document.createElement('h2');
        intitule.textContent = this.enonce;
        question.appendChild(intitule);

        // creation des radio boutton
        this.reponses.forEach((reponse, index) =>{
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'reponse';
            input.value = index;

            //     création label
            const label = document.createElement('label');
            label.textContent = reponse;
            label.appendChild(input);
            question.appendChild(label);
        });
        return question;
    }
}
