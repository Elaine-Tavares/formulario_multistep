import { GiPreviousButton, GiNextButton } from "react-icons/gi";
import { BsFillSendFill } from "react-icons/bs";

// Componentes de cada etapa do formulário
import UserForm from "./components/UserForm";
import ReviewForm from "./components/ReviewForm";
import ThanksForm from "./components/ThanksForm";

// Hook personalizado que controla os steps
import useForm from "./hooks/useForm";


function App() {
  // Array com os componentes das etapas
  const formComponents = [
  <UserForm/>, 
  <ReviewForm/>, 
  <ThanksForm/>
]

  // Dados e funções vindos do hook personalizado
  const {
    currentStep, // índice do step atual
    currentComponent, // componente atual
    changeStep, // função para mudar step
    isLastStep, // indica último step
    isFirstStep // indica primeiro step
  } = useForm(formComponents)

  return (
    <div className="app">
      <div className="header">
        <h2>Deixe sua avaliação</h2>
        <p>Ficamos muito felizes com a sua compra, utilize o formulário abaixo para avaliar o produto!</p>
      </div>
      <div className="form_container">
        {/* Indicador de etapas*/}
        <p>etapas</p>

        {/* Mostra o componente do step atual */}
        {currentComponent}

        {/* Form controla o avanço de etapas */}
        <form onSubmit={(e) => changeStep(currentStep + 1, e)}>
          <div className="inputs_container">
            {/* Inputs ficam dentro dos steps */}
           
          </div>
          <div className="actions">
             {/* Se for primeiro step, não mostra botão de voltar para step anterior, senão, mostra botão de voltar*/}
             {isFirstStep ? ("") : (<button type="button" onClick={() => changeStep(currentStep - 1)}><GiPreviousButton/>Voltar</button>)}
             
             {/* Se for último step mostra Enviar */}
             {isLastStep ? (<button type="submit">Enviar<BsFillSendFill/></button>) :
              (<button type="submit">Avançar<GiNextButton/></button>)
             }
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
