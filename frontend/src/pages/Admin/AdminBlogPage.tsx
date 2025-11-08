import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import layoutStyles from './AdminLayout.module.css';
import { blogApi, mediaApi } from '../../services/api';
import type { BlogPost } from '../../types';

interface BlogFormState {
  title: string;
  excerpt: string;
  content: string;
  tags: string;
  featuredImage: string;
  author: string;
}

const initialFormState: BlogFormState = {
  title: '',
  excerpt: '',
  content: '',
  tags: '',
  featuredImage: '',
  author: 'Blue Horizon Concierge',
};

function splitList(value: string) {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<BlogFormState>(initialFormState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await blogApi.list();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load blog posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const resetForm = () => {
    setForm(initialFormState);
    setEditingId(null);
  };

  const populateForm = (post: BlogPost) => {
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      tags: (post.tags ?? []).join(', '),
      featuredImage: post.featuredImage ?? '',
      author: post.author ?? 'Blue Horizon Concierge',
    });
  };

  const handleChange = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.currentTarget;
    setError(null);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFeaturedUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;
    setUploadingFeatured(true);
    setError(null);
    try {
      const [uploaded] = await mediaApi.upload(event.target.files);
      if (uploaded) {
        setForm((prev) => ({ ...prev, featuredImage: uploaded.url }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingFeatured(false);
      event.target.value = '';
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (!form.title || !form.content) {
        throw new Error('Please provide a title and content.');
      }

      const payload: Partial<BlogPost> = {
        title: form.title.trim(),
        excerpt: (form.excerpt || form.content).trim().slice(0, 160),
        content: form.content.trim(),
        featuredImage: form.featuredImage.trim(),
        tags: splitList(form.tags),
        author: form.author.trim() || undefined,
      };

      if (editingId) {
        const existing = posts.find((post) => post.id === editingId);
        const updated = await blogApi.update(editingId, {
          ...payload,
          publishedAt: existing?.publishedAt,
        });
        setPosts((prev) => prev.map((item) => (item.id === editingId ? updated : item)));
      } else {
        const created = await blogApi.create({
          ...payload,
          publishedAt: new Date().toISOString(),
        });
        setPosts((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save blog post');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!window.confirm(`Remove "${post.title}" from the blog?`)) {
      return;
    }

    try {
      await blogApi.remove(post.id);
      setPosts((prev) => prev.filter((item) => item.id !== post.id));
      if (editingId === post.id) {
        resetForm();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete blog post');
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingId(post.id);
    populateForm(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={layoutStyles.mainHeader}>
        <div>
          <h1 className={layoutStyles.mainTitle}>Travel Stories & Insights</h1>
          <p className={layoutStyles.mainSubtitle}>
            Publish curated articles to inspire guests and improve SEO visibility.
          </p>
        </div>
        {editingId ? (
          <button type="button" className={layoutStyles.ghostButton} onClick={resetForm}>
            Cancel editing
          </button>
        ) : null}
      </header>

      <section className={layoutStyles.content}>
        <div className={layoutStyles.sectionHeader}>
          <h2 className={layoutStyles.sectionTitle}>
            {editingId ? 'Edit article' : 'Write a new article'}
          </h2>
        </div>
        <form className={layoutStyles.formGrid} onSubmit={handleSubmit}>
          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="blog-title">
              Title
            </label>
            <input
              id="blog-title"
              name="title"
              className={layoutStyles.formInput}
              placeholder="Ultimate Guide to Luxury Desert Experiences"
              value={form.title}
              onInput={handleChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="blog-excerpt">
              Teaser / Excerpt
            </label>
            <textarea
              id="blog-excerpt"
              name="excerpt"
              className={layoutStyles.formTextarea}
              placeholder="Summarise the story in two sentences..."
              value={form.excerpt}
              onInput={handleChange}
            />
            <span className={layoutStyles.helperText}>
              If empty, we use the first 160 characters of the content.
            </span>
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="blog-content">
              Content
            </label>
            <textarea
              id="blog-content"
              name="content"
              className={layoutStyles.formTextarea}
              placeholder="Write the full article..."
              value={form.content}
              onInput={handleChange}
              required
              rows={8}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="blog-tags">
              Tags (comma or new line)
            </label>
            <textarea
              id="blog-tags"
              name="tags"
              className={layoutStyles.formTextarea}
              placeholder="luxury, itinerary, dubai"
              value={form.tags}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="blog-featuredImage">
              Featured image URL
            </label>
            <input
              id="blog-featuredImage"
              name="featuredImage"
              className={layoutStyles.formInput}
              placeholder="https://..."
              value={form.featuredImage}
              onInput={handleChange}
            />
            <label className={layoutStyles.helperText} htmlFor="blog-featured-upload">
              Or upload a new hero image
            </label>
            <input
              id="blog-featured-upload"
              type="file"
              accept="image/*"
              onChange={handleFeaturedUpload}
              disabled={uploadingFeatured}
            />
            {form.featuredImage ? (
              <img
                src={form.featuredImage}
                alt="Featured preview"
                style={{ marginTop: '0.75rem', borderRadius: '0.75rem', maxHeight: '160px', objectFit: 'cover' }}
              />
            ) : null}
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="blog-author">
              Author credit
            </label>
            <input
              id="blog-author"
              name="author"
              className={layoutStyles.formInput}
              placeholder="Blue Horizon Concierge"
              value={form.author}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="blog-submit">
              &nbsp;
            </label>
            <button id="blog-submit" type="submit" className={layoutStyles.primaryButton} disabled={saving}>
              {saving ? 'Saving…' : editingId ? 'Update article' : 'Publish article'}
            </button>
          </div>
        </form>
        {error && (
          <div role="alert" className={layoutStyles.alert} style={{ marginTop: '1rem' }}>
            {error}
          </div>
        )}
      </section>

      <section className={layoutStyles.content}>
        <div className={layoutStyles.sectionHeader}>
          <h2 className={layoutStyles.sectionTitle}>Published articles</h2>
          <span className={layoutStyles.helperText}>
            {posts.length ? `${posts.length} total` : 'No stories yet'}
          </span>
        </div>

        {loading ? (
          <div className={layoutStyles.emptyState}>Loading posts…</div>
        ) : posts.length === 0 ? (
          <div className={layoutStyles.emptyState}>Once you publish, posts appear here.</div>
        ) : (
          <table className={layoutStyles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Published</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <strong>{post.title}</strong>
                    {post.tags?.length ? (
                      <div className={layoutStyles.chipGroup}>
                        {post.tags.map((tag) => (
                          <span key={tag} className={layoutStyles.chip}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </td>
                  <td>{post.author ?? 'Blue Horizon Concierge'}</td>
                  <td className={layoutStyles.muted}>
                    {new Date(post.publishedAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td>
                    <div className={layoutStyles.tableActions}>
                      <button
                        type="button"
                        className={layoutStyles.secondaryButton}
                        onClick={() => handleEdit(post)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={layoutStyles.dangerButton}
                        onClick={() => handleDelete(post)}
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}


