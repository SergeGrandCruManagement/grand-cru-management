// Stelt een e-mail op in het mailprogramma van de bezoeker; de site slaat zelf niets op.
document.getElementById('contactformulier').addEventListener('submit', function (e) {
  e.preventDefault();
  var v = function (id) { return document.getElementById(id).value.trim(); };
  var tekst = [v('bericht'), '', v('naam'), v('email'), v('gsm')].join('\r\n').trim();
  location.href = 'mailto:info@grandcrumanagement.be?subject=' +
    encodeURIComponent('Bericht via de website - ' + v('naam')) +
    '&body=' + encodeURIComponent(tekst.replace(/\r?\n/g, '\r\n'));
  document.getElementById('status').textContent =
    'Uw mailprogramma opent met het bericht klaar om te versturen. Gebeurt er niets? Mail dan naar info@grandcrumanagement.be.';
});

// Google Maps laadt pas na een klik, zodat er zonder toestemming geen gegevens naar Google gaan.
document.querySelector('#kaart button').addEventListener('click', function () {
  var k = document.createElement('iframe');
  k.title = 'Kaart: Napelsstraat 130, 2000 Antwerpen';
  k.src = 'https://www.google.com/maps?q=Napelsstraat+130,+2000+Antwerpen&output=embed';
  document.getElementById('kaart').replaceChildren(k);
});
