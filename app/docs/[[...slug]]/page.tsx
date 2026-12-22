import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/mdx-components';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

import { DocsFooter } from '@/components/docs-footer';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
	const params = await props.params;
	const page = source.getPage(params.slug);
	if (!page) notFound();

	const MDX = page.data.body;

	return (
		<DocsPage
			toc={page.data.toc}
			tableOfContent={{
				style: 'clerk'
			}}
			full={page.data.full}
			footer={{
				children: <DocsFooter />,
			}}
		>
			<DocsTitle>{page.data.title}</DocsTitle>
			<DocsDescription>{page.data.description}</DocsDescription>
			<DocsBody>
				<MDX
					components={getMDXComponents({
						// this allows you to link to other pages with relative file paths
						a: createRelativeLink(source, page),
					})}
				/>
			</DocsBody>
		</DocsPage>
	);
}

export async function generateStaticParams() {
	return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
	const params = await props.params;
	const page = source.getPage(params.slug);
	if (!page) notFound();

	const url = `${SITE_URL}${page.url}`;

	return {
		title: page.data.title,
		description: page.data.description,
		openGraph: {
			title: page.data.title,
			description: page.data.description ?? undefined,
			type: "article",
			url,
			siteName: SITE_NAME,
			images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
		},
		twitter: {
			card: "summary_large_image",
			title: page.data.title,
			description: page.data.description ?? undefined,
			images: ["/og-image.png"],
		},
		alternates: {
			canonical: url,
		},
	};
}
