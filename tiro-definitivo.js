var SOM_TIRO = new Audio();
SOM_TIRO.src = 'snd/tiroNave.wav';
SOM_TIRO.volume = 0.4;
SOM_TIRO.load();

function Tiro(context, nave, animacao, colisor, imagemTiro, vx, vy) {
    this.context = context;
    this.nave = nave;
    this.animacao = animacao;
    this.colisor = colisor;
    this.imagem = imagemTiro;
    this.escala = 0.3;
    this.largura = imagemTiro ? imagemTiro.width * this.escala : 3;
    this.altura = imagemTiro ? imagemTiro.height * this.escala : 10;
    let larguraNave = nave.spritesheet.imagem.width / nave.spritesheet.numColunas;
    let alturaNave = nave.spritesheet.imagem.height / nave.spritesheet.numLinhas;
    this.x = nave.x + (larguraNave / 2) - (this.largura / 2);
    this.y = nave.y - this.altura;
    console.log("Tiro em:", this.x, this.y, "Largura:", this.largura, "Altura:", this.altura);
    this.velocidade = 10;
    this.vx = vx || 0;
    this.vy = vy || -10;
    this.direcao = -1; 
    SOM_TIRO.currentTime = 0.0;
    SOM_TIRO.play();
}
Tiro.prototype = {
    atualizar : function() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.y < -this.altura || this.x < -this.largura || this.x > this.context.canvas.width) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },
    desenhar : function() {
        var ctx = this.context;
        if (this.imagem) {
            ctx.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
        } else {
            ctx.save();
            ctx.fillStyle = this.cor;
            ctx.fillRect(this.x, this.y, this.largura, this.altura);
            ctx.restore();
            this.cor = 'yellow';
        }
    },

    retangulosColisao: function() {
        return [ {x: this.x, y: this.y, largura: this.largura, altura: this.altura} ];
    },

    colidiuCom: function(outro) {
        
    }
}