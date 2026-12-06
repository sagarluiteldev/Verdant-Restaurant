import { ASSETS } from './assets';

export interface MenuDish {
  name: string;
  description: string;
  price: string;
  transparent?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  image: string;
  items: MenuDish[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'lunch',
    title: 'Lunch',
    image: ASSETS.menu1,
    items: [
      {
        name: 'Volutpat quis tortor.',
        description:
          'Praesent neque, integer a, id turpis cras tellus vulputate fringilla. Habitant elit at neque fringilla rutrum. Cursus et.',
        price: '$29',
        transparent: false,
      },
      {
        name: 'Consequat laoreet.',
        description:
          'Non nec eu vestibulum porttitor. Tortor vel rhoncus adipiscing sagittis risus, vitae volutpat. Auctor aenean tellus.',
        price: '$12',
        transparent: true,
      },
      {
        name: 'In feugiat odio.',
        description:
          'Pretium eros non leo egestas arcu. Integer nunc arcu faucibus fermentum gravida sit ac a sed. Turpis eu, sed arcu lectus vel.',
        price: '$16',
        transparent: false,
      },
      {
        name: 'Sed in viverra lectus.',
        description:
          'Ornare eget commodo congue turpis gravida faucibus lacinia gravida euismod. Aenean blandit ullamcorper sit cursus.',
        price: '$7',
        transparent: true,
      },
      {
        name: 'Diam sapien.',
        description:
          'Fermentum ac eu venenatis, pellentesque mi scelerisque eget facilisi. In ipsum vitae pellentesque malesuada nec.',
        price: '$20',
        transparent: false,
      },
    ],
  },
  {
    id: 'dinner',
    title: 'Dinner',
    image: ASSETS.menu2,
    items: [
      {
        name: 'Ante habitant.',
        description:
          'Consectetur pellentesque elit rhoncus tincidunt id aliquam nibh posuere et. Et ipsum, ac nisl metus lorem enim facilisi.',
        price: '$27',
        transparent: false,
      },
      {
        name: 'Ac, est malesuada.',
        description:
          'Egestas non magnis non ut vel interdum ac faucibus sit. Sed est magna lobortis mauris enim mattis. Non imperdiet.',
        price: '$9',
        transparent: true,
      },
      {
        name: 'Cursus aliquet.',
        description:
          'Eget vitae laoreet vitae morbi ullamcorper id mattis erat praesent. Scelerisque natoque vel velit leo. In mi tortor.',
        price: '$24',
        transparent: false,
      },
      {
        name: 'Nibh libero sodales.',
        description:
          'Suscipit cum ut quam eu ac, urna pellentesque. Pretium tellus sit nibh posuere interdum elementum amet.',
        price: '$10',
        transparent: true,
      },
      {
        name: 'Tellus viverra.',
        description:
          'Tortor ultricies vulputate eu diam. Purus sed mi at donec dictum viverra pellentesque. Orci amet diam elementum.',
        price: '$8',
        transparent: false,
      },
    ],
  },
  {
    id: 'seafood',
    title: 'Seafood',
    image: ASSETS.menu3,
    items: [
      {
        name: 'Adipiscing aliquam.',
        description:
          'Purus sed feugiat neque vulputate. Quisque sit ac ultrices mauris vel elementum consectetur. Tempor, dignissim quam.',
        price: '$21',
        transparent: false,
      },
      {
        name: 'Non placerat platea.',
        description:
          'Ultricies pellentesque aliquet enim scelerisque massa ac nec, blandit eu. Sed molestie elit aliquet in adipiscing aliquam.',
        price: '$29',
        transparent: true,
      },
      {
        name: 'Sapien ac orci augue.',
        description:
          'Sed id aliquam, orci, arcu. Maecenas in odio nunc pulvinar. Eget aliquam, in metus nibh risus, id. Suspendisse diam tristique.',
        price: '$13',
        transparent: false,
      },
    ],
  },
  {
    id: 'wine',
    title: 'Wine',
    image: ASSETS.menu4,
    items: [
      {
        name: 'Auctor id tortor eget.',
        description:
          'Pellentesque erat ac, sit ut amet. Enim risus libero tortor, mollis lorem magna tincidunt blandit eu. Aliquam iaculis purus blandit in.',
        price: '$170',
        transparent: false,
      },
      {
        name: 'Purus elementum orci.',
        description:
          'Tortor risus sed convallis enim, magna amet consectetur maecenas. Id gravida donec velit scelerisque vivamus.',
        price: '$124',
        transparent: true,
      },
      {
        name: 'Sit non etiam ut dui.',
        description:
          'Nulla blandit egestas euismod velit ultrices. Sit cras mauris sit eros turpis a, ultrices in dolor. Ac lacus, arcu elit et sem ullamcorper.',
        price: '$250',
        transparent: false,
      },
    ],
  },
];
