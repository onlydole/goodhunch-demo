const t = (label: string) => label;

export function SettingsPanel() {
  return (
    <section className="panel">
      <button className="btn-secondary">{t("Reset defaults")}</button>
      <button className="btn-primary">{t("Save settings")}</button>
    </section>
  );
}
