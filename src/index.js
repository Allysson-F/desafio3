class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar (){
        let ataque
        switch (this.tipo) {
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'mago':
                ataque = 'magia';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'ataque desconhecido';
        }
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

const heroi1 = new Heroi('Aragorn', 87, 'guerreiro');
heroi1.atacar();
const heroi2 = new Heroi('Gandalf', 2019, 'mago');
heroi2.atacar();
const heroi3 = new Heroi('Bruce Lee', 32, 'monge');
heroi3.atacar();
const heroi4 = new Heroi('Naruto', 17, 'ninja');
heroi4.atacar();
