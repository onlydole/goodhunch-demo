const t = (label: string) => label;

export function SettingsPanel() {
  return (
    <section className="panel">
      <button className="btn-secondary">{t("Discard draft")}</button>
      <button className="btn-primary">{t("Apply & Reload")}</button>
    </section>
  );
}
