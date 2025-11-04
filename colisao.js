function Colisor() {
   this.sprites = [];
   this.aoColidir = null;
   this.spritesExcluir = [];
}

Colisor.prototype = {
   novoSprite: function(sprite) {
      if (!sprite) return; 
      this.sprites.push(sprite);
   },

   processar: function() {
      var jaTestados = {};

      for (var i = 0; i < this.sprites.length; i++) {
         var s1 = this.sprites[i];
         if (!s1) continue; 

         for (var j = i + 1; j < this.sprites.length; j++) { 
            var s2 = this.sprites[j];
            if (!s2) continue;

            // Ambos precisam ter retangulosColisao
            if (typeof s1.retangulosColisao !== "function" ||
                typeof s2.retangulosColisao !== "function") {
               continue;
            }

            
            var id1 = this.stringUnica(s1);
            var id2 = this.stringUnica(s2);
            if (!jaTestados[id1]) jaTestados[id1] = [];
            if (!jaTestados[id2]) jaTestados[id2] = [];

            
            if (
               jaTestados[id1].indexOf(id2) === -1 &&
               jaTestados[id2].indexOf(id1) === -1
            ) {
               this.testarColisao(s1, s2);
               jaTestados[id1].push(id2);
               jaTestados[id2].push(id1);
            }
         }
      }

      this.processarExclusoes();
   },

   testarColisao: function(sprite1, sprite2) {
      if (!sprite1 || !sprite2) return;
      if (typeof sprite1.retangulosColisao !== "function" ||
          typeof sprite2.retangulosColisao !== "function") return;

      var rets1 = sprite1.retangulosColisao();
      var rets2 = sprite2.retangulosColisao();

      if (!rets1 || !rets2) return;

      colisoes:
      for (var i = 0; i < rets1.length; i++) {
         for (var j = 0; j < rets2.length; j++) {
            if (this.retangulosColidem(rets1[i], rets2[j])) {
               try {
                  if (typeof sprite1.colidiuCom === "function")
                     sprite1.colidiuCom(sprite2);
                  if (typeof sprite2.colidiuCom === "function")
                     sprite2.colidiuCom(sprite1);
               } catch (e) {
                  console.error("Erro em colidiuCom:", e, sprite1, sprite2);
               }

               if (this.aoColidir) {
                  try {
                     this.aoColidir(sprite1, sprite2);
                  } catch (e) {
                     console.error("Erro em aoColidir:", e);
                  }
               }

               break colisoes;
            }
         }
      }
   },

   retangulosColidem: function(ret1, ret2) {
      return (
         ret1.x < ret2.x + ret2.largura &&
         ret1.x + ret1.largura > ret2.x &&
         ret1.y < ret2.y + ret2.altura &&
         ret1.y + ret1.altura > ret2.y
      );
   },

   stringUnica: function(sprite) {
      if (!sprite || typeof sprite.retangulosColisao !== "function") return "";
      var retangulos = sprite.retangulosColisao() || [];
      var str = "";

      for (var i = 0; i < retangulos.length; i++) {
         var r = retangulos[i];
         str += `x:${r.x},y:${r.y},l:${r.largura},a:${r.altura}\n`;
      }

      return str;
   },

   excluirSprite: function(sprite) {
      if (!sprite) return;
      this.spritesExcluir.push(sprite);
   },

   processarExclusoes: function() {
      var novoArray = [];
      for (var i = 0; i < this.sprites.length; i++) {
         if (this.spritesExcluir.indexOf(this.sprites[i]) === -1)
            novoArray.push(this.sprites[i]);
      }
      this.spritesExcluir = [];
      this.sprites = novoArray;
   },
};