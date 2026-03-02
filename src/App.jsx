import { GiPreviousButton, GiNextButton } from "react-icons/gi";
import { BsFillSendFill } from "react-icons/bs";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

// Componentes de cada etapa do formulário
import UserForm from "./components/UserForm";
import ReviewForm from "./components/ReviewForm";
import ThanksForm from "./components/ThanksForm";
import Feedback from "./components/Feedback";
import Steps from "./components/Steps";

// Hooks 
import useForm from "./hooks/useForm";//Hook personalizado que controla os steps
import { useState } from "react";


function App() {
  const [name, setName] = useState("")
  const [email,setEmail] = useState("")
  const [checked, setChecked] = useState(false)
  const [comment, setComment] = useState("")


  // Array com os componentes das etapas
  const formComponents = [
  <UserForm 
    name={name}
    setName={setName}
    email={email}
    setEmail={setEmail}
  />, 
  <ReviewForm 
    checked={checked}
    setChecked={setChecked}
    comment={comment}
    setComment={setComment}
  />, 
  <ThanksForm 
    name={name}
    comment={comment}
    checked={checked} 
  />,
  <Feedback/>
]

  // Dados e funções vindos do hook personalizado
  const {
    currentStep, // índice do step atual
    currentComponent, // componente atual
    changeStep, // função para mudar step
    isLastStep, // indica último step
    isFirstStep, // indica primeiro step
    isPenultimateStep,
    backtofirststep
  } = useForm(formComponents)

    console.log("NAME", name, "EMAIL", email, "REVIEW", checked, "COMMENT", comment)

  return (
    <>
    <Navbar/>  
    <div className="app">
      <div className="header">
        <h2>Deixe sua avaliação</h2>
        <p>Ficamos muito felizes com a sua compra, utilize o formulário abaixo para avaliar o produto!</p>
      </div>
      <div className="form_container">
        {/* Indicador de etapas*/}
        {isLastStep ? ("") : <Steps currentStep={currentStep}/>}
        
        {/* Form controla o avanço de etapas */}
        <form onSubmit={(e) => changeStep(currentStep + 1, e)}>
          
        {/* Mostra o componente do step atual */}
          {currentComponent}
          <div className="actions">
            
             {/* Se for primeiro step, não mostra botão de voltar para step anterior, senão, mostra botão de voltar*/}
             {isFirstStep || isLastStep ? ("") :  (<button type="button" onClick={() => changeStep(currentStep - 1)}><GiPreviousButton/>Voltar</button>)}
             
             {/* Se for último penúltimo step mostra Enviar */}
             {isPenultimateStep ? (<button type="submit">Enviar<BsFillSendFill/></button>) : isLastStep ? ("") :
              (<button type="submit">Avançar<GiNextButton/></button>)
             }
          </div>
        </form>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default App
