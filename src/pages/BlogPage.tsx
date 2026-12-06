import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import {
  HorizontalDivider,
  VerticalLineBottom,
  VerticalLineTop,
} from '../components/DecorativeLines';

export const BlogPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero">
              News &amp; recipes
            </Reveal>
            <Reveal delay={0.6} as="p" className="paragraph-hero margin">
              Tempor in est dictumst purus sit tristique feugiat nam nulla. Nunc,
              pretium odio et massa consequat.
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.6} />
        </div>
      </Reveal>

      <section className="section-first">
        <Reveal delay={0.3} className="content">
          <div className="collection-list-wrapper-blog">
            <div className="collection-list-blog">
              {BLOG_POSTS.map((post) => (
                <Reveal
                  key={post.slug}
                  delay={0.3}
                  as="article"
                  className="collection-item-blog"
                >
                  <Link
                    to={`/post/${post.slug}`}
                    className="link-image-blog w-inline-block"
                  >
                    <img
                      src={post.thumbImage}
                      alt={post.title}
                      className="image-blog-page"
                    />
                  </Link>

                  <div className="block-blog-page">
                    <div className="date-blog">{post.date}</div>
                    <Link
                      to={`/post/${post.slug}`}
                      className="link-heading-blog w-inline-block"
                    >
                      <h4 className="heading-blog">{post.title}</h4>
                    </Link>
                    <p className="paragraph-summary">{post.summary}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <HorizontalDivider variant="margin" />
        </Reveal>
      </section>

      <Footer />
    </>
  );
};
