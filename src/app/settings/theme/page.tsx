import ThemePicker from "@/components/ThemePicker";

export default function ThemeSettingsPage() {
  return (
    <div className="p-6">
      <div className="mb-4">
        <h1 className="text-xl font-semibold">Tema</h1>
        <p className="text-sm text-slate-500">Configura Brand y Primary</p>
      </div>
      <ThemePicker />
    </div>
  );
}