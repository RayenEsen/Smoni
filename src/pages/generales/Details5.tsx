import Footer from "@components/generales/Footer"
import Header from "@components/generales/Header"
import Btn2 from '@components/generales/Button/Btn2'


const Details5 = () => {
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
                        <button className="rounded-xl bg-primary py-3 px-5 text-secondary">Code en ligne</button>
                    </div>
                    <div className='lg:w-1/2 w-full my-3 font-bold'>
                        <p>
                            SMONI vous propose un service de code en ligne pour préparer votre examen du code de la route 
                            où que vous soyez et quand vous le souhaitez.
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
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Pièce d'identité</span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">2</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Justificatif de domicile de moins de 6 mois</span></h1>
                            </div>
                        </div>

                        <div className="w-full flex flex-col py-8">
                            {/* Head */}
                            <div className="flex flex-row">
                                <div className="w-12 h-12  mb-2 bg-primary flex flex-row justify-center items-center rounded-full">
                                    <span className="text-white text-[18px] font-bold">3</span>
                                </div>
                                <h1 className="text-primary text-[25px] font-bold pl-4"><span className="border-b pb-2">Photo d'identité</span></h1>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            
            <div className="flex justify-center mb-10">
                <Btn2 text="Retour aux services" uri="/services" />
            </div>
            
            <Footer />
        </>
    )
}

export default Details5
