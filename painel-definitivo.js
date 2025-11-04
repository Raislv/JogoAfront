function Painel(context, nave, imagemVida) {
    this.context = context;
    this.nave = nave;
    this.imagemVida = imagemVida;
}
Painel.prototype = {
    atualizar: function() {

    },
    desenhar: function() {
        var ctx = this.context;

        var x = 7;
        var y = 9;
        var largura = 19;
        var altura = 23;

        for (var i = 0; i <= this.nave.vidasExtras; i++) {
            ctx.drawImage(this.imagemVida, x, y, largura, altura);
            x += largura + 4;
        }

        var ctx = this.context;

        ctx.save();
        ctx.fillStyle = 'white';
        ctx.font = '18px sans-serif';
        ctx.fillText(this.pontuacao, 100, 27);
        ctx.restore();
    }
}