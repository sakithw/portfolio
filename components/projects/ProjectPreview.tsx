import Image from "next/image";

type ProjectPreviewProps = { kind: "seek" | "downloader" };

export function ProjectPreview({ kind }: ProjectPreviewProps) {
  if (kind === "seek") {
    return (
      <div aria-hidden="true" className="product-preview product-preview--seek">
        <div className="preview-window-bar">SEEK / SEARCH</div>
        <div className="preview-search">Filename search / content mode</div>
        <div className="preview-file"><span /> Everything SDK 2</div>
        <div className="preview-file"><span /> Opt-in SQLite FTS5</div>
        <div className="preview-file"><span /> Selected folders only</div>
        <div className="preview-file"><span /> Windows 11 x64</div>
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
    </div>
  );
}
