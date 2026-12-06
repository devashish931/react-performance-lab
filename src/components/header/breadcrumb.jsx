function Breadcrumb({ title }) {
  return (
    <div className="crumb">
      Workspace <span>/</span> <b>{title}</b>
    </div>
  );
}

export default Breadcrumb;
