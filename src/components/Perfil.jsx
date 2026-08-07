import SmileOSButton from "./SmileOSButton.jsx";
import SmileOSWindow from "./SmileOSWindow.jsx";

function Perfil() {
  return (
    <>
      <SmileOSWindow>
        {/* Buttons */}
        <aside className="flex flex-col gap-2 flex-2">
          <SmileOSButton>Quien soy</SmileOSButton>
          <SmileOSButton>Mis Intereses</SmileOSButton>
          <SmileOSButton>Hobbies</SmileOSButton>
        </aside>
        {/* Quick Description */}
        <aside className="flex-2 flex flex-col justify-center aling-center">
          {/* Imagen de perfil */}
          <div className="mb-3 flex justify-center align-center">
            <img
              src="/src/assets/img/pfp.png"
              alt="Foto de perfil"
              className="size-65 rounded-full border-10 border-black"
            />
          </div>
          <h2 className="text-center font-bold bg-red-700 p-2 text-white border-4 border-black mb-2 rounded-xl">
            ZeroPassion : Roleplayer
          </h2>
          <p className="bg-zinc-950 rounded-2 p-2 text-white border-2 border-black rounded-md">
            Oh you know, your classic weird guy who doesn't decide if he wants
            his web on english or spanish.
          </p>
        </aside>
      </SmileOSWindow>
    </>
  );
}

export default Perfil;
