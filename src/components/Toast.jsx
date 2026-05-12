import "../styles/Toast.css";

export default function Toast({ toast }) {
  if (!toast) return null;

  const cls = toast.type === "error" ? "toast toast--error" : "toast toast--success";

  return <div className={cls}>{toast.msg}</div>;
}
