function Animacao(context) {
    this.context = context;
    this.sprites = [];
    this.ligado = false;
    this.processamentos = [];
    this.spritesExcluir = [];
    this.processamentosExcluir = [];
    this.ultimoCiclo = 0;
    this.decorrido = 0;
 }
 Animacao.prototype = {
    novoSprite: function(sprite) {
       this.sprites.push(sprite);
    },
    ligar: function() {
       this.ultimoCiclo = 0;
       this.ligado = true;
       this.proximoFrame();
    },
    desligar: function() {
       this.ligado = false;
    },
    proximoFrame: function() {
       // Posso continuar?
       if ( ! this.ligado ) return;

       var agora = new Date().getTime();
       if (this.ultimoCiclo == 0) this.ultimoCiclo = agora;
       this.decorrido = agora - this.ultimoCiclo;
 
       // A cada ciclo, limpamos a tela ou desenhamos um fundo
       this.limparTela();
 
       // Atualizamos o estado dos sprites
       for (var i in this.sprites)
          this.sprites[i].atualizar();
 
       // Desenhamos os sprites
       for (var i in this.sprites)
          this.sprites[i].desenhar();

       // Processamentos gerais
      for (var i = 0; i < this.processamentos.length; i++) {
         var proc = this.processamentos[i];
            if (proc && typeof proc.processar === "function") {
               proc.processar();
         }
      }

       // Processamento de exclusões
       this.processarExclusoes();

       this.ultimoCiclo = agora;
 
       // Chamamos o próximo ciclo
       var animacao = this;
       requestAnimationFrame(function() {
          animacao.proximoFrame();
       });

      if (mostrarMensagemVidaExtra) {
      var agora = new Date().getTime();
      var decorrido = agora - tempoMensagemVidaExtra;

      if (decorrido < 2000) { 
         context.save();
         context.font = '40px sans-serif';
         context.fillStyle = 'white';
         context.strokeStyle = 'black';
         context.lineWidth = 3;
         context.textAlign = 'center';

         var centroX = canvas.width / 2;
         var centroY = 300;

         context.strokeText('✨ Vida Extra! ✨', centroX, centroY);
         context.fillText('✨ Vida Extra! ✨', centroX, centroY);

         var imgVida = imagens.vidaextra; 
         var imgLargura = 50;
         var imgAltura = 60;
         context.drawImage(imgVida, centroX - imgLargura/2, centroY + 20, imgLargura, imgAltura);

         context.restore();
         } else {
            mostrarMensagemVidaExtra = false;
        }
      }

    },
    limparTela: function() {
       var ctx = this.context;
       ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    },
    novoProcessamento: function(processamento) {
      this.processamentos.push(processamento);
      processamento.animacao = this;
    },
    excluirSprite: function(sprite) {
      this.spritesExcluir.push(sprite);
    },
    excluirProcessamento: function(processamento) {
      this.processamentosExcluir.push(processamento);
    },
    processarExclusoes: function() {
      var novoSprites = [];
      var novoProcessamentos = [];

      for (var i in this.sprites) {
        if (this.spritesExcluir.indexOf(this.sprites[i]) == -1)
            novoSprites.push(this.sprites[i]);
      }

      for (var i in this.processamentos) {
        if (this.processamentosExcluir.indexOf(this.processamentos[i]) == -1)
            novoProcessamentos.push(this.processamentos[i]);
      }

      this.spritesExcluir = [];
      this.processamentosExcluir = [];

      this.sprites = novoSprites;
      this.processamentos = novoProcessamentos;
   }
 }