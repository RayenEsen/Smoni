import Btn1 from "./Button/Btn1";
import { BiSolidBookOpen } from "react-icons/bi";
import { FaCar } from "react-icons/fa6";
import { IoHelpBuoy } from "react-icons/io5";

const AllService = () => {
  return (
    <div className=" py-8 sm:py-14 xl:px-32 md:px-10 px-4 pt-[80px] sm:pt-[120px] relative overflow-hidden">
      {/* Decoration */}
      <span className="hidden sm:inline-block absolute -top-1 -left-3 w-72 h-72 rounded-full rotate-12 bg-secondary/20"></span>
      <span className="hidden sm:inline-block absolute -bottom-20 -right-10 w-72 h-72 rounded-xl rotate-12 bg-secondary/10"></span>
      <span className="hidden sm:inline-block absolute bottom-4 left-4 w-16 h-16 rounded-full bg-secondary/20"></span>

      <div className="flex flex-col items-center max-w-7xl mx-auto">
        <h1 className="text-primary text-[32px] sm:text-[45px] lg:text-[65px] lg:w-8/12 text-center">
          Conduire en toute sécurité, conduire intelligemment
        </h1>
        <p className="w-full text-center text-slate-500 mt-3 sm:mt-5 text-sm sm:text-base">
          Smoni offre plusieurs services accessibles et destinés à tout type
          d'apprenant
        </p>

        <div className="flex flex-row flex-wrap w-full my-6 sm:my-10 justify-center items-center">
          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <FaCar size={20} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5">
                Location de véhicule
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                {" "}
                Réservez un véhicule double commande chez SMONI et exercez-vous
                en toute tranquillité.
              </p>
              <Btn1 text="Voir Détails" uri="/location" />
            </div>
          </div>

          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <BiSolidBookOpen size={28} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5">
                Permis de conduire
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                Via notre interface et en fonction de vos disponibilités,
                réservez vos leçons de conduite avec un moniteur SMONI.{" "}
              </p>
              <Btn1 text="Voir Détails" uri="/conduite" />
            </div>
          </div>

          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <BiSolidBookOpen size={28} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5">
                Code en ligne
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                SMONI vous met à disposition une plateforme en ligne accessible
                24h/24 pour vous exercer au code de la route.
              </p>
              <Btn1 text="Voir Détails" uri="/code-en-ligne" />
            </div>
          </div>

          {/* <div className="lg:w-1/4 md:w-1/2 w-full p-1 sm:p-2">
                        <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
                            <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                                <BiSolidBookOpen size={28} color="#342563" />
                            </div>
                            <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5 text-wrap">Permis supervisé</h1>
                            <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">Réserver une leçon de conduite complète pour obtenir votre Permis supervisé.</p>
                            <Btn1 text="Voir Détails" uri="/conduite"/>
                        </div>
                    </div> */}

          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2 justify-center items-center">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <BiSolidBookOpen size={28} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5 text-wrap">
                Accompagnement
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                Vous cherchez un accompagnateur à l’épreuve du permis de
                conduire ? Un moniteur SMONI peut être là pour vous.
              </p>
              <Btn1 text="Voir Détails" uri="/conduite" />
            </div>
          </div>

          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <BiSolidBookOpen size={28} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5 text-wrap">
                Passerelle
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                Vous avez votre permis B en boîte automatique et vous souhaitez
                réaliser une formation pour la boîte manuelle ? C’est possible
                chez SMONI.
              </p>
              <Btn1 text="Voir Détails" uri="/passerelle" />
            </div>
          </div>

          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <IoHelpBuoy size={28} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5 text-wrap text-center">
                Renouvellement d'abonnement
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                Prolongez votre abonnement et continuez votre formation sans
                interruption.
              </p>
              <Btn1 text="Voir Détails" uri="/actualisation" />
            </div>
          </div>

          <div className="lg:w-1/3 md:w-1/2 w-full p-1 sm:p-2 justify-center items-center">
            <div className="h-[300px] sm:h-[400px] bg-slate-200 rounded-[30px] sm:rounded-[45px] flex flex-col items-center justify-center p-4">
              <div className="bg-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-row justify-center items-center">
                <IoHelpBuoy size={28} color="#342563" />
              </div>
              <h1 className="text-[20px] sm:text-[25px] font-bold text-primary mt-4 sm:mt-5 text-wrap text-center">
                Fabrication du permis de conduire
              </h1>
              <p className="text-center md:w-10/12 mb-4 sm:mb-5 mt-2 text-sm sm:text-base">
                Vous avez réussi votre permis ? Vous pouvez demander la
                fabrication de votre permis.
              </p>
              <Btn1 text="Voir Détails" uri="/fabrication-permis" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllService;
