import { changelogSource } from "@/lib/source";
import { DocsLayout } from "@/layouts/docs";
import { baseOptions, rootTabs } from "@/lib/layout.shared";

/** Layout of the `/changelog` section: sidebar from its page tree and the section tabs. */
export default function Layout({ children }: LayoutProps<"/changelog">) {
  return (
    <DocsLayout tree={changelogSource.getPageTree()} tabs={rootTabs} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
