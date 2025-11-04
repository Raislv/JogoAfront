function Ovni(context, imagem, animacao, colisor, imgExplosao) {
    this.context = context;
    this.imagem = imagem;
    this.animacao = animacao;
    this.colisor = colisor;
    this.imgExplosao = imgExplosao;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
}
Ovni.prototype = {
    atualizar: function() {
        this.y += this.velocidade;

        if (this.y > this.context.canvas.height) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },
    desenhar: function() {
        var ctx = this.context;
        var img = this.imagem;

        var escala = 0.4;

        ctx.drawImage(img, this.x, this.y, img.width * escala, img.height * escala);
    },

    retangulosColisao: function() {
        var rets = [
            //{x: this.x+20, y: this.y+1, largura: 25, altura: 10},
            {x: this.x+2, y: this.y+19, largura: 43, altura: 45},
            //{x: this.x+20, y: this.y+23, largura: 25, altura: 7}
        ];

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
        if (outro instanceof Tiro) {
            var escalaOvni = 0.4;
            var centroX = this.x + (this.imagem.width * escalaOvni) / 2;
            var centroY = this.y + (this.imagem.height * escalaOvni) / 2;

            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            var explosao = new Explosao(this.context, this.imgExplosao, this.animacao, centroX, centroY, 1.2);
            this.animacao.novoSprite(explosao);
        }
    }
}

