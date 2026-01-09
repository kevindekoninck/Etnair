import { useState } from "react";  
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom"; 


function ModifCompany() {

    const [CompanyName, setCompanyName] = useState("");
    const { id } = useParams();
    const [LeaderName, setLeaderName] = useState("");
    const [Siret, setSiret] = useState("");
    const [Email, setEmail] = useState("");
    const [Phone, setPhone] = useState("");
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(true);
    const inputStyle =
    "bg-[#0f1013] border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition";
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/company/update/${id}`, {
                method: "PATCH",
                headers: {
                "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                CompanyName: CompanyName,
                LeaderName: LeaderName,
                SiretNumber: Siret,
                CompanyEmail: Email,
                CompanyPhone: Phone,
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Erreur lors de la modification");
                return;
            }
            
            navigate("/Profiluser");
        } 
        catch (err) {
            setError("Erreur serveur");
        }
    };
    return ( 
        <div className=" md:w-[30%] w-[90%] flex justify-between flex-col">
            {showForm && (
                <form
                        onSubmit={handleSubmit}
                        className="w-full bg-[#16181e] rounded-2xl overflow-hidden shadow-xl border border-white/10"
                    >
                        <div className="relative h-44 bg-[url('/bgimage.avif')] bg-cover bg-center">
                            <div className="absolute inset-0 bg-black/50" />
                                <div className="relative flex h-full items-center justify-center">
                                    <h1 className="text-2xl text-white font-semibold">
                                    Modification du profil entreprise
                                    </h1>
                                </div>
                            </div>
                        <div className="p-3 mt-8">
                            <h1>modifiez vos informations</h1>
                        </div>
                        <div className="flex justify-center">
                            <div className="flex flex-col justify-center w-[60%] gap-5">
                                <input
                                type="text"
                                className={inputStyle}
                                placeholder="Company Name"
                                value={CompanyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                required
                                />
                                <input
                                type="text"
                                className={inputStyle}
                                placeholder="Leader Name"
                                value={LeaderName}
                                onChange={(e) => setLeaderName(e.target.value)}
                                required
                                />
                                <input
                                type="text"
                                className={inputStyle}
                                placeholder="Siret"
                                value={Siret}
                                onChange={(e) => setSiret(e.target.value)}
                                required
                                />
                                <input
                                type="text"
                                className={inputStyle}
                                placeholder="Email"
                                value={Email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                />
                                <input
                                type="text"
                                className={inputStyle}
                                placeholder="Phone"
                                value={Phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                />
                            </div>
                        </div>
                        {error && (
                            <p className="text-red-500 text-center mt-4">{error}</p>
                        )}
                        <div className="flex justify-center w-[100%] gap-28 mt-12 mb-20">
                            <div className="flex gap-14">
                                <button
                                type="submit"
                                className="px-6 p-2 rounded-lg hover:bg-blue-900 cursor-pointer bg-[#121316] text-white border border-gray-700 hover:text-white transition"
                                >
                                Modifier
                                </button>
                            </div>
                        </div>
                        {error && (
                            <p className="text-red-500 text-center mt-4">{error}</p>
                        )}
                    </form>
                )}
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="px-6 p-2 rounded-lg hover:bg-blue-900 cursor-pointer bg-[#121316] text-white border border-gray-700 hover:text-white transition"
                >
                    {showForm ? "Voir le profil entreprise" : "Modifier le profil entreprise"}
              </button>
        </div>
    );
}
export default ModifCompany;