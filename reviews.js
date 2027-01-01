/*
  READER REVIEWS — add a real buyer review by copying this example
  into the REVIEWS list below (with the buyer's permission):
  { name: 'Buyer Name', place: 'District', book: 'Tender Gurukilli', rating: 5, text: 'Review text here.' }
  Reviews appear automatically on the Home page and the Products page.
*/
const REVIEWS = [
  // Real buyer reviews will be added here.
];

function stars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

function reviewCard(review) {
  return '<article class="review-card"><div class="stars">' + stars(review.rating) + '</div>'
    + '<p>“' + review.text + '”</p>'
    + '<div class="reviewer"><span class="avatar">' + review.name.charAt(0) + '</span>'
    + '<span><b>' + review.name + '</b><span>' + review.place + ' · ' + review.book + '</span><br>'
    + '<span class="verified">✓ Verified buyer</span></span></div></article>';
}

function reviewInvite(book) {
  return '<article class="review-card"><div class="stars">☆☆☆☆☆</div>'
    + '<p>Bought <strong>' + book + '</strong>? Your review will appear here and help other readers choose with confidence.</p>'
    + '<div class="reviewer"><span class="avatar">★</span>'
    + '<span><b>Your review here</b><span>Share it on WhatsApp after reading</span></span></div></article>';
}

document.querySelectorAll('[data-reviews-grid]').forEach(function (grid) {
  grid.innerHTML = REVIEWS.length
    ? REVIEWS.map(reviewCard).join('')
    : reviewInvite('Tender Gurukilli') + reviewInvite('Solar Gurukilli')
      + '<article class="review-card"><div class="stars">★★★★★</div>'
      + '<p>Already reading a Gurukilli e-book? Send your name, district and a few lines about the book — we will publish your review here.</p>'
      + '<p><a class="btn block" href="https://wa.me/917875309442?text=I%20want%20to%20share%20my%20review%20of%20the%20Gurukilli%20e-book" target="_blank" rel="noopener">Send My Review on WhatsApp</a></p></article>';
});
