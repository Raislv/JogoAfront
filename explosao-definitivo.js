var SOM_EXPLOSAO = new Audio();
SOM_EXPLOSAO.src = 'snd/explosaoJogo.wav';
SOM_EXPLOSAO.volume = 0.5;
SOM_EXPLOSAO.load();

function Explosao(context, imagem, animacao, x, y, escala = 1) {
    this.context = context;
    this.imagem = imagem;
    this.animacao = animacao;
    this.spritesheet = new Spritesheet(context, imagem, 1, 5);
    this.spritesheet.intervalo = 72;
    this.x = x;
    this.y = y;
    this.escala = escala;
    var explosao = this;
    this.spritesheet.fimDoCiclo = function() {
        if (explosao.animacao && typeof explosao.animacao.excluirSprite === "function") {
            explosao.animacao.excluirSprite(explosao);
        }

        if (typeof explosao.fimDaExplosao === "function") {
            explosao.fimDaExplosao();
        }
    };
    SOM_EXPLOSAO.currentTime = 0.0;
    SOM_EXPLOSAO.play();
}
Explosao.prototype = {
    atualizar: function() {
        
    },
    desenhar: function() {
        const ctx = this.context;
        const larguraQuadro = this.imagem.width / this.spritesheet.numColunas;
        const alturaQuadro = this.imagem.height / this.spritesheet.numLinhas;

        ctx.drawImage(
            this.imagem,
            this.spritesheet.coluna * larguraQuadro, 
            this.spritesheet.linha * alturaQuadro,   
            larguraQuadro,                           
            alturaQuadro,                            
            this.x - (larguraQuadro * this.escala) / 2, 
            this.y - (alturaQuadro * this.escala) / 2,  
            larguraQuadro * this.escala,             
            alturaQuadro * this.escala
        );

        this.spritesheet.proximoQuadro();
    }
}