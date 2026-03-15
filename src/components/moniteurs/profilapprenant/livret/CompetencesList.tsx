import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SousCompetencesList from '@components/learners/Examens/SouscompetencesList';
import { ModuleType } from '@/types/monitor/settings/configuration';
import { useState } from 'react';

interface CompetencesListProps {
  module: ModuleType;
  onBack: () => void;
  livretState: 'main' | 'competence' | 'sousCompetence';
  setLivretState: (state: 'main' | 'competence' | 'sousCompetence') => void;
}

const CompetencesList = ({ module, livretState, setLivretState, onBack }: CompetencesListProps) => {
  const [selectedSubModule, setSelectedSubModule] = useState<ModuleType['subModule'][0] | null>(null);

  const calculateCompletion = (subModule: ModuleType['subModule'][0]) => {
    const totalCompetences = subModule.competence.length;
    const completedCompetences = subModule.competence.filter(comp => comp.is_check).length;
    return totalCompetences > 0 ? Math.round((completedCompetences / totalCompetences) * 100) : 0;
  };

  return (
    <div>
      {livretState === 'sousCompetence' ? (
        <SousCompetencesList
          onBack={() => setLivretState('competence')}
          competences={selectedSubModule?.competence || []}
          subModuleName={selectedSubModule?.name || ''}
        />
      ) : (
        <div className="md:max-w-[549px] h-full relative bg-[#F5F5F5]">
          <div className="h-screen bg-[#F5F5F5] flex flex-col">
            <div className="flex items-center gap-2 py-2">
              <button
                className="hover:bg-gray-100 rounded-full hover:cursor-pointer"
                onClick={onBack}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h1
                className="text-lg font-medium cursor-pointer"
                onClick={onBack}
              >
                {module.name}
              </h1>
            </div>
            <div className="flex-1 scrollbar-hide overflow-y-auto max-h-[calc(100vh-45vh)] sm:max-h-[calc(100vh-40vh)]">
              <div className='space-y-[24px] px-4 pb-4'>
                <div className='space-y-[8px]'>
                  {module.subModule.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">Aucune sous-compétence pour le moment</p>
                  ) : (
                    module.subModule.map((subModule) => {
                      const completion = calculateCompletion(subModule);
                      return (
                        <div
                          onClick={() => {
                            setSelectedSubModule(subModule);
                            setLivretState('sousCompetence');
                          }}
                          key={subModule.id}
                          className="flex items-center justify-between gap-4 py-3 border-b last:border-b-0 cursor-pointer"
                        >
                          <div className="flex items-center gap-4 text-[#6c61f6]">
                            <div className="w-12 h-12">
                              <CircularProgressbar
                                value={completion}
                                text={`${subModule.code}`}
                                strokeWidth={2}
                                styles={buildStyles({
                                  textSize: '28px',
                                  textColor: '#4f46e5',
                                  pathColor: '#6c61f6',
                                  trailColor: '#e5e7eb',
                                })}
                              />
                            </div>
                            <div>
                              <h4 className="text-lg md:w-[360px] font-semibold text-black">
                                {subModule.name}
                              </h4>
                              <p className="text-sm text-[#424242] font-semibold mt-1">
                                {completion}% de complétion
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="text-gray-400 w-5 h-5" />
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompetencesList;