/*
  PRODUCT CATALOG — add a future e-book by copying one object below,
  changing its details, and pasting it into the PRODUCTS list.
  It will automatically appear on the Home page and the Products page.
  Do not change an existing paymentLink unless a new link is provided.
*/
const PRODUCTS = [
  {
    id: 'tender-gurukilli',
    title: 'Tender Gurukilli',
    subtitle: 'टेंडर गुरुकिल्ली',
    series: 'Gurukilli E-Book Series',
    badge: 'Bestseller',
    icon: '📑',
    coverClass: '',
    description: 'A practical Marathi guide to government tenders — GeM, Mahatenders, PWD and MSEDCL — from registration to submitting your bid with confidence.',
    features: [
      'GeM, Mahatenders, PWD and MSEDCL tender process',
      'Registration, DSC and document checklist',
      'BOQ, EMD and bid submission explained simply',
      '13-page PDF · Payment zala ki PDF lagech open hoil'
    ],
    price: 69,
    oldPrice: 99,
    paymentLink: 'https://rzp.io/rzp/nKr1GCO',
    cta: 'Buy Now',
    note: 'Secure payment via Razorpay · Payment zala ki PDF lagech open hoil'
  },
  {
    id: 'solar-gurukilli',
    title: 'Solar Gurukilli',
    subtitle: 'सोलर गुरुकिल्ली',
    series: 'Gurukilli E-Book Series',
    badge: 'New E-Book',
    icon: '☀️',
    coverClass: 'solar',
    description: 'The second e-book in the Gurukilli series, covering the solar business in simple, practical language for beginners and contractors.',
    features: [
      'Solar business basics explained simply',
      'Practical guidance for beginners',
      'From the author of Tender Gurukilli',
      'PDF e-book, easy to read on mobile'
    ],
    price: 69,
    oldPrice: null,
    paymentLink: 'https://rzp.io/rzp/58diE4L',
    cta: 'Buy Now',
    note: 'Secure payment via Razorpay · Payment zala ki PDF lagech open hoil'
  }
];

function productCard(product) {
  const features = product.features.map(function (item) { return '<li>' + item + '</li>'; }).join('');
  const oldPrice = product.oldPrice ? '<span class="old-price">₹' + product.oldPrice + '</span>' : '';
  return '<article class="product-card" id="' + product.id + '">'
    + '<div class="cover ' + product.coverClass + '"><div class="icon">' + product.icon + '</div>'
    + '<div class="series">' + product.series + '</div>'
    + '<h3>' + product.title + '<br><span style="font-size:1rem;font-weight:600;opacity:.9">' + product.subtitle + '</span></h3></div>'
    + '<div class="card-body"><span class="badge">' + product.badge + '</span>'
    + '<p>' + product.description + '</p>'
    + '<ul class="features">' + features + '</ul>'
    + '<div class="price-row"><span class="price">₹' + product.price + '</span>' + oldPrice + '<span class="per">one-time</span></div>'
    + '<a class="btn block" href="' + product.paymentLink + '">' + product.cta + ' – ₹' + product.price + '</a>'
    + '<p class="note">' + product.note + '</p></div></article>';
}

document.querySelectorAll('[data-products-grid]').forEach(function (grid) {
  grid.innerHTML = PRODUCTS.map(productCard).join('');
});
