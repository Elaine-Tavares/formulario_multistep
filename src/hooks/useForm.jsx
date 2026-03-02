import { useState } from "react";

export default function useForm(steps){

 // Guarda o step atual (começa no primeiro = índice 0)
 const [currentStep, setCurrentStep] = useState(0);

// Função para mudar de step
 function changeStep(i, e){
  // Evita o recarregamento do form (submit)
  if(e) {
    e.preventDefault()
  } 

  // Impede ir para steps inválidos
  if(i < 0 || i >= steps.length){
   return;
  }

  // Atualiza o step atual
  setCurrentStep(i);
 }

  // Verifica se está no último step
 const isLastStep = currentStep === steps.length - 1 ? true : false;

  // Verifica se está no último step
 const isPenultimateStep = currentStep === steps.length - 2 ? true : false;

  // Verifica se está no primeiro step
 const isFirstStep = currentStep === 0 ? true : false;

 return {
  // Número do step atual
  currentStep,

  // Componente do step atual
  currentComponent: steps[currentStep],

  // Função para trocar step
  changeStep,

  // Indica se é o último step
  isLastStep,

  //Indica se é o primeiro step
  isFirstStep,

  //Indica penúltimo step
  isPenultimateStep,
 };

}