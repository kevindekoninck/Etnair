import { useState } from "react";
import { Link } from "react-router-dom";

function ImmersiveHeader() {
  const [search, setSearch] = useState("");

  return (
    <section className=" w-full bg-[url('/nature.jpg')] relative border-gray-700 shadow-xl shadow-gray-900  overflow-hidden border-b bg-cover rounded-b-4xl bg-center h-64 inset-0">
      <div className="flex justify-center items-center h-64">
        <div className="absolute inset-0 bg-black/50">
          <div className=" relative flex justify-center md:hidden">
            <input
              className="border-2 p-5 rounded-lg text-lg md:w-[40%]"
              type="search"
              placeholder="🔍 Rechercher une destination"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className=" relative mt-3.5 w-[100%] flex justify-center items-center">
          <div className=" w-[90%] bg-[#1f1e2a] border border-gray-800 rounded-xl p-3.5">
            <div className="flex gap-11 justify-center items-center">
              <div className="w-full hidden md:block">
                <input
                  className="border-2 p-5 rounded-lg text-lg md:w-[40%] bg-[#0f1013] border border-white/10 rounded-lg px-4 py-6 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                  type="search"
                  placeholder="🔍 Rechercher une destination"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <Link to="/CreateAnnonces">
                <h1 className="text-sm md:text-2xl"> Annonces</h1>
              </Link>
              <h1 className="text-sm md:text-2xl"> Réservations</h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImmersiveHeader;
