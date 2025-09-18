// Файл: app/components/kohde/KohdeDetailsForm.tsx
"use client";
import type { Kohde } from "../../actions/kohde";

type Props = {
  formState: Partial<Kohde>;
  setFormState: React.Dispatch<React.SetStateAction<Partial<Kohde>>>;
};

export default function KohdeDetailsForm({ formState, setFormState }: Props) {
  const setField = (field: keyof Kohde, value: any) => {
    setFormState(prev => ({...prev, [field]: value}));
  };

  return (
    <div className="space-y-6">
      <fieldset className="space-y-4 rounded-md border p-4">
        <legend className="px-2 text-lg font-semibold">Kohteen tiedot</legend>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Työnumero</label>
            <input type="text" value={formState.tyonumero ?? ""} onChange={e => setField("tyonumero", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Kohteen yksilöinti *</label>
            {/* ИСПРАВЛЕНА ОПЕЧАТКА ЗДЕСЬ */}
            <input type="text" value={formState.kohteen_yksilointi ?? ""} onChange={e => setField("kohteen_yksilointi", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" required/>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Katuosoite</label>
            <input type="text" value={formState.katuosoite ?? ""} onChange={e => setField("katuosoite", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Postinumero</label>
            <input type="text" value={formState.postinumero ?? ""} onChange={e => setField("postinumero", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Postitoimipaikka</label>
            <input type="text" value={formState.postitoimipaikka ?? ""} onChange={e => setField("postitoimipaikka", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
          </div>
        </div>
      </fieldset>
      <fieldset className="space-y-4 rounded-md border p-4">
        <legend className="px-2 text-lg font-semibold">Tilaava yritys</legend>
        <div>
          <label className="block text-sm font-medium text-gray-700">Nimi</label>
          <input type="text" value={formState.tilaava_yritys_nimi ?? ""} onChange={e => setField("tilaava_yritys_nimi", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Katuosoite</label>
          <input type="text" value={formState.tilaava_yritys_osoite ?? ""} onChange={e => setField("tilaava_yritys_osoite", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
        </div>
      </fieldset>
      <fieldset className="space-y-4 rounded-md border p-4">
        <legend className="px-2 text-lg font-semibold">Tilaajan yhteyshenkilö</legend>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nimi</label>
            <input type="text" value={formState.yhteyshenkilo_nimi ?? ""} onChange={e => setField("yhteyshenkilo_nimi", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Puhelinnumero</label>
            <input type="text" value={formState.yhteyshenkilo_puhelin ?? ""} onChange={e => setField("yhteyshenkilo_puhelin", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Sähköpostiosoite</label>
          <input type="email" value={formState.yhteyshenkilo_sahkoposti ?? ""} onChange={e => setField("yhteyshenkilo_sahkoposti", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2" />
        </div>
      </fieldset>
    </div>
  );
}