class Quarto{
    constructor(numero, capacidade){
        this.numero = numero;
        this.capacidade = capacidade;
        this.ocupado = false;
    }
}

class Hotel{

    constructor(){
        this.quartos = [];
    }

    adicionarQuarto(quarto){
        this.quartos.push(quarto);
    }

    reservar(numero){
        for(let i=0; i < this.quartos.length; i++){
            if(numero === this.quartos[i].numero){
                if(this.quartos[i].ocupado === false){
                    this.quartos[i].ocupado = true;
                    console.log("Reservou com sucesso!");
                    break;
                } else{
                  console.log("Quarto ocupado!");
                  break;
                }
              }
            }
        }

    liberar(numero){
        for(let i = 0; i < this.quartos.length; i++){
            if(numero === this.quartos[i].numero){
               if(this.quartos[i].ocupado === true){
                  this.quartos[i].ocupado = false;
               } 
            }
        }
    }

    quartosDisponiveis(){
        const quartoDisp =[];
        for(let i = 0; i < this.quartos.length; i++){
            if(this.quartos[i].ocupado === false){
               quartoDisp.push(this.quartos[i].numero); 
            }
        }
        return quartoDisp;
    }
}

const hotel = new Hotel();

hotel.adicionarQuarto(new Quarto(101, 2));
hotel.adicionarQuarto(new Quarto(102, 4));
hotel.adicionarQuarto(new Quarto(103, 2));

hotel.reservar(101);
hotel.reservar(101);

console.log(hotel.quartosDisponiveis());

hotel.liberar(101);

console.log(hotel.quartosDisponiveis());


