function Nave(context, teclado, imagem, animacao, colisor, imgExplosao) {
    this.context = context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.animacao = animacao;
    this.colisor = colisor;
    this.imgExplosao = imgExplosao;
    this.x = 0;
    this.y = 0;
    this.velocidade = 200;
    this.spritesheet = new Spritesheet(context, imagem, 3, 2);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 100;
    this.acabaramVidas = null;
    this.vidasExtras = 3;
}
Nave.prototype = {
    atualizar : function() {
        var incremento = this.velocidade * (this.animacao.decorrido / 1000);

        if (this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0)
            this.x -= incremento;

        if (this.teclado.pressionada(SETA_DIREITA) && this.x < this.context.canvas.width - 36)
            this.x += incremento;

        if (this.teclado.pressionada(SETA_ACIMA) && this.y > 0)
            this.y -= incremento;

        if (this.teclado.pressionada(SETA_ABAIXO) && this.y < this.context.canvas.height - 48)
            this.y += incremento;
    },

    desenhar : function() {
        this.spritesheet.proximoQuadro();

       if (this.teclado.pressionada(SETA_ESQUERDA))
        this.spritesheet.linha = 1;
       else if (this.teclado.pressionada(SETA_DIREITA))
        this.spritesheet.linha = 2;  
       else
        this.spritesheet.linha = 0;

       const escala = 9;

       this.spritesheet.desenhar(this.x, this.y, escala);
    },

    atirar: function() {
        let vx = 0, vy = -10;

        if (this.teclado.pressionada(SETA_ESQUERDA) && !this.teclado.pressionada(SETA_ACIMA) && !this.teclado.pressionada(SETA_ABAIXO)) {
            vx = -10;
            vy = 0;
        }
        if (this.teclado.pressionada(SETA_DIREITA) && !this.teclado.pressionada(SETA_ACIMA) && !this.teclado.pressionada(SETA_ABAIXO)) {
            vx = 10;
            vy = 0;
        }

        if (this.teclado.pressionada(SETA_ESQUERDA)) vx = -5;
        if (this.teclado.pressionada(SETA_DIREITA)) vx = 5;
        if (this.teclado.pressionada(SETA_ACIMA)) vy = -10;
        if (this.teclado.pressionada(SETA_ABAIXO)) vy = 5;

        if (this.teclado.pressionada(SETA_ESQUERDA) && this.teclado.pressionada(SETA_ACIMA)) { vx = -5; vy = -10; }
        if (this.teclado.pressionada(SETA_DIREITA) && this.teclado.pressionada(SETA_ACIMA)) { vx = 5; vy = -10; }
        if (this.teclado.pressionada(SETA_ESQUERDA) && this.teclado.pressionada(SETA_ABAIXO)) { vx = -5; vy = 10; }
        if (this.teclado.pressionada(SETA_DIREITA) && this.teclado.pressionada(SETA_ABAIXO)) { vx = 5; vy = 10; }

        var t = new Tiro(this.context, this, this.colisor, this.animacao, imagens.tiro, vx, vy);
        this.animacao.novoSprite(t);
        this.colisor.novoSprite(t);
    },

    retangulosColisao: function() {
        var rets = [
            {x: this.x+2, y: this.y+23, largura: 11, altura: 18},
            {x: this.x+13, y: this.y+3, largura: 17, altura: 40},
            {x: this.x+30, y: this.y+23, largura: 11, altura: 18}
        ];

        // Desenhando os retângulos para visualização
        var ctx = this.context;

        /*for (var i in rets) {
            ctx.save();
            ctx.strokeStyle = 'yellow'
            ctx.strokeRect(rets[i].x, rets[i].y, rets[i].largura, rets[i].altura);
            ctx.restore();
        }*/

        return rets;
    },

    colidiuCom: function(outro) {
        if (outro instanceof  Ovni) {

            this.animacao.excluirSprite(this);
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(this);
            this.colisor. excluirSprite(outro);

            var exp1 = new Explosao(this.context, this.imgExplosao, this.animacao, this.x, this.y, 1.2);
            var exp2 = new Explosao(this.context, this.imgExplosao, this.animacao, outro.x, outro.y, 1.2);

            this.animacao.novoSprite(exp1);
            this.animacao.novoSprite(exp2);

            var nave = this;
            exp1.fimDaExplosao = function() {
                nave.vidasExtras--;

                if (nave.vidasExtras < 0) {
                    if (nave.acabaramVidas) nave.acabaramVidas();
                }
                else {
                    nave.colisor.novoSprite(nave);
                    nave.animacao.novoSprite(nave);

                    nave.posicionar();
                }
            }
        }
    },

    posicionar: function() {
        var canvas = this.context.canvas;
        this.x = canvas.width / 2 - 18;
        this.y = canvas.height - 48;
    }
    
}
