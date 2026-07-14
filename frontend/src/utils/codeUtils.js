export const copyCode = async (code) => {
  if (!code) return;

  await navigator.clipboard.writeText(code);
};

export const downloadCode = (code, filename = "GeneratedComponent.jsx") => {
  if (!code) return;

  const blob = new Blob([code], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
export const createFileName = (text = "component") =>
  text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "") || "component";
