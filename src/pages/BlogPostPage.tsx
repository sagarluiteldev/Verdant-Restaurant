import React from 'react';
import { useParams } from 'react-router-dom';
import { getPostBySlug } from '../data/blogData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import {
  HorizontalDivider,
  VerticalLineBottom,
  VerticalLineTop,
} from '../components/DecorativeLines';
import { NotFoundPage } from './NotFoundPage';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug);

  useDocumentTitle('Verdant');

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} className="date-blog-large">
              {post.date}
            </Reveal>
            <Reveal delay={0.6} as="h1" className="heading-hero">
              {post.title}
            </Reveal>
            <Reveal delay={0.7} as="p" className="paragraph-hero margin">
              {post.summary}
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.8} />
        </div>
      </Reveal>

      <section className="section-first">
        <div className="content">
          <Reveal delay={0.3} className="image-block">
            <img
              src={post.mainImage}
              alt={post.title}
              className="image-blog-main"
            />
          </Reveal>

          <Reveal delay={0.2} as="article" className="rich-text-block">
            <p>{post.content.intro}</p>
            <h3>{post.content.heading1}</h3>
            <p>{post.content.body1}</p>

            <figure className="w-richtext-align-fullwidth">
              <div>
                <img src={post.inlineImage} alt={post.title} />
              </div>
            </figure>

            <p>{post.content.body2}</p>
            <h3>{post.content.heading2}</h3>
            <p>{post.content.body3}</p>
            <blockquote>{post.content.quote}</blockquote>
            <p>{post.content.closing}</p>
          </Reveal>

          <HorizontalDivider variant="margin" />
        </div>
      </section>

      <Footer />
    </>
  );
};
