import { useState } from 'react';

interface SousCompetencesListProps {
  onBack: () => void | null;
}

const initialSousCompetences = [
  {
    id: 1,
    label: "Connaître les principaux organes du véhicule : moteur, transmission, freinage, direction, suspension, fusibles.",
    checked: false,
  },
  {
    id: 2,
    label: "Connaître les commandes du véhicule: volant, pédales, levier de vitesses, frein à main.",
    checked: false,
  },
  {
    id: 3,
    label: "Connaître les différents témoins, indicateurs et commandes.",
    checked: false,
  },
  {
    id: 4,
    label: "Vérifier le fonctionnement des témoins, indicateurs et commandes (activer et désactiver l'airbag).",
    checked: false,
  },
  {
    id: 5,
    label: "Vérifier la propreté, le fonctionnement et l'état des différents systèmes d'éclairage ainsi que la propreté et l'état des rétroviseurs.",
    checked: false,
  },
  {
    id: 6,
    label: "Vérifier l'état, l'usure et la pression des pneumatiques.",
    checked: false,
  },
];

const SousCompetencesList = ({  }: SousCompetencesListProps) => {
  const [sousCompetences, setSousCompetences] = useState(initialSousCompetences);

  const handleCheckboxChange = (id: number) => {
    setSousCompetences(prev =>
      prev.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const total = sousCompetences.length;
  const checkedCount = sousCompetences.filter(item => item.checked).length;
  const percentage = Math.round((checkedCount / total) * 100);

  return (
    <div className=''>
      <div className="flex items-center mb-6">
        <div className='flex justify-between w-full'>
            <h2 className="text-lg font-semibold">Sous-compétence 1A</h2>
            <p className=" text-lg font-semibold ">{percentage}%</p>
        </div>
      </div>
      <div className="overflow-y-auto max-h-[450px] space-y-4 pr-2 scrollbar-hide ">
        {sousCompetences.map(item => (
          <label
            key={item.id}
            className="cursor-pointer flex items-start gap-3 p-3 border-b hover:shadow-md transition"
          >
            
            <span className="text-[16px] font-semibold text-gray-800 w-[440px]    ">{item.label}</span>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => handleCheckboxChange(item.id)}
              className="mt-1 accent-[#6c61f6] w-5 h-5"
            />
          </label>
        ))}
      </div>
    </div>
  );
};

export default SousCompetencesList;