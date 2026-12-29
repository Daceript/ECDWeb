// Mock data for the video archive (replace with a real API/JSON later)
window.VIDEOS = [
  {
    "id": 1,
    "title": "Viviendo por el Espíritu",
    "series": "Arraigados",
    "date": "20 de octubre, 2024",
    "speaker": "Elias Thorne",
    "url": "#"
  },
  {
    "id": 2,
    "title": "La Cruz",
    "series": null,
    "date": "13 de octubre, 2024",
    "speaker": "Marta Rivera",
    "url": "#"
  },
  {
    "id": 3,
    "title": "Caminando en Fe",
    "series": "Fe en Acción",
    "date": "6 de octubre, 2024",
    "speaker": "Daniel Cruz",
    "url": "#"
  },
  {
    "id": 4,
    "title": "Una Oración Sencilla",
    "series": null,
    "date": "20 de octubre, 2024",
    "speaker": "Elias Thorne",
    "url": "#"
  },
  {
    "id": 5,
    "title": "El Poder de la Gracia",
    "series": "Arraigados",
    "date": "13 de septiembre, 2024",
    "speaker": "Marta Rivera",
    "url": "#"
  },
  {
    "id": 6,
    "title": "Raíces Profundas",
    "series": null,
    "date": "6 de septiembre, 2024",
    "speaker": "Daniel Cruz",
    "url": "#"
  },
  {
    "id": 7,
    "title": "Esperanza Viva",
    "series": "Fe en Acción",
    "date": "20 de septiembre, 2024",
    "speaker": "Elias Thorne",
    "url": "#"
  },
  {
    "id": 8,
    "title": "Servir con Alegría",
    "series": null,
    "date": "13 de septiembre, 2024",
    "speaker": "Marta Rivera",
    "url": "#"
  },
  {
    "id": 9,
    "title": "La Voz del Pastor",
    "series": "Arraigados",
    "date": "6 de agosto, 2024",
    "speaker": "Daniel Cruz",
    "url": "#"
  },
  {
    "id": 10,
    "title": "Un Corazón Nuevo",
    "series": null,
    "date": "20 de agosto, 2024",
    "speaker": "Elias Thorne",
    "url": "#"
  },
  {
    "id": 11,
    "title": "Firmes en la Palabra",
    "series": "Fe en Acción",
    "date": "13 de agosto, 2024",
    "speaker": "Marta Rivera",
    "url": "#"
  },
  {
    "id": 12,
    "title": "Gratitud en Todo",
    "series": null,
    "date": "6 de agosto, 2024",
    "speaker": "Daniel Cruz",
    "url": "#"
  }
];

(function () {
  var PAGE_SIZE = 6;
  var grid = document.querySelector('.video-grid');
  var more = document.querySelector('.load-more');
  var search = document.querySelector('.search_multimedia input');
  var shown = PAGE_SIZE;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function matches(v, q) {
    return !q || [v.title, v.series, v.speaker, v.date].join(' ').toLowerCase().indexOf(q) !== -1;
  }

  function card(v) {
    return '<article class="video-card">' +
      '<a href="' + esc(v.url) + '" class="video-link">' +
      '<div class="video-thumb" role="img" aria-label="Miniatura: ' + esc(v.title) + '"></div>' +
      '<div class="video-meta">' +
      (v.series ? '<p class="video-series">Serie: ' + esc(v.series) + '</p>' : '') +
      '<p class="video-title">' + esc(v.title) + '</p>' +
      '<p class="video-date">' + esc(v.date) + ' • ' + esc(v.speaker) + '</p>' +
      '</div></a></article>';
  }

  function render() {
    var q = search.value.trim().toLowerCase();
    var list = window.VIDEOS.filter(function (v) { return matches(v, q); });
    grid.innerHTML = list.slice(0, shown).map(card).join('') ||
      '<p class="video-empty">No se encontraron videos.</p>';
    more.hidden = shown >= list.length;
  }

  search.addEventListener('input', function () { shown = PAGE_SIZE; render(); });
  more.addEventListener('click', function () { shown += PAGE_SIZE; render(); });
  render();
})();
