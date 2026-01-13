import { Head as InertiaHead } from '@inertiajs/react';

interface HeadProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
}

export function Head({
    title = 'ORTM - Office de Radio et Télévision du Mali',
    description = 'Site officiel de l\'Office de Radio et Télévision du Mali. Actualités, journaux télévisés, émissions, sports et informations régionales.',
    keywords = 'ORTM, Mali, actualités, télévision, radio, journal télévisé, émissions',
    image,
    url,
    type = 'website',
}: HeadProps) {
    const fullTitle = title.includes('ORTM') ? title : `${title} - ORTM`;
    const siteUrl = url || (typeof window !== 'undefined' ? window.location.origin : 'https://www.ortm.ml');
    const ogImage = image || `${siteUrl}/images/ortm-og.jpg`;

    return (
        <InertiaHead>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />

            {/* Open Graph */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={siteUrl} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:site_name" content="ORTM" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            {/* Canonical URL */}
            <link rel="canonical" href={siteUrl} />

            {/* Robots */}
            <meta name="robots" content="index, follow" />
        </InertiaHead>
    );
}
