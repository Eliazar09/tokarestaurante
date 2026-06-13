/*  燈火 — Tōka · Cardápio  */
'use strict';

var menuData = [
  /* ─── ENTRADAS ─── */
  {
    id: 1, cat: 'entradas',
    nameJP: '枝豆', namePT: 'Edamame Premium',
    desc: 'Soja verde colhida ao amanhecer, cozida ao vapor com flor de sal marinho e manteiga de ervas frescas.',
    price: 'R$ 32', img: 'imagem/pexels-horizon-content-2100060-3763816.jpg', tag: 'Orgânico'
  },
  {
    id: 2, cat: 'entradas',
    nameJP: '味噌汁', namePT: 'Miso Shiru Imperial',
    desc: 'Caldo de miso envelhecido três anos com dashi de bonito defumado e tofu de seda artesanal.',
    price: 'R$ 38', img: 'imagem/pexels-eva-bronzini-5759903.jpg'
  },
  {
    id: 3, cat: 'entradas',
    nameJP: '蟹サラダ', namePT: 'Salada de Caranguejo Real',
    desc: 'Caranguejo real do Alasca com maionese de yuzu, pepino japonês, ovas de tobiko e folhas de shiso.',
    price: 'R$ 88', img: 'imagem/pexels-minan1398-941193.jpg', tag: 'Especial'
  },

  /* ─── SUSHIS ─── */
  {
    id: 4, cat: 'sushis',
    nameJP: '特選握り', namePT: 'Nigiri Omakase',
    desc: 'Seleção do chef com peixes nobres e arroz marinado em vinagre artesanal de cinco anos.',
    price: 'R$ 145', img: 'imagem/pexels-minan1398-941193.jpg', tag: 'Premium'
  },
  {
    id: 5, cat: 'sushis',
    nameJP: '真露巻き', namePT: 'Shinro Artisanal',
    desc: 'Roll de salmão maçaricado com azeite de trufas brancas, ovas de Beluga e lâmina de ouro.',
    price: 'R$ 78', img: 'imagem/pexels-nadin-sh-78971847-35981914.jpg'
  },
  {
    id: 6, cat: 'sushis',
    nameJP: '鮪大トロ', namePT: 'Ōtoro Premium',
    desc: 'Barriga de atum bluefin selecionada à mão, temperatura ambiente perfeita, wasabi recém ralado.',
    price: 'R$ 195', img: 'imagem/pexels-horizon-content-2100060-3763816.jpg', tag: 'Chef'
  },
  {
    id: 7, cat: 'sushis',
    nameJP: '炙り鮭', namePT: 'Aburi Sake',
    desc: 'Salmão maçaricado com molho ponzu cítrico, cebolinha japonesa e pimenta sansho.',
    price: 'R$ 62', img: 'imagem/pexels-eva-bronzini-5759903.jpg'
  },

  /* ─── GRELHADOS ─── */
  {
    id: 8, cat: 'grelhados',
    nameJP: '和牛料理', namePT: 'Wagyu Ishiyaki',
    desc: 'Corte A5 grelhado sobre pedra vulcânica com flor de sal, wasabi recém ralado da raiz e molho tare.',
    price: 'R$ 280', img: 'imagem/pexels-eva-bronzini-5759903.jpg', tag: 'Chef'
  },
  {
    id: 9, cat: 'grelhados',
    nameJP: '鰻の蒲焼き', namePT: 'Unagi Kabayaki',
    desc: 'Enguia japonesa grelhada ao carvão vivo com molho tare de geração e arroz de bambu.',
    price: 'R$ 195', img: 'imagem/pexels-nadin-sh-78971847-35981914.jpg', tag: 'Especialidade'
  },
  {
    id: 10, cat: 'grelhados',
    nameJP: '帆立貝焼き', namePT: 'Hotate Yakimono',
    desc: 'Vieiras Hokkaido ao carvão com manteiga de miso branco, ervas frescas e caviar de ossetra.',
    price: 'R$ 165', img: 'imagem/pexels-minan1398-941193.jpg', tag: 'Premium'
  },

  /* ─── SOBREMESAS ─── */
  {
    id: 11, cat: 'sobremesas',
    nameJP: '抹茶菓子', namePT: 'Wagashi Matcha',
    desc: 'Doces artesanais de matcha cerimonial com recheio de azuki e folha de ouro 24k.',
    price: 'R$ 48', img: 'imagem/pexels-horizon-content-2100060-3763816.jpg', tag: 'Artesanal'
  },
  {
    id: 12, cat: 'sobremesas',
    nameJP: '黒蜜プリン', namePT: 'Kuromitsu Pudim',
    desc: 'Pudim de silken tofu com xarope de açúcar negro, mochi crocante e sorvete de gergelim preto.',
    price: 'R$ 42', img: 'imagem/pexels-eva-bronzini-5759903.jpg'
  },
  {
    id: 13, cat: 'sobremesas',
    nameJP: '桜アイス', namePT: 'Sakura Parfait',
    desc: 'Parfait de sakura com gelado de iogurte grego, calda de cereja japonesa e mochi de baunilha.',
    price: 'R$ 55', img: 'imagem/pexels-nadin-sh-78971847-35981914.jpg', tag: 'Sazonal'
  },

  /* ─── BEBIDAS ─── */
  {
    id: 14, cat: 'bebidas',
    nameJP: '日本酒', namePT: 'Sake Junmai Daiginjo',
    desc: 'Sake premium com arroz polido a 40%, notas florais de pêssego branco e final seco elegante.',
    price: 'R$ 95', img: 'imagem/pexels-minan1398-941193.jpg', tag: 'Importado'
  },
  {
    id: 15, cat: 'bebidas',
    nameJP: '煎茶', namePT: 'Sencha Cerimonial',
    desc: 'Chá verde premium de Uji, Kyoto, colhido na primeira florada de primavera. Servido à temperatura exata.',
    price: 'R$ 36', img: 'imagem/pexels-horizon-content-2100060-3763816.jpg', tag: 'Orgânico'
  },
  {
    id: 16, cat: 'bebidas',
    nameJP: '梅酒', namePT: 'Umeshu Artisanal',
    desc: 'Licor de ameixa japonesa produzido artesanalmente em Wakayama, servido com gelo esculpido à mão.',
    price: 'R$ 52', img: 'imagem/pexels-nadin-sh-78971847-35981914.jpg'
  }
];

function renderMenu(filter) {
  filter = filter || 'todos';

  var grid = document.querySelector('.menu-grid');
  if (!grid) return;
  grid.innerHTML = '';

  var items = filter === 'todos'
    ? menuData
    : menuData.filter(function (i) { return i.cat === filter; });

  items.forEach(function (item, idx) {
    var card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = (idx * 0.055) + 's';

    card.innerHTML =
      '<div class="menu-card-img-wrap">' +
        '<img src="' + item.img + '" alt="' + item.namePT + '" class="menu-image" loading="lazy">' +
      '</div>' +
      '<div class="menu-card-price">' + item.price + '</div>' +
      (item.tag ? '<div class="menu-badge-ribbon">' + item.tag + '</div>' : '') +
      '<div class="menu-card-overlay">' +
        '<span class="menu-name-jp">' + item.nameJP + '</span>' +
        '<span class="menu-name-pt">' + item.namePT + '</span>' +
        '<p class="menu-desc">' + item.desc + '</p>' +
      '</div>';

    grid.appendChild(card);
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('card-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04 });

  grid.querySelectorAll('.menu-card').forEach(function (c) { io.observe(c); });
}

document.addEventListener('DOMContentLoaded', function () {
  renderMenu('todos');

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderMenu(btn.dataset.category);
    });
  });
});
