import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { BlogPost } from '../data/studioData';

interface BlogModalProps {
  isOpen: boolean;
  posts: BlogPost[];
  onClose: () => void;
  onOpenQuote: () => void;
}

export function BlogModal({ isOpen, posts, onClose, onOpenQuote }: BlogModalProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setActivePost(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/60 backdrop-blur-xs p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest border border-outline-variant rounded-[24px] shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-surface-container-lowest border-b border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {activePost && (
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary font-label text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Tüm Yazılar</span>
              </button>
            )}
            <h2
              id="blog-modal-title"
              className="font-headline text-[18px] md:text-[20px] font-semibold text-on-surface truncate"
            >
              {activePost ? activePost.category : 'Nokta Stüdyo · Blog & İçgörüler'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-lg border border-outline-variant inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {!activePost ? (
          <div className="p-6 md:p-8 flex flex-col divide-y divide-outline-variant">
            {posts.map((post) => (
              <article key={post.id} className="py-6 first:pt-0 last:pb-0 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 font-label text-[13px] text-on-surface-variant">
                  <span className="text-primary font-semibold">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                  {post.title}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1.5 font-headline text-[14px] font-semibold text-primary hover:underline underline-offset-4 self-start cursor-pointer py-1"
                >
                  <span>Yazıyı Oku</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        ) : (
          <article className="p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2 font-label text-[13px] text-on-surface-variant">
              <span className="text-primary font-semibold">{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.readTime}</span>
            </div>

            <h3 className="font-headline text-[24px] md:text-[28px] leading-[34px] font-bold text-on-surface text-balance">
              {activePost.title}
            </h3>

            <div className="flex flex-col gap-4">
              {activePost.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-[16px] p-6 flex flex-col gap-3">
              <h4 className="font-headline text-[16px] font-semibold text-on-surface">
                Uygulanabilir Özet Çıkarımlar
              </h4>
              <ul className="flex flex-col gap-2.5">
                {activePost.takeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-[14px] leading-[22px] text-on-surface-variant"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-outline-variant pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-body text-[14px] text-on-surface-variant">
                Bu yaklaşımları kendi ürününüze uyarlamak ister misiniz?
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQuote();
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-primary text-on-primary font-headline text-[14px] font-semibold hover:bg-on-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Keşif Görüşmesi Planla</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
