type ProjectPreviewProps = { kind: "seek" | "downloader" };

export function ProjectPreview({ kind }: ProjectPreviewProps) {
  if (kind === "seek") {
    return (
      <div aria-hidden="true" className="product-preview product-preview--seek">
        <div className="preview-window-bar">SEEK / SEARCH</div>
        <div className="preview-search">Search files...</div>
        <div className="preview-file"><span /> project-spec.md</div>
        <div className="preview-file"><span /> README.md</div>
        <div className="preview-file"><span /> src/components</div>
        <div className="preview-file"><span /> presentation.pdf</div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="product-preview product-preview--downloader">
      <div className="preview-window-bar">FAST DOWNLOAD</div>
      <div className="preview-toggle-row"><span className="preview-toggle" /><span>ENABLED</span></div>
      <p>Automation concept</p>
      <div className="preview-file"><span /> file-part-01.bin</div>
      <div className="preview-file"><span /> file-part-02.bin</div>
      <div className="preview-file"><span /> file-part-03.bin</div>
    </div>
  );
}
