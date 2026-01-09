import { useNavigate, useLocation } from "react-router-dom";
import { MapPin, Shield, CreditCard } from "lucide-react";
import LoginPage from "./LoginPage";
function LandingPage() {
  const navigate = useNavigate();

  const FeatureCard = ({
    icon,
    title,
    desc,
  }: {
    icon: any; // changer any ici
    title: string;
    desc: string;
  }) => (
    <div className="bg-[#141518] p-8 rounded-xl hover:shadow-lg transition duration-300 border w-[90%] border-gray-100">
      <div className="mb-4 bg-[#1c1d20] border w-16 h-16 rounded-full flex items-center justify-center mx-auto md:mx-0">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );

  const location = useLocation();
  const showLogin =
    new URLSearchParams(location.search).get("LoginPage") === "1";

  return (
    <section className="rounded-b-2xl flex flex-col bg-[#141518]  border-white text-white ">
      {/*Section en haut*/}
      <div className="bg-[url('/bgMobile.jpeg')] bg-cover bg-centers md:bg-[url('/bg.jpg')]">
        <div className="flex justify-center h-screen w-[100%] bg-black/50 ">
          <div className="flex flex-col text-center mt-56 text-3xl md:text-4xl lg:text-6xl rounded-b-2xl  ">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
              Voyagez au-delà des <br /> frontières
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Planifiez, réservez et vivez des expériences inoubliables <br />{" "}
              avec EtnAir. Votre prochaine aventure commence maintenant. !
            </p>
            <div>
              <button
                onClick={() => navigate("/?LoginPage=1")}
                className="text-xl border p-3 bg-[#181a1f] hover:bg-[#23262d] cursor-pointer border-black rounded-lg"
              >
                Commencer dès maintenant
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="mt-28 mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">
              Pourquoi choisir EtnAir ?
            </h2>
            <p className="mt-4 text-gray-600">
              Nous simplifions vos voyages pour que vous profitiez de
              l'essentiel.
            </p>
          </div>
        </div>
        <section className="flex justify-center w-full ">
          <div className="grid grid-cols-1 md:flex-row gap-10 md:flex justify-center">
            <FeatureCard
              icon={<MapPin className="w-10 h-10 text-white" />}
              title="Destinations Uniques"
              desc="Accédez à des lieux exclusifs et sortez des sentiers battus."
            />
            <FeatureCard
              icon={<Shield className="w-10 h-10 text-white" />}
              title="Voyage Sécurisé"
              desc="Assistance 24/7 et paiements cryptés pour votre tranquillité."
            />
            <FeatureCard
              icon={<CreditCard className="w-10 h-10 text-white" />}
              title="Meilleurs Tarifs"
              desc="Nous comparons des milliers d'offres pour garantir le meilleur prix."
            />
          </div>
        </section>
      </div>
      {showLogin && (
        <div className="  w-full bg-[#191921a8] absolute ">
          <LoginPage />
        </div>
      )}
    </section>
  );
}

export default LandingPage;
