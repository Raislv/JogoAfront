function Boss(context, imagem, animacao, colisor, imagemExplosao) {
    this.context = context;
    this.imagem = imagem;
    this.animacao = animacao;
    this.colisor = colisor;
    this.imagemExplosao = imagemExplosao;

    this.x = 150;
    this.y = -200;
    this.velocidade = 100;
    this.largura = 290;
    this.altura = 250;
    this.hp = 2000;
    this.hpMax = 2000;
    this.direcao = 1;
    this.intervaloTiro = 1500;
    this.ultimoTiro = 0;
}

Boss.prototype = {
    atualizar: function() {
        this.x += this.direcao * this.velocidade * this.animacao.decorrido / 1000;
        if (this.x < 0 || this.x + this.largura > this.context.canvas.width)
            this.direcao *= -1;

        if (this.y < 50)
            this.y += 50 * this.animacao.decorrido / 1000;

        var agora = new Date().getTime();
        if (agora - this.ultimoTiro > this.intervaloTiro) {
            this.atirar();
            this.ultimoTiro = agora;
        }
    },

    desenhar: function() {
        var ctx = this.context;
        ctx.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);

        // barra de vida do boss
        var barraLargura = 300;
        var barraAltura = 20;
        var barraX = (ctx.canvas.width - barraLargura) / 2;
        var barraY = 20;

        ctx.fillStyle = "black";
        ctx.fillRect(barraX - 2, barraY - 2, barraLargura + 4, barraAltura + 4);
        var porcentagem = this.hp / this.hpMax;
        ctx.fillStyle = porcentagem > 0.5 ? "green" : porcentagem > 0.2 ? "yellow" : "red";
        ctx.fillRect(barraX, barraY, barraLargura * porcentagem, barraAltura);
    },

    atirar: function() {
        var tiroImg = new Image();
        tiroImg.src = 'img/radianceTiro.png';
        var tiro = new TiroBoss(this.context, this, this.animacao, this.colisor, tiroImg);
        this.animacao.novoSprite(tiro);
        this.colisor.novoSprite(tiro);
    },

    colidiuCom: function(outro) {
        if (outro instanceof Tiro && outro.direcao === -1) { // só dano dos tiros
        this.hp -= 10;
        console.log("Boss tomou dano HP:", this.hp);

        this.animacao.excluirSprite(outro);
        this.colisor.excluirSprite(outro);

        if (this.hp <= 0) {
            console.log("Boss derrotado");
            var explosao = new Explosao(this.context, this.imagemExplosao, this.x, this.y);
            this.animacao.novoSprite(explosao);
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);

            musicaBoss.pause();
            musicaBoss.currentTime = 0;
            musicaAcao.play();
            bossAtivo = false;
            bossDerrotado = true;
            criacaoInimigos();
        }
    }
    },

    retangulosColisao: function() {
        var rets = [
            {x: this.x+115, y: this.y+23, largura: 65, altura: 218},
            {x: this.x+13, y: this.y+90, largura: 270, altura: 60}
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
    }
};