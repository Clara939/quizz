import {Question} from "./question.js";

export class Quiz {
    questions;
    score;
    index;

    constructor(question = [], score = 0, index = 0) {
        this.questions = question;
        this.score = score;
        this.index = index;
    }

    // afficher question
    displayQuestion(question){
        const quizDiv = document.getElementById('quiz');
        quizDiv.innerHTML = '';
        const questionElement = question.afficher();
        quizDiv.appendChild(questionElement);
    }
    //ajouter une question
    addQuestion(question) {
        this.questions.push(question);
    }
    //collecter une reponse
    collectAnswer() {
        const reponseChoisie = document.querySelector('input[name="reponse"]:checked');
        if (!reponseChoisie){
            alert('Choisis une réponse !');
            return;
        }
        const questionActuelle = this.questions[this.index];

        const indexChoisie = parseInt(reponseChoisie.value)
        if (indexChoisie === questionActuelle.reponseCorrecte){
            this.score++;
        }
        this.index++;
        if (this.index < this.questions.length){
            this.displayQuestion(this.questions[this.index]);
        }
        else {
            this.displayResult();
        }
    }
    // afficher resultat
    displayResult(){
        const quizDiv = document.getElementById('quiz');
        quizDiv.innerHTML = '';
        const resultat = document.createElement('h2');
        resultat.textContent = `Score final : ${this.score}/${this.index}`;
        quizDiv.appendChild(resultat);

    }
}