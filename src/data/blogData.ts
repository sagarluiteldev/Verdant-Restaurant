import { ASSETS } from './assets';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  thumbImage: string;
  mainImage: string;
  inlineImage: string;
  content: {
    intro: string;
    heading1: string;
    body1: string;
    body2: string;
    heading2: string;
    body3: string;
    quote: string;
    closing: string;
  };
}

const SHARED_ARTICLE_CONTENT = {
  intro:
    'Fusce sed gravida augue faucibus sed. Nunc, eu, nisi, sem enim urna eget morbi. Risus scelerisque dui et, fames non ultrices dictumst. In amet elit amet non sodales commodo suscipit. Eu pharetra egestas in nulla.',
  heading1: 'Aenean vulputate eleifend',
  body1:
    'Pellentesque pellentesque cras arcu, venenatis. Vitae, ornare iaculis nisi ac commodo. Elementum egestas pulvinar aliquet amet. Eget enim est, laoreet pellentesque adipiscing nisl imperdiet. Facilisis volutpat.',
  body2:
    'Purus vitae neque lorem tincidunt sodales tincidunt. Nulla id tempus sit at proin diam ipsum adipiscing nibh. Rhoncus facilisi pretium ipsum elementum pellentesque aliquet consequat neque semper. Arcu convallis.',
  heading2: 'Nulla consequat massa enim',
  body3:
    'Nisl convallis amet, quisque mus turpis urna. At cursus vitae ac blandit integer lacus. Aliquam, lorem turpis magna sed purus.',
  quote:
    '“Etiam lectus bibendum nam tortor, est posuere. Mauris tempus eget tempor nunc ultricies. Sem morbi volutpat.”',
  closing:
    'Sollicitudin rhoncus, convallis rutrum vitae fusce. Pretium volutpat arcu, ultrices vestibulum scelerisque faucibus neque adipiscing. Mi ac id ac donec sed eget gravida. Nisi faucibus gravida nunc sit sagittis nulla sit. Vitae fringilla ultrices laoreet ut. Non malesuada sit varius lectus in orci.',
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'verdant-gourmet-restaurant',
    title: 'Verdant Gourmet Restaurant',
    date: 'June 29, 2022',
    summary:
      'Quis fringilla sit ultrices semper elit. Risus gravida dignissim gravida sed. Congue tempor sed.',
    thumbImage: ASSETS.blog1Thumb,
    mainImage: ASSETS.blog1Main,
    inlineImage: ASSETS.blogInline,
    content: SHARED_ARTICLE_CONTENT,
  },
  {
    slug: 'elote-style-quinoa-salad',
    title: 'Elote Style Quinoa Salad',
    date: 'June 29, 2022',
    summary:
      'Donec consectetur purus purus lorem. Arcu lacus arcu ornare habitant vulputate.',
    thumbImage: ASSETS.blog2Thumb,
    mainImage: ASSETS.blog2Main,
    inlineImage: ASSETS.blogInline,
    content: SHARED_ARTICLE_CONTENT,
  },
  {
    slug: '9-best-healthy-chickpea-recipes',
    title: '9 Best Healthy Chickpea Recipes',
    date: 'June 29, 2022',
    summary:
      'Sem interdum orci sodales molestie mauris euismod. Porta laoreet facilisis vitae, mauris.',
    thumbImage: ASSETS.blog3Thumb,
    mainImage: ASSETS.blog3Main,
    inlineImage: ASSETS.blogInline,
    content: SHARED_ARTICLE_CONTENT,
  },
  {
    slug: 'fuss-free-all-time-favourites',
    title: 'Fuss-free All-Time Favourites',
    date: 'June 29, 2022',
    summary:
      'Tortor ornare odio vestibulum risus proin. Dui, sit at integer malesuada libero tellus euismod.',
    thumbImage: ASSETS.blog4Thumb,
    mainImage: ASSETS.blog4Main,
    inlineImage: ASSETS.blogInline,
    content: SHARED_ARTICLE_CONTENT,
  },
];

export function getPostBySlug(slug: string | undefined): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
