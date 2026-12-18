import Image from "next/image";

type ProjectPreviewProps = { kind: "seek" | "downloader" };

export function ProjectPreview({ kind }: ProjectPreviewProps) {
  if (kind === "seek") {
    return (
      <div aria-hidden="true" className="product-preview product-preview--seek">
        <div className="preview-window-bar">Seek <span>Windows 11</span></div>
        <div className="preview-search">Search files and folders</div>
        <div className="preview-file">Name &amp; path <span>Everything</span></div>
        <div className="preview-file">File contents <span>Opt-in index</span></div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="product-preview product-preview--downloader">
      <Image
        alt=""
        className="product-preview__extension-icon"
        height={128}
        src="/assets/auto-downloader-icon-128.png"
        width={128}
      />
      <div className="download-path">Open page <b>→</b> Check control <b>→</b> Try once</div>
    </div>
  );
}
