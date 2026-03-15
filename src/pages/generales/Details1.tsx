import Footer from "@components/generales/Footer"
import Header from "@components/generales/Header"
import Btn2 from '@components/generales/Button/Btn2'


const Details1 = () => {
    return (
        <>
            <Header />

            <div className='pt-[120px] py-[60px] flex flex-col items-center relative overflow-hidden px-10'>
                <div className='w-10/12 md:h-[200px] rounded-2xl bg-primary relative overflow-hidden flex flex-row justify-center items-center'>
                    {/* Decoration */}
                    <span className=' inline-block absolute -top-1 -left-3 w-28 h-28 rounded-full rotate-12 bg-secondary/10'></span>
                    <span className=' inline-block absolute -bottom-8 -right-4 w-28 h-28 rounded-xl rotate-12 bg-secondary/10'></span>
                    <span className=' inline-block absolute bottom-4 left-4 w-5 h-5 rounded-full bg-secondary/10'></span>

                    <h1 className='text-5xl text-white relative overflow-hidden'>
                        <span>Condition de souscription</span>
                        <span className=' inline-block absolute -top-1 -left-3 w-28 h-28 rounded-full rotate-12 bg-secondary/10'></span>
                        <span className=' inline-block absolute -bottom-8 -right-4 w-28 h-28 rounded-xl rotate-12 bg-secondary/10'></span>
                        <span className=' inline-block absolute bottom-4 left-4 w-5 h-5 rounded-full bg-secondary/10'></span>
                    </h1>
                </div>
            </div>

            <div className='flex flex-row flex-wrap pb-10'>

                <div className="w-full lg:pl-20 pl-10">
                    <div className="border-l-4 border-primary pl-2 mb-4">
                        <button className="rounded-xl bg-primary py-3 px-5 text-secondary">Conduite | Permis B AAC | Accompagnement | Supervisée</button>
                    </div>
                    <div className='lg:w-1/2 w-full my-3 font-bold'>
                        <p>
                        SMONI vous aide à obtenir votre permis en toute simplicité, quelque soit la méthode que 
                        vous choisirez : conduite classique / conduite accompagnée / conduite supervisée 
                        </p>
                    </div>
                    <h1 className="text-primary text-[45px]">Document à fournir</h1>
                    <div className="w-full flex flex-col">
                        
                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">1</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Pièce d’identité élève  en cours de validité </span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">2</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Justificatif de domicile / Attestation d’hébergement de moins de 6 mois </span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">3</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Justificatif d'identité </span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">4</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Une photo d'identité conforme de moins de 6 mois</span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">5</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2"> Pour les mineurs (autorisation parentale ) </span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">6</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Si vous avez:</span></h1>
                            </div>
                        </div>

                        <div className="flex flex-col pb-2 ml-14">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-secondary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-primary text-[18px] font-bold">a</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">moins de 21 ans et étiez scolarisée en France, votre Attestation Scolaire de 
                                Sécurité Routière (ASSR2) </span></h1>
                            </div>
                        </div>

                        <div className="flex flex-col pb-2 ml-14">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12 mb-2 bg-secondary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-primary text-[18px] font-bold">b</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">entre 17 et 25 ans et êtes de nationalité française, votre certificat individuel 
                                de participation à la JDC (ex JAPD)</span></h1>
                            </div>
                        </div>

                        <div className="flex flex-col pb-2 ml-14">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-secondary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-primary text-[18px] font-bold">c</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">participé au SNU, votre certificat de participation au Service National 
                                Universel (SNU) </span></h1>
                            </div>
                        </div>
                        

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">7</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Si applicable, votre visite médicale chez un médecin agréé</span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">8</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Numéro N.E.P.H</span></h1>
                            </div>
                        </div>


                    </div>

                    {/* <ul className="list-disc">
                        <li><span className="font-bold">Quand l’élève partira en conduite accompagnée ou en conduite supervisée avec ses responsables légaux on demandera d’autres documents supplémentaire comme:</span>
                            <ul className="list-disc pl-[16px]">
                                <li className=""><span className="font-bold">Pièces d’identités des accompagnateurs </span>
                                    <ul className="list-disc pl-[16px]">
                                        <li>conduite accompagnée (AAC) : parents</li>
                                        <li>conduite supervisée (CS) : conjoint  ou autre</li>
                                    </ul>
                                </li>
                            </ul>
                        </li>
                        <li className="">
                            <span className="font-bold">Document élève passerelle</span>
                            <ul className="list-disc pl-[16px]">
                                <li>Permis de conduire</li>
                            </ul>
                        </li>
                    </ul> */}

                </div>

            </div>
            
            <div className="flex justify-center mb-10">
                <Btn2 text="Retour aux services" uri="/services" />
            </div>
            
            <Footer />
        </>
    )
}

export default Details1