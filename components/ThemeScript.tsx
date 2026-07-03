// Applies the saved theme before paint to avoid a flash. Mirrors the prototype's
// localStorage('dumri-proto-theme') behaviour.
export function ThemeScript() {
  const js = `(function(){try{var t=localStorage.getItem('dumri-theme')||'dark';if(t==='light')document.body.classList.add('light');}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
