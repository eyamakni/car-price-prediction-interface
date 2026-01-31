// src/pages/Prediction.tsx
import React, { useState, useEffect } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import axios from "axios";
import { z } from "zod";

const MARQUES_MODELES: Record<string, string[]> = {
  "Abarth": ["500"],
  "Alfa Romeo": ["Giulietta", "Stelvio", "Mito"],
  "Audi": ["A6", "A5 Cabriolet", "Q2", "Q5", "Q3 Sportback", "Q3", "A5 Sportback", "Q7", "Q8", "A3 Berline", "A4", "A1 Sportback", "A3 Sportback", "A3", "E-tron Sportback", "E-tron", "Q8 E-tron", "TT", "Q8 Sportback e-tron", "A7 Sportback", "Q4 E-tron", "S5"],
  "BAIC YX": ["Kenbo S3"],
  "BMW": ["Série 5", "Série 1", "X6", "Série 3", "X5", "X1", "Série 2 Gran Coupé", "Série 4 Gran Coupé", "XM", "X3", "Série 6", "X4", "Z4", "Série 7", "Série 4 Coupé", "Série 3 coupé", "i4", "iX3", "Série 1 3p", "X2", "Série 3 GT", "Autre", "iX", "Série 3 cabriolet"],
  "BYD": ["Tang", "Song", "Sealion 7"],
  "Cadillac": ["Escalade", "ATS"],
  "Changan": ["New Star Van"],
  "Chery": ["QQ", "Tiggo 2", "Tiggo 7 Pro", "Tiggo 3X", "Tiggo 8 Pro", "Tiggo 4", "Arrizo 5", "Arrizo 3"],
  "Chevrolet": ["Groove", "Captiva", "Sonic", "Camaro", "Cruze", "Aveo", "Sonic 4p", "Equinox"],
  "Chrysler": ["300C"],
  "Citroën": ["C4 Cactus", "Berlingo Van", "C3", "DS3", "Jumpy Combi", "Berlingo", "DS5", "C4", "C4 X", "Jumpy Fourgon", "C5", "C4 Picasso", "Nemo", "C-Elysée", "Berlingo Utilitaire", "C3 Aircross", "C5 Aircross", "C3 Populaire"],
  "Cupra": ["Formentor", "Leon"],
  "Dacia": ["Logan MCV", "Sandero Stepway", "Duster", "Sandero", "Logan", "Dokker Van"],
  "DFSK": ["Glory 500", "Glory 580", "K01H"],
  "Dongfeng": ["SX3", "S50"],
  "DS": ["7 Crossback", "3"],
  "Faw": ["Bestune T77 Pro"],
  "Fiat": ["Panda City Cross", "500", "Panda", "Tipo Berline", "Grande Punto", "Fiorino", "Ducato", "500 C", "Tipo 5 portes", "Doblo", "Doblo Maxi"],
  "Ford": ["Ecosport", "Fiesta", "Kuga", "Mustang", "Fusion", "Ranger Raptor", "Focus", "Ranger", "Transit Custom", "Figo", "Focus sedan", "Mondeo"],
  "GAC": ["Emzoom"],
  "Geely": ["GX3", "Coolray"],
  "GWM": ["Haval Jolion", "Poer AT", "Haval H6", "M4", "Haval H2", "Poer MT", "H5", "Wingle 5 Double Cabine"],
  "Honda": ["City", "CR-V", "HR-V", "Civic", "Brio Amaze", "Jazz"],
  "Hummer": ["H3"],
  "Hyundai": ["i10", "i30 Fastback", "i20", "Grand i10", "Palisade", "Accent", "Tucson", "Kona", "Veloster", "Grand i10 Sedan", "Ioniq 5", "ix35", "i30", "Elantra", "Creta", "H 100", "Venue", "Santa Fe"],
  "Infiniti": ["FX", "Q30"],
  "Isuzu": ["D-Max Double Cabine", "D-Max Simple Cabine", "NKR 66 Simple Cabine"],
  "Iveco": ["Daily Simple Cabine", "Daily Fourgon", "Autre"],
  "Jaguar": ["XF", "F-Type", "X-Type", "F-Pace", "XJL", "E-Pace"],
  "Jeep": ["Grand Cherokee", "Wrangler", "Renegade", "Compass", "Wrangler Unlimited"],
  "KIA": ["Sportage", "Cee'd", "Rio 5p", "Picanto", "K2700", "Cerato KOUP", "Seltos", "EV6", "Rio Berline", "Sorento", "Stonic", "Cerato", "Sonet", "XCeed", "Optima"],
  "Lada": ["4x4"],
  "Lancia": ["Ypsilon"],
  "Land Rover": ["Discovery Sport", "Range Rover Sport", "Range Rover Evoque", "Range Rover Velar", "Discovery", "Defender 110", "Range Rover", "Freelander"],
  "Lexus": ["LS 430"],
  "Mahindra": ["KUV 100", "Scorpio SUV", "XUV 300", "Pick-up SC"],
  "Mazda": ["BT-50", "3 sedan", "CX-3", "3", "6", "CX-5", "CX-7", "CX-9", "2", "2 Sedan", "E series"],
  "Mercedes-Benz": ["Classe E", "GLA", "Classe C", "CLE Coupé", "Classe E coupé", "Classe S", "CLS", "GLB", "GLE Coupé", "CLA", "GLC Coupé", "Classe A", "EQA", "GLE", "GLC", "Classe G", "EQS Berline", "Classe A Berline", "Classe C coupé", "ML", "Classe GL", "EQB", "Classe X", "CLK", "Classe B", "GLK", "Viano"],
  "MG": ["ZS", "HS", "GT", "3", "GS", "5", "One", "6"],
  "Mini": ["John Cooper Works", "5 portes", "3 portes", "Countryman", "Cooper S"],
  "Mitsubishi": ["L200 Sportero", "ASX", "Lancer", "L200 Double Cabine", "Pajero", "Attrage", "Pajero Sport"],
  "Nissan": ["Juke", "Patrol", "Altima", "Qashqai", "Micra", "Navara", "Terrano", "X-trail"],
  "Opel": ["Corsa", "Astra", "Combo Cargo", "Mokka", "Calibra", "Vivaro"],
  "Peugeot": ["Landtrek Double Cabine", "308", "208", "3008", "2008", "Rifter", "Boxer", "Expert Combi", "508", "Partner", "E-208", "108", "Bipper Tepee", "Landtrek Simple Cabine", "207", "407", "4008", "RCZ", "5008", "308 GT", "301", "206", "206+", "307", "Partner Origin Utilitaire", "107", "404"],
  "Porsche": ["Cayenne", "Panamera", "Macan"],
  "Renault": ["Clio", "Kwid Populaire", "Megane", "Express Van", "Scenic", "Alpine A110", "Captur", "Megane coupé", "Kadjar", "Koleos", "Megane Sedan", "Trafic", "Fluence", "Velsatis", "Rafale", "Symbol"],
  "Seat": ["Ateca", "Leon", "Arona", "Ibiza", "Leon SC", "Tarraco", "Ibiza Populaire", "Altea"],
  "Skoda": ["Fabia", "Octavia", "Superb", "Kamiq", "Scala"],
  "Smart": ["ForTwo"],
  "Ssangyong": ["Chairman", "Tivoli", "Actyon Sports", "Rexton"],
  "Suzuki": ["Ciaz", "Swift", "Jimny 3 portes", "Celerio", "Jimny 5 portes", "Baleno", "Ertiga", "Vitara"],
  "Tata": ["Xenon X2 Double Cabine 4x2"],
  "Toyota": ["Agya", "C-HR", "Hilux Double Cabine", "Land Cruiser", "RAV 4", "Prado", "Yaris Cross Hybride", "GT86", "Corolla", "Hilux Simple Cabine", "FJ Cruiser", "Yaris", "Aygo"],
  "Volkswagen": ["Amarok", "Golf 6", "Polo Sedan", "Touareg", "Virtus", "Golf 7", "Golf 8", "T-roc", "Caddy", "Polo", "T-Cross", "Tiguan", "Jetta", "Passat", "Transporter Fourgon 6.1", "Taigo", "Golf Plus", "Passat CC", "Golf 5", "Scirocco", "Crafter"],
  "Volvo": ["XC40", "EX30", "XC60", "S80", "S90"],
  "Wallyscar": ["719", "Iris"]
};

const BOITES = [
  { value: 0, label: "Manuelle" },
  { value: 1, label: "Automatique" },
];

const SELLERIES = [
  "Tissu",
  "Cuir intégral",
  "Similicuir",
  "Cuir partiel",
  "Alcantara",
  "Velours",
];

const CARBURANTS = ["Essence", "Diesel", "Hybride_rechargeable", "Electrique"];

// ----- Schéma Zod -----
const predictionSchema = z.object({
  Marque: z.string().nonempty("La marque est obligatoire"),
  Modele: z.string().nonempty("Le modèle est obligatoire"),
  Carburant: z
    .string()
    .nonempty("Le carburant est obligatoire")
    .refine((val) => CARBURANTS.includes(val), "Carburant invalide"),
  Kilometrage: z
    .number()
    .min(0, "Le kilométrage doit être positif"),
  Boite: z.union([z.literal(0), z.literal(1)]),
  Cylindree: z
    .number()
    .min(0, "La cylindrée doit être positive"),
  Sellerie: z
    .string()
    .nonempty("La sellerie est obligatoire")
    .refine((val) => SELLERIES.includes(val), "Sellerie invalide"),
  Puissance_fiscale: z
    .number()
    .min(1, "La puissance fiscale doit être ≥ 1"),
  Puissance: z
    .number()
    .min(1, "La puissance réelle doit être ≥ 1"),
  Age_voiture: z
    .number()
    .min(0, "L'âge de la voiture doit être positif"),
});

// ----- Composant -----
export default function Prediction() {
  const [marque, setMarque] = useState("");
  const [modeles, setModeles] = useState<string[]>([]);
  const [modele, setModele] = useState("");
  const [carburant, setCarburant] = useState("");
  const [kilometrage, setKilometrage] = useState<number | "">("");
  const [boite, setBoite] = useState<number | "">("");
  const [cylindree, setCylindree] = useState<number | "">("");
  const [sellerie, setSellerie] = useState("");
  const [puissanceFiscale, setPuissanceFiscale] = useState<number | "">("");
  const [puissance, setPuissance] = useState<number | "">("");
  const [ageVoiture, setAgeVoiture] = useState<number | "">("");
  const [prixPred, setPrixPred] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (marque && MARQUES_MODELES[marque]) {
      setModeles(MARQUES_MODELES[marque]);
      setModele("");
    } else {
      setModeles([]);
      setModele("");
    }
  }, [marque]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      Marque: marque,
      Modele: modele,
      Carburant: carburant,
      Kilometrage: Number(kilometrage),
      Boite: Number(boite),
      Cylindree: Number(cylindree),
      Sellerie: sellerie,
      Puissance_fiscale: Number(puissanceFiscale),
      Puissance: Number(puissance),
      Age_voiture: Number(ageVoiture),
    };

    const parse = predictionSchema.safeParse(payload);
    if (!parse.success) {
      const fieldErrors: Record<string, string> = {};
      Object.entries(parse.error.flatten().fieldErrors).forEach(([key, val]) => {
        fieldErrors[key] = val?.[0] || "Champ invalide";
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    try {
      const res = await axios.post("/predict", payload);
      setPrixPred(res.data.Prix);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la prédiction");
    }
  };

  const handleChange = (field: string, value: any) => {
    switch (field) {
      case "Marque": setMarque(value); break;
      case "Modele": setModele(value); break;
      case "Carburant": setCarburant(value); break;
      case "Boite": setBoite(value); break;
      case "Sellerie": setSellerie(value); break;
    }
    setErrors(prev => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">Prédiction du prix d'une voiture</h1>
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">

        <h2 className="text-xl font-semibold mb-4">Informations générales</h2>
        {/* Marque */}
        <div className="flex flex-col">
          <Label>Marque</Label>
          <Select value={marque} onValueChange={(v) => handleChange("Marque", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Choisir une marque" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(MARQUES_MODELES).map((m) => (
                <SelectItem key={m} value={m}>{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.Marque && <p className="text-red-500 text-sm mt-1">{errors.Marque}</p>}
        </div>

        {/* Modèle */}
        <div className="flex flex-col">
          <Label>Modèle</Label>
          <Select value={modele} onValueChange={(v) => handleChange("Modele", v)} disabled={modeles.length === 0}>
            <SelectTrigger>
              <SelectValue placeholder="Choisir un modèle" />
            </SelectTrigger>
            <SelectContent>
              {modeles.map((mod) => (
                <SelectItem key={mod} value={mod}>{mod}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.Modele && <p className="text-red-500 text-sm mt-1">{errors.Modele}</p>}
        </div>

        {/* Carburant */}
        <div className="flex flex-col">
          <Label>Carburant</Label>
          <Select value={carburant} onValueChange={(v) => handleChange("Carburant", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Choisir carburant" />
            </SelectTrigger>
            <SelectContent>
              {CARBURANTS.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.Carburant && <p className="text-red-500 text-sm mt-1">{errors.Carburant}</p>}
        </div>

        <h2 className="text-xl font-semibold mb-4 mt-6">Mécanique</h2>
        {/* Kilométrage */}
        <div className="flex flex-col">
          <Label>Kilométrage</Label>
          <Input type="number" placeholder="Ex: 50000" value={kilometrage} onChange={(e) => setKilometrage(Number(e.target.value))} />
          {errors.Kilometrage && <p className="text-red-500 text-sm mt-1">{errors.Kilometrage}</p>}
        </div>

        {/* Boîte */}
        <div className="flex flex-col">
          <Label>Boîte de vitesse</Label>
          <Select value={boite.toString()} onValueChange={(v) => handleChange("Boite", Number(v))}>
            <SelectTrigger>
              <SelectValue placeholder="Choisir boîte" />
            </SelectTrigger>
            <SelectContent>
              {BOITES.map((b) => (
                <SelectItem key={b.value} value={b.value.toString()}>{b.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.Boite && <p className="text-red-500 text-sm mt-1">{errors.Boite}</p>}
        </div>

        <h2 className="text-xl font-semibold mb-4 mt-6">Performance</h2>
        {/* Cylindrée */}
        <div className="flex flex-col">
          <Label>Cylindrée</Label>
          <Input type="number" placeholder="Ex: 1600" value={cylindree} onChange={(e) => setCylindree(Number(e.target.value))} />
          {errors.Cylindree && <p className="text-red-500 text-sm mt-1">{errors.Cylindree}</p>}
        </div>

        {/* Sellerie */}
        <div className="flex flex-col">
          <Label>Sellerie</Label>
          <Select value={sellerie} onValueChange={(v) => handleChange("Sellerie", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Choisir sellerie" />
            </SelectTrigger>
            <SelectContent>
              {SELLERIES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.Sellerie && <p className="text-red-500 text-sm mt-1">{errors.Sellerie}</p>}
        </div>

        {/* Puissance fiscale */}
        <div className="flex flex-col">
          <Label>Puissance fiscale</Label>
          <Input type="number" placeholder="Ex: 7" value={puissanceFiscale} onChange={(e) => setPuissanceFiscale(Number(e.target.value))} />
          {errors.Puissance_fiscale && <p className="text-red-500 text-sm mt-1">{errors.Puissance_fiscale}</p>}
        </div>

        {/* Puissance réelle */}
        <div className="flex flex-col">
          <Label>Puissance réelle</Label>
          <Input type="number" placeholder="Ex: 120" value={puissance} onChange={(e) => setPuissance(Number(e.target.value))} />
          {errors.Puissance && <p className="text-red-500 text-sm mt-1">{errors.Puissance}</p>}
        </div>

        {/* Âge voiture */}
        <div className="flex flex-col">
          <Label>Âge de la voiture</Label>
          <Input type="number" placeholder="Ex: 3" value={ageVoiture} onChange={(e) => setAgeVoiture(Number(e.target.value))} />
          {errors.Age_voiture && <p className="text-red-500 text-sm mt-1">{errors.Age_voiture}</p>}
        </div>

        <Button type="submit" className="w-full mt-4">Prédire le prix</Button>
      </form>

      {prixPred !== null && (
        <div className="mt-4 p-4 bg-green-100 rounded">
          <h2 className="font-bold">Prix estimé :</h2>
          <p className="text-xl">{prixPred} DT</p>
        </div>
      )}
    </div>
  );
}