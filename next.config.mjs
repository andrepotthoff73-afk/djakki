/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Bilder von djakki.de werden von next/image verkleinert und als AVIF/WebP ausgeliefert
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Alle Bilder der Seite liegen im GitHub-Repository unter bilder/ (siehe lib/images.ts)
      { protocol: 'https', hostname: 'raw.githubusercontent.com', pathname: '/andrepotthoff73-afk/djakki/main/bilder/**' },
      // Flyer aus dem Adminbereich liegen im Vercel-Blob-Speicher
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com', pathname: '/events/**' },
      // Vorschaubilder der verlinkten WAZ-Artikel (Pressestimmen)
      { protocol: 'https', hostname: 'img.sparknews.funkemedien.de' },
    ],
  },
  // Flyer werden im Browser verkleinert, die Grenze ist nur ein Sicherheitsnetz
  experimental: { serverActions: { bodySizeLimit: '5mb' } },
}

export default nextConfig
