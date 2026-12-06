function Brand({ collapsed }) {
  return (
    <div className="brand">
      <div className="brandmark">N</div>

      {!collapsed && (
        <span>
          northstar<span className="muted"> commerce</span>
        </span>
      )}
    </div>
  );
}

export default Brand;
