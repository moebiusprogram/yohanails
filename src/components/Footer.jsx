import React from "react";

const SocialIcon = ({ href, children }) => (
  <a
    href={href}
    className="text-gray-400 hover:text-pink-500 transition-colors">
    {children}
  </a>
);

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">YohaNails</h3>
            <p className="text-gray-400">Arte en la punta de tus dedos.</p>
            <p className="text-gray-400 mt-2">
              Carretera trasandina, Los Llanitos de Tabay - Casa P4-14 Mérida -
              Venezuela
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-pink-400 transition">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-pink-400 transition">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-pink-400 transition">
                  Galería
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-pink-400 transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Conecta con nosotros
            </h3>
            <div className="flex justify-center md:justify-start space-x-6">
              <SocialIcon href="#">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://www.instagram.com/yohana3019/">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.161 2.89h2.322c2.056 0 2.375.009 3.222.047.945.037 1.43.195 1.768.324.46.182.82.43 1.168.82.348.348.588.708.82 1.168.129.338.287.823.324 1.768.038.847.047 1.166.047 3.222s-.009 2.375-.047 3.222c-.037.945-.195 1.43-.324 1.768a3.4 3.4 0 01-.82 1.168 3.4 3.4 0 01-1.168.82c-.338.129-.823.287-1.768.324-.847.038-1.166.047-3.222.047s-2.375-.009-3.222-.047c-.945-.037-1.43-.195-1.768-.324a3.4 3.4 0 01-1.168-.82 3.4 3.4 0 01-.82-1.168c-.129-.338-.287-.823-.324-1.768-.038-.847-.047-1.166-.047-3.222s.009-2.375.047-3.222c.037-.945.195-1.43.324-1.768.182-.46.43-.82.82-1.168a3.4 3.4 0 011.168-.82c.338-.129.823.287 1.768-.324.847-.038 1.166.047 3.222-.047zM12 9.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5zm0-1.5a3.75 3.75 0 110 7.5 3.75 3.75 0 010-7.5zM18.803 6.197a1.125 1.125 0 100-2.25 1.125 1.125 0 000 2.25z"
                    clipRule="evenodd"
                  />
                </svg>
              </SocialIcon>
              {/* correo electrónico: */}
              <SocialIcon href="mailto:yohana321444@gmail.com">
                {/* svg desde archivo */}
                <svg
                  width="24px"
                  height="24px"
                  viewBox="0 -2.5 20 20"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlns:xlink="http://www.w3.org/1999/xlink">
                  <title>yohana321444@gmail.com</title>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd">
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-340.000000, -922.000000)"
                      fill="gray">
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)">
                        <path
                          d="M294,774.474 L284,765.649 L284,777 L304,777 L304,765.649 L294,774.474 Z M294.001,771.812 L284,762.981 L284,762 L304,762 L304,762.981 L294.001,771.812 Z"
                          id="email-[#1572]"></path>
                      </g>
                    </g>
                  </g>
                </svg>
              </SocialIcon>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} YohaNails. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
