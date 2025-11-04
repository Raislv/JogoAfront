function TiroBoss(context, boss, animacao, colisor, imagem) {
    this.context = context;
    this.boss = boss;
    this.animacao = animacao;
    this.colisor = colisor;
    this.imagem = imagem;
    this.largura = 70;
    this.altura = 80;
    this.x = boss.x + boss.largura / 2 - this.largura / 2;
    this.y = boss.y + boss.altura;
    this.velocidade = 300;
}

TiroBoss.prototype = {
    atualizar: function() {
        var incremento = this.velocidade * (this.animacao.decorrido / 1000);
        this.y += incremento;

        if (this.y > this.context.canvas.height) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },

    desenhar: function() {
        this.context.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
    },

    retangulosColisao: function() {
        return [
            { x: this.x, y: this.y, largura: this.largura, altura: this.altura }
        ];
    },

    colidiuCom: function(outro) {
        if (outro instanceof Nave) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);

            var centroX = outro.x + (outro.spritesheet.imagem.width / outro.spritesheet.numColunas) / 2;
            var centroY = outro.y + (outro.spritesheet.imagem.height / outro.spritesheet.numLinhas) / 2;

            var explosao = new Explosao(this.context, outro.imgExplosao, this.animacao, centroX, centroY, 1.2);
            this.animacao.novoSprite(explosao);

            outro.vidasExtras--;
            if (outro.vidasExtras < 0 && outro.acabaramVidas)
                outro.acabaramVidas();
        }
    } 
};