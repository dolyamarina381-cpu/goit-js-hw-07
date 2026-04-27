const images = [
  {
    url: "./images/2bab8cd41bcc5a2255da522ea2a79402020a7d5d.jpg",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "./images/390fd68d955549ff429e815e5e2bade820721376.jpg",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "./images/48be88f71998c160dc2be34a63b3f2183392ff8b.jpg",
    alt: "Group of Horses Running",
  },
  {
    url: "./images/5dde46220907ed8fd691000bbe73fee51101d8ee.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "./images/7391477de6356a31941e3cc31c991e67894bb945.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "./images/c9a704d1391760494c3ad88cab833c525eb33d6c.jpg",
    alt: "Lighthouse Coast Sea",
  },
];

const gallery = document.querySelector('.gallery');

const markup = images
  .map(({ url, alt }) => `
    <li class="gallery-item">
      <img class="gallery-image" src="${url}" alt="${alt}">
    </li>
  `)
  .join('');

gallery.insertAdjacentHTML('beforeend', markup);