/* ==========================================================================
   HOME & AWAY — EXHIBITION GALLERY DATA CONFIGURATION
   Each exhibition under Home & Away carries its own curatorial title & works.
   ========================================================================== */

import findingNeverlandImg from '../assets/artworks/finding-neverland.jpg';
import paranoiasChildImg from '../assets/artworks/paranoias-child.jpg';
import stillInBeautyImg from '../assets/artworks/still-in-beauty-and-in-chaos.jpg';
import metalFaceIvImg from '../assets/artworks/metal-face-iv.jpg';
import starGirlImg from '../assets/artworks/star-girl.jpg';
import becomingImg from '../assets/artworks/becoming.jpg';
import heldImg from '../assets/artworks/held.jpg';
import goBigOrGoHomeImg from '../assets/artworks/go-big-or-go-home.jpg';
import weCarryPiecesImg from '../assets/artworks/we-carry-pieces-of-one-another.jpg';
import theRageOfBecomingImg from '../assets/artworks/the-rage-of-becoming.jpg';

export const ENQUIRY_EMAIL = 'thealienculture@gmail.com';

export const EXHIBITIONS = [
  {
    id: 'edge-of-becoming',
    umbrella: 'HOME & AWAY',
    editionLabel: 'INAUGURAL EXHIBITION • LAGOS, NOVEMBER 2026',
    title: 'EDGE OF BECOMING',
    enquiryEmail: ENQUIRY_EMAIL,
    subtitle:
      'SELECTED PAINTINGS EXPLORING MOVEMENT, MEMORY, AND TRANSFORMATION BETWEEN HOME AND ELSEWHERE.',
    defaultOpen: true,
    artworks: [
      {
        id: 'finding-neverland',
        number: '01',
        title: 'Finding Neverland',
        artist: 'M?',
        year: '2024',
        medium: 'Acrylic on canvas',
        dimensions: '36 × 20 in',
        image: findingNeverlandImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'paranoias-child',
        number: '02',
        title: "Paranoia's Child",
        artist: 'M?',
        year: '2024',
        medium: 'Acrylic and oil pastel on canvas',
        dimensions: '3 × 2 ft',
        image: paranoiasChildImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'still-in-beauty-and-in-chaos',
        number: '03',
        title: 'Still, in Beauty and in Chaos',
        artist: 'M?',
        year: '2022',
        medium: 'Acrylic on canvas',
        dimensions: '4 × 3 ft',
        image: stillInBeautyImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'metal-face-iv',
        number: '04',
        title: 'Metal Face IV',
        artist: 'M?',
        year: '2026',
        medium: 'Acrylic and spray paint on canvas',
        dimensions: '3 × 3 ft',
        image: metalFaceIvImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'star-girl',
        number: '05',
        title: 'Star Girl',
        artist: 'Ledum',
        year: '2026',
        medium: 'Acrylic, spray paint, & pastel on canvas',
        dimensions: '3.5 × 3.5 ft',
        image: starGirlImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'becoming',
        number: '06',
        title: 'Becoming',
        artist: 'Mohart',
        year: '2025',
        medium: 'Acrylic on canvas',
        dimensions: '30 × 40 in',
        image: becomingImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'held',
        number: '07',
        title: 'Held',
        artist: 'Mohart',
        year: '2025',
        medium: 'Acrylic on canvas',
        dimensions: '36 × 48 in',
        image: heldImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'go-big-or-go-home',
        number: '08',
        title: 'Go Big or Go Home',
        artist: 'Nicole Itoya',
        year: '2026',
        medium: 'Acrylic on canvas',
        dimensions: '36 × 49 in',
        image: goBigOrGoHomeImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'we-carry-pieces-of-one-another',
        number: '09',
        title: 'We Carry Pieces of One Another',
        artist: 'Nicole Itoya',
        year: '2026',
        medium: 'Acrylic on canvas',
        dimensions: '60 × 60 in',
        image: weCarryPiecesImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
      {
        id: 'the-rage-of-becoming',
        number: '10',
        title: 'The Rage of Becoming',
        artist: 'Nicole Itoya',
        year: '2026',
        medium: 'Acrylic on canvas',
        dimensions: '48 × 60 in',
        image: theRageOfBecomingImg,
        enquiryEmail: ENQUIRY_EMAIL,
        curatorialNote: '',
      },
    ],
  },
];

export const ARTWORKS = EXHIBITIONS[0].artworks;

export default EXHIBITIONS;
