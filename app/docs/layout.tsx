import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { DocsSidebarFooter } from '@/components/docs-sidebar-footer';

// Guide titles are written for search results. These are the short names for the sidebar.
const sidebarNames: Record<string, string> = {
	'/docs/shadcn-presentation-slides': 'Slides with shadcn/ui',
	'/docs/build-a-pitch-deck-in-react': 'Pitch deck',
	'/docs/create-an-interactive-technical-talk': 'Technical talk',
	'/docs/build-a-presentation-with-claude-code': 'With Claude Code',
	'/docs/slide-cn-vs-slidev': 'Slide-CN vs Slidev',
};

type Tree = ReturnType<typeof source.getPageTree>;
type TreeNode = Tree['children'][number];

function rename(nodes: TreeNode[]): TreeNode[] {
	return nodes.map((node) => {
		if (node.type === 'folder') return { ...node, children: rename(node.children) };
		if (node.type === 'page' && sidebarNames[node.url]) return { ...node, name: sidebarNames[node.url] };
		return node;
	});
}

export default function Layout({ children }: LayoutProps<'/docs'>) {
	const tree = source.getPageTree();
	return (
		<>
			<DocsLayout
				tree={{ ...tree, children: rename(tree.children) }}
				themeSwitch={{ enabled: false }}
				sidebar={{ footer: <DocsSidebarFooter /> }}
				{...baseOptions()}
			>
				{children}
			</DocsLayout>
		</>
	);
}
