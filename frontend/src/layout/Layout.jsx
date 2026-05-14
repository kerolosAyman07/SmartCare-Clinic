import Routers from '../routes/Routers';
import { useContext } from "react";
import { authContext } from "../context/AuthContext";
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import ChatBot from "../components/ChatBot/Chatbot";

const Layout = () => {
  const { token } = useContext(authContext);
  return (
    <>
      <Header/>
      <main>
        <Routers/>
        {token && <ChatBot />}
      </main>
      <Footer/>
    </>
  );
};

export default Layout;