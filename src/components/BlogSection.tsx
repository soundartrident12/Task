"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogCategory,
} from "@/data/blogData";
import ArticleReaderModal from "@/components/ArticleReaderModal";

interface BlogSectionProps {
  onOpenDemo: (presetWorkflow?: string) => void;
  initialArticleSlug?: string | null;
  showHeader?: boolean;
}

export default function BlogSection({
  onOpenDemo,
  initialArticleSlug = null,
  showHeader = true,
}: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<BlogCategory>("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(() => {
    if (!initialArticleSlug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === initialArticleSlug) ?? null;
  });

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All Articles" ||
        article.category === selectedCategory;
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const showFeaturedSplit =
    selectedCategory === "All Articles" &&
    !searchQuery.trim() &&
    filteredArticles.length > 0 &&
    Boolean(filteredArticles[0].featured);

  const featuredArticle = showFeaturedSplit ? filteredArticles[0] : null;
  const gridArticles = showFeaturedSplit
    ? filteredArticles.slice(1)
    : filteredArticles;

  return (
    <section
      id="blog"
      className="border-t border-stone bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sage">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Healthcare AI Blog &amp; Insights</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
              Insights for smarter healthcare conversations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
              Stay updated with the latest advancements in conversational AI,
              patient engagement, and the future of intelligent healthcare
              solutions.
            </p>
          </motion.div>
        )}

        {/* Interactive Category Filter Pills & Real-Time Search */}
        <div className="mt-12 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2"
          >
            {BLOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-terracotta text-white shadow-sm"
                      : "border border-stone bg-surface text-taupe hover:border-espresso/25 hover:text-espresso"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-taupe" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-stone bg-surface py-2.5 pr-9 pl-10 text-sm text-espresso placeholder:text-taupe/70 focus:border-terracotta focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-taupe hover:text-espresso"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Articles Layout */}
        {filteredArticles.length > 0 ? (
          <div className="mt-10 space-y-8">
            {/* Top Featured Horizontal Card (Full Width, 50/50 Split) */}
            {featuredArticle && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                onClick={() => setActiveArticle(featuredArticle)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveArticle(featuredArticle);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read article: ${featuredArticle.title}`}
                className="group grid w-full cursor-pointer grid-cols-1 overflow-hidden rounded-2xl border border-stone bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/35 hover:shadow-lg lg:grid-cols-2"
              >
                {/* Left 50% Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-tint lg:aspect-auto lg:min-h-[340px]">
                  <Image
                    src={featuredArticle.imageUrl}
                    alt={featuredArticle.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-espresso/10 to-transparent"
                  />
                  {featuredArticle.badge && (
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      <span>{featuredArticle.badge}</span>
                    </div>
                  )}
                </div>

                {/* Right 50% Content */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage">
                        {featuredArticle.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe">
                        <Clock className="h-3.5 w-3.5 text-sage" />
                        <span>{featuredArticle.readTime}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-espresso transition-colors group-hover:text-terracotta sm:text-3xl">
                      {featuredArticle.title}
                    </h3>

                    <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-taupe sm:text-base">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-stone/70 pt-5">
                    <span className="text-xs font-medium text-taupe">
                      {featuredArticle.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition-colors group-hover:text-terracotta-hover">
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Symmetrical 2x2 Card Grid */}
            {gridArticles.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {gridArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.08, 0.28),
                    }}
                    onClick={() => setActiveArticle(article)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveArticle(article);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Read article: ${article.title}`}
                    className="group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-stone bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/35 hover:shadow-lg"
                  >
                    <div>
                      {/* Equal 16:9 Image Container */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-tint">
                        <Image
                          src={article.imageUrl}
                          alt={article.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-espresso/10 to-transparent"
                        />
                        {article.badge && (
                          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white shadow-sm">
                            <Sparkles className="h-3 w-3" />
                            <span>{article.badge}</span>
                          </div>
                        )}
                      </div>

                      <div className="p-6 pb-0 sm:p-7 sm:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage">
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe">
                            <Clock className="h-3.5 w-3.5 text-sage" />
                            <span>{article.readTime}</span>
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-espresso transition-colors group-hover:text-terracotta sm:text-xl">
                          {article.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-taupe">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-5 sm:p-7 sm:pt-5">
                      <div className="flex items-center justify-between border-t border-stone/70 pt-4">
                        <span className="text-xs font-medium text-taupe">
                          {article.publishedDate}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition-colors group-hover:text-terracotta-hover">
                          <span>Read Article</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-stone bg-surface p-10 text-center">
            <p className="font-display text-lg font-bold text-espresso">
              No matching articles found
            </p>
            <p className="mt-2 text-sm text-taupe">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Articles");
                setSearchQuery("");
              }}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-4 py-2 text-sm font-semibold text-white hover:bg-terracotta-hover"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Distraction-Free Article Reader Modal */}
      <ArticleReaderModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onRequestDemo={onOpenDemo}
      />
    </section>
  );
}
